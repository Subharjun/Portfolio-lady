import manifest from "./generated/images.json";

export interface ImageAsset {
  src: string;
  thumb: string;
  width: number;
  height: number;
  blurDataURL: string;
}

const images = manifest as Record<string, ImageAsset>;

/**
 * Look up an optimized drawing by its manifest key ("<slug>/<file-slug>").
 * Throws at build time if a key is mistyped so we never ship a broken <Image>.
 */
export function img(key: string): ImageAsset {
  const asset = images[key];
  if (!asset) {
    throw new Error(
      `Unknown image key "${key}". Available keys are generated in lib/generated/images.json.`
    );
  }
  return asset;
}

export function hasImg(key: string): boolean {
  return Boolean(images[key]);
}
