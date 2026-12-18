/// <reference lib="webworker" />

export {};

type DecodeRequest = {
  type: "decode";
  id: number;
  buffer: ArrayBuffer;
};

type DecodedFrame = {
  data: Uint8ClampedArray;
  width: number;
  height: number;
};

type DecodeResult = {
  type: "result";
  id: number;
  frames: DecodedFrame[];
};

type DecodeError = {
  type: "error";
  id: number;
  message: string;
};

self.onmessage = async (event: MessageEvent<DecodeRequest>) => {
  const { type, id, buffer } = event.data;
  if (type !== "decode") return;

  try {
    // Use the pre-bundled WASM variant — the .wasm binary is inlined so
    // no separate fetch is needed; works cleanly in a Worker context.
    const libheif = await import("libheif-js/wasm-bundle");
    const decoder = new libheif.default.HeifDecoder();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const images: any[] = decoder.decode(new Uint8Array(buffer));

    if (!images.length) {
      throw new Error("No images found in HEIC file");
    }

    const frames: DecodedFrame[] = [];

    for (const image of images) {
      const width = image.get_width();
      const height = image.get_height();

      const rawImageData = { data: new Uint8ClampedArray(width * height * 4), width, height };

      const decoded = await new Promise<{ data: Uint8ClampedArray; width: number; height: number } | null>(
        (resolve) => {
          image.display(rawImageData as unknown as ImageData, (displayData: unknown) => {
            resolve(displayData as { data: Uint8ClampedArray; width: number; height: number } | null);
          });
        }
      );

      if (!decoded) continue;
      frames.push({ data: decoded.data, width: decoded.width, height: decoded.height });
    }

    if (frames.length === 0) {
      throw new Error("HEIC decoding produced no output frames");
    }

    // Transfer the underlying ArrayBuffer for each frame to avoid a copy.
    const transferables = frames.map((f) => f.data.buffer);
    const result: DecodeResult = { type: "result", id, frames };
    (self as unknown as Worker).postMessage(result, transferables);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "HEIC decode failed";
    const error: DecodeError = { type: "error", id, message: msg };
    self.postMessage(error);
  }
};
