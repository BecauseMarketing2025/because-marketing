/** Working pieces of client sites, playable on their case study page (/portfolio/<slug>). */
export type CaseDemo = {
  /** Page in public/ that runs the demo on its own. */
  src: string;
  title: string;
  lead: string;
  button: string;
  frameTitle: string;
  /** File in src/assets/gallery/, shown until the demo starts. */
  poster: string;
  posterAlt: string;
};

export const CASE_DEMOS: Record<string, CaseDemo> = {
  // Copied from the client's repo by scripts/sync-pool-designer.mjs.
  'austin-custom-pools': {
    src: '/embeds/pool-designer/index.html',
    title: 'Design a pool right here',
    lead: 'This is the real 3D designer we built for Austin Custom Pools. Pick a shape, add a waterfall, slide the sun down and dive in.',
    button: 'Start designing',
    frameTitle: '3D pool designer built for Austin Custom Pools',
    poster: 'acp-design.jpg',
    posterAlt: '3D pool designer with a freeform pool, spa and waterfalls',
  },
};
