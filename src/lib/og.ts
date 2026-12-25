// Pictures shown when a page is shared (Facebook, LinkedIn, texts): 1200 x 630, cut from a picture on the page.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

const RATIO = 1200 / 630;
/** Pages without a picture get undefined, so Base.astro falls back to the branded card. */
export async function sharePicture(src: ImageMetadata | undefined, position = 'center') {
  if (!src) return undefined;
  const width = Math.round(Math.min(1200, src.width, src.height * RATIO)); // never enlarged
  return (await getImage({ src, width, height: Math.round(width / RATIO), fit: 'cover', position, format: 'jpg' })).src;
}
