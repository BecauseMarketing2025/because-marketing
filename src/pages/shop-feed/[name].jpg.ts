// Google Shopping's pictures: the product by itself, on a white square, at an address that never changes.
import sharp from 'sharp';
import { PRODUCTS, shopVisible } from '../../data/shop';
import { feedPictures } from '../../lib/google-shopping';

export function getStaticPaths() {
  return shopVisible ? PRODUCTS.flatMap(feedPictures).map(({ name, file }) => ({ params: { name }, props: { file } })) : [];
}
export async function GET({ props }: { props: { file: string } }) {
  const white = '#ffffff';
  const jpg = await sharp(props.file).flatten({ background: white })
    .resize(920, 920, { fit: 'contain', background: white }).extend({ top: 40, bottom: 40, left: 40, right: 40, background: white })
    .jpeg({ quality: 84 }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
}
