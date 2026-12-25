// The picture shown when a product page is shared: the product by itself, next to someone using it when there's a photo of that.
import sharp from 'sharp';
import { PLAIN_VIEW, PRODUCTS, shopVisible, type Product } from '../../../data/shop';
import { feedPictures } from '../../../lib/google-shopping';

const looks = Object.keys(import.meta.glob('../../../assets/shop/looks/*/*.webp')).sort();
const white = '#ffffff';

export function getStaticPaths() {
  return shopVisible ? PRODUCTS.map((item) => ({ params: { slug: item.slug }, props: { item } })) : [];
}
export async function GET({ props }: { props: { item: Product } }) {
  const { item } = props;
  const look = looks.find((f) => f.includes(`/looks/${item.slug}/`) && !PLAIN_VIEW.test(f));
  const width = look ? 600 : 1200;
  const product = await sharp(feedPictures(item)[0].file).flatten({ background: white })
    .resize(width - 60, 570, { fit: 'contain', background: white }).toBuffer();
  const parts = [{ input: product, left: 30, top: 30 }];
  if (look) parts.push({ input: await sharp(look.replace('../../../', 'src/')).resize(600, 630, { fit: 'cover', position: 'attention' }).toBuffer(), left: 600, top: 0 });
  const jpg = await sharp({ create: { width: 1200, height: 630, channels: 3, background: white } }).composite(parts).jpeg({ quality: 82 }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
}
