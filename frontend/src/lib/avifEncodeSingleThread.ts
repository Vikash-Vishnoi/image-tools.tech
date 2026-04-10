import avifEncoder from "@jsquash/avif/codec/enc/avif_enc.js";
import { defaultOptions } from "@jsquash/avif/meta";
import { initEmscriptenModule } from "@jsquash/avif/utils";

type AvifEncoderModule = {
  encode: (data: Uint8Array, width: number, height: number, options: unknown) => Uint8Array;
};

let encoderModulePromise: Promise<AvifEncoderModule> | null = null;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function getEncoderModule(): Promise<AvifEncoderModule> {
  if (!encoderModulePromise) {
    encoderModulePromise = initEmscriptenModule(avifEncoder as unknown as Parameters<typeof initEmscriptenModule>[0]) as Promise<AvifEncoderModule>;
  }

  return encoderModulePromise;
}

export async function encodeAvifSingleThread(args: {
  imageData: ImageData;
  quality: number;
}): Promise<ArrayBuffer> {
  const { imageData, quality } = args;

  const options = {
    ...defaultOptions,
    quality: Math.round(clamp(quality, 0, 100)),
  };

  const encoderModule = await getEncoderModule();
  const output = encoderModule.encode(
    new Uint8Array(imageData.data.buffer),
    imageData.width,
    imageData.height,
    options
  );

  if (!output) {
    throw new Error("Encoding error.");
  }

  return new Uint8Array(output).buffer;
}
