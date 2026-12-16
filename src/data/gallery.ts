// Screenshots of past client websites, pulled from the portfolio on the previous Wix site.
// `name` matches the SITES list on /websites where we know which site a screenshot shows.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/sites/*.jpg', { eager: true });
const img = (f: string) => files[`../assets/sites/${f}.jpg`].default;

export const GALLERY: { img: ImageMetadata; name?: string }[] = [
  { img: img('g13'), name: 'Native Forests' },
  { img: img('g10'), name: 'Jesse Is Funny' },
  { img: img('g15'), name: 'Sophia Dee Skincare' },
  { img: img('g17'), name: 'Diamondstar Roofing' },
  { img: img('g5'), name: 'Growbot' },
  { img: img('g14'), name: 'Little Flower Cafe' },
  { img: img('g1') },
  { img: img('g18'), name: 'Watertree' },
  { img: img('g19'), name: 'Dynamic Performance Development' },
  { img: img('g8') },
  { img: img('g16'), name: 'Magnolia Counseling of Pearland' },
  { img: img('g3'), name: 'Mad Software' },
  { img: img('g11') },
  { img: img('g7'), name: 'Mix It Fresh' },
  { img: img('g12') },
  { img: img('g4') },
  { img: img('g9') },
  { img: img('g2') },
  { img: img('g6') },
];
export const galleryFor = (name: string) => GALLERY.find((g) => g.name === name)?.img;
