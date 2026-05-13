// Type shim for libheif-js sub-path exports which ship no type declarations.
declare module "libheif-js/wasm-bundle" {
  interface HeifImage {
    get_width(): number;
    get_height(): number;
    display(imageData: { data: Uint8ClampedArray; width: number; height: number }, callback: (displayData: { data: Uint8ClampedArray; width: number; height: number } | null) => void): void;
  }

  interface HeifDecoder {
    decode(data: Uint8Array): HeifImage[];
  }

  interface LibHeif {
    HeifDecoder: new () => HeifDecoder;
  }

  const libheif: LibHeif;
  export default libheif;
}

declare module "libheif-js" {
  export * from "libheif-js/wasm-bundle";
}
