// Our own brand guide as a flip book (components/BrandBook.astro). Spread 1 of the book is page 2 of the guide, because the
// guide's first page is the book's cover. Pictures: public/brand-guide/ (l = 2200px, m = 1200px, small = all pages in one).
// New version of the guide: replace the pictures and text.json, then raise GUIDE_V so browsers fetch them again.
export const GUIDE_V = '1';
export const GUIDE_FIRST = 2; // guide page shown on the first spread
export const GUIDE_TITLES = [
  'Contents', 'What we believe', 'The one lit shop on the street', 'The founder’s name in the tagline', 'The primary logo', 'One logo, four shapes',
  'Four color versions', 'Give it room to rise', 'Smallest sizes', 'What it can sit on', 'Who can use it', 'Leave the bird alone', 'Your Brand On Fire',
  'Setting the tagline', 'Lines that back it up', 'The “Because” close', 'Eight sayings for the shop', 'We talk like a person', 'Same voice, different heat',
  'Say it like this', 'House rules for writing', 'The fire', 'The dark and the paper', 'The fire gradient', 'Mostly dark, a little fire', 'Pairs people can read',
  'Two typefaces', 'From loud to quiet', 'Setting a headline', 'Strike a match in a dark room', 'Building blocks', 'The burning phoenix', 'Bold screen print',
  'Photography', 'Shop art plays by its own rules', 'Icons', 'Fire moves, logos don’t', 'Website', 'Social', 'Documents and email', 'Stationery',
  'Before it goes out', 'What’s in the kit', 'Ask before you make it',
];
export const GUIDE_CHAPTERS: [string, number][] = [
  ['The brand', 3], ['Logo', 6], ['Taglines', 14], ['Voice', 19], ['Color', 23], ['Type', 28], ['Graphic style', 31], ['In use', 39], ['Checklist', 43],
];
// Things you can press on a page: [guide page, left %, top %, width %, height %, what it does, its name]
type Spot = [number, number, number, number, number, { go?: number; copy?: string; href?: string }, string];
const color = (page: number, x: number, y: number, w: number, h: number, name: string, hex: string): Spot => [page, x, y, w, h, { copy: hex }, `Copy ${name}, ${hex}`];
export const GUIDE_SPOTS: Spot[] = [
  ...GUIDE_CHAPTERS.map(([t, p], i): Spot => [2, 5.7, 23.1 + i * 7.3, 88.6, 7.2, { go: p }, `Go to ${t}, page ${p}`]),
  ...([['Match red', '#FF3B1F'], ['Flame orange', '#FF6A13'], ['Amber', '#FFAE2B'], ['Glow', '#FFE08A']].map(([n, c], i) => color(23, 6.7 + i * 22.05, 23.1, 20.4, 51.8, n, c))),
  color(24, 6.7, 30.7, 33.3, 30.4, 'Ink', '#0B0A0C'), color(24, 41.7, 30.7, 25, 30.4, 'Coal', '#1A171C'), color(24, 68.3, 30.7, 25, 30.4, 'Cream', '#F4EEE6'),
  ...([['Ivory', '#F6F2EC'], ['Ash', '#C9C2B9'], ['Smoke', '#8F877E'], ['Ember', '#C2410C']].map(([n, c], i) => color(24, 6.7 + i * 22.05, 64.1, 20.4, 24.9, n, c))),
  [45, 36, 70.8, 28, 4, { href: 'mailto:brandon@becausemarketing.net' }, 'Email brandon@becausemarketing.net'],
  [45, 43, 75, 14, 4, { href: 'tel:+12819404104' }, 'Call 281.940.4104'],
];
