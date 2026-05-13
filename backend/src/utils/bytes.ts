export function sumBytes(buffers: Array<{ buffer: Buffer }>): number {
  return buffers.reduce((total, item) => total + item.buffer.length, 0);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
