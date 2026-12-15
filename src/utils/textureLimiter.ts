import { LinearFilter, type Texture } from "three";

// Downscales a texture image if it exceeds maxSize; keeps memory and upload cost lower for slow networks.
export function clampTextureSize(texture: Texture, maxSize = 2048): Texture {
  const image: any = texture.image;
  if (!image || !image.width || !image.height) return texture;

  const width = image.width as number;
  const height = image.height as number;
  if (width <= maxSize && height <= maxSize) return texture;

  const scale = Math.min(maxSize / width, maxSize / height);
  const nextWidth = Math.max(1, Math.floor(width * scale));
  const nextHeight = Math.max(1, Math.floor(height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = nextWidth;
  canvas.height = nextHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) return texture;

  ctx.drawImage(image, 0, 0, nextWidth, nextHeight);
  texture.image = canvas;
  texture.needsUpdate = true;
  texture.generateMipmaps = false;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearFilter;
  return texture;
}
