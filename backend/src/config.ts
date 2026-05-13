export type BackendConfig = {
  corsOrigins: string[];
  maxFiles: number;
  maxFileBytes: number;
  maxTotalInputBytes: number;
  maxOutputBytes: number;
  maxPixels: number;
  sharpConcurrency: number;
  port: number;
};

const MB = 1024 * 1024;

function readInt(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;

  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
}

function readOrigins(): string[] {
  const raw = process.env.CORS_ORIGINS ?? "*";
  return raw
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export function getConfig(): BackendConfig {
  return {
    corsOrigins: readOrigins(),
    maxFiles: readInt("MAX_FILES", 30),
    maxFileBytes: readInt("MAX_FILE_BYTES", 100 * MB),
    maxTotalInputBytes: readInt("MAX_TOTAL_INPUT_BYTES", 200 * MB),
    maxOutputBytes: readInt("MAX_OUTPUT_BYTES", 50 * MB),
    maxPixels: readInt("MAX_PIXELS", 80_000_000),
    sharpConcurrency: readInt("SHARP_CONCURRENCY", 1),
    port: readInt("PORT", 8787),
  };
}
