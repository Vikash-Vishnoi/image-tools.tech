/**
 * Shared "hit a target file size" logic. DOM-free so it runs in a Web Worker
 * (OffscreenCanvas) and on the main thread (HTMLCanvasElement) alike.
 *
 * Two ideas make it much faster than a plain binary search on large photos:
 *  1. Quality is searched by interpolating on log(size), which converges in
 *     about 3-4 encodes instead of 8, and stops as soon as the result is close
 *     enough to the target.
 *  2. If even a low quality cannot reach the target, the image is scaled down
 *     (a 12 MP photo can never fit 100 KB at full size) instead of returning a
 *     file that misses the target.
 */

export type Surface = {
  encode: (quality: number) => Promise<Blob>;
  dispose: () => void;
};

export type SurfaceFactory = (scale: number) => Promise<Surface>;

export type TargetResult = {
  blob: Blob;
  quality: number;
  scale: number;
  metTarget: boolean;
};

type Probe = { quality: number; blob: Blob };

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

const CLOSE_ENOUGH = 0.9; // stop once we are within 10% under the target

async function searchQuality(args: {
  surface: Surface;
  targetBytes: number;
  minQuality: number;
  maxQuality: number;
  maxEncodes: number;
  throwIfAborted: () => void;
  onEncode: () => void;
}): Promise<{ best: Probe | null; smallest: Probe }> {
  const { surface, targetBytes, minQuality, maxQuality, maxEncodes, throwIfAborted, onEncode } = args;

  let under: Probe | null = null; // highest quality that fits
  let over: Probe | null = null; // lowest quality that does not fit
  let smallest: Probe | null = null;

  let quality = clamp(0.72, minQuality, maxQuality);

  for (let i = 0; i < maxEncodes; i += 1) {
    throwIfAborted();

    const blob = await surface.encode(quality);
    onEncode();

    const probe: Probe = { quality, blob };
    if (!smallest || blob.size < smallest.blob.size) smallest = probe;

    if (blob.size <= targetBytes) {
      if (!under || quality > under.quality) under = probe;
      if (blob.size >= targetBytes * CLOSE_ENOUGH) break;
    } else if (!over || quality < over.quality) {
      over = probe;
    }

    let next: number;
    if (under && over) {
      // Interpolate on log(size): JPEG/WebP size is close to exponential in quality.
      const lnTarget = Math.log(targetBytes);
      const lnUnder = Math.log(Math.max(1, under.blob.size));
      const lnOver = Math.log(Math.max(1, over.blob.size));
      const span = lnOver - lnUnder;
      const t = span > 0 ? clamp((lnTarget - lnUnder) / span, 0.1, 0.9) : 0.5;
      next = under.quality + t * (over.quality - under.quality);
      if (over.quality - under.quality < 0.02) break;
    } else if (under) {
      if (under.quality >= maxQuality - 0.005) break;
      next = Math.min(maxQuality, under.quality + (maxQuality - under.quality) * 0.7);
    } else if (over) {
      if (over.quality <= minQuality + 0.005) break;
      // Aim by size ratio: size roughly halves for every ~0.25 quality drop.
      const ratio = Math.max(0.05, targetBytes / over.blob.size);
      next = Math.max(minQuality, over.quality + Math.log2(ratio) * 0.25);
    } else {
      break;
    }

    quality = clamp(next, minQuality, maxQuality);
  }

  return { best: under, smallest: smallest! };
}

export async function compressToTarget(args: {
  makeSurface: SurfaceFactory;
  targetBytes: number;
  minQuality?: number;
  maxQuality?: number;
  /** Lowest quality tried before shrinking the image instead. */
  comfortQuality?: number;
  maxEncodes?: number;
  throwIfAborted?: () => void;
  onProgress?: (percent: number) => void;
}): Promise<TargetResult> {
  const {
    makeSurface,
    targetBytes,
    minQuality = 0.1,
    maxQuality = 0.95,
    comfortQuality = 0.45,
    maxEncodes = 6,
    throwIfAborted = () => {},
    onProgress,
  } = args;

  const maxRounds = 4;
  let scale = 1;
  let fallback: TargetResult | null = null;
  let encodes = 0;
  const expectedEncodes = maxEncodes * 2;

  for (let round = 0; round < maxRounds; round += 1) {
    throwIfAborted();

    const surface = await makeSurface(scale);
    try {
      const lastRound = round === maxRounds - 1;
      const { best, smallest } = await searchQuality({
        surface,
        targetBytes,
        minQuality: lastRound ? minQuality : comfortQuality,
        maxQuality,
        maxEncodes,
        throwIfAborted,
        onEncode: () => {
          encodes += 1;
          onProgress?.(Math.min(95, Math.round((encodes / expectedEncodes) * 100)));
        },
      });

      if (best) {
        onProgress?.(100);
        return { blob: best.blob, quality: best.quality, scale, metTarget: true };
      }

      if (!fallback || smallest.blob.size < fallback.blob.size) {
        fallback = { blob: smallest.blob, quality: smallest.quality, scale, metTarget: false };
      }

      // Shrink by the area ratio we still need (with a little headroom).
      const needed = Math.sqrt(targetBytes / Math.max(1, smallest.blob.size));
      scale *= clamp(needed * 0.92, 0.45, 0.92);
    } finally {
      surface.dispose();
    }
  }

  onProgress?.(100);
  return fallback!;
}
