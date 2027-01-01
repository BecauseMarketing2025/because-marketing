// Names and anchors of the short "take a look at this for me" lead forms (components/tools/CheckForm.astro).
// Shared by the form, the hero buttons and the "On this page" menu in posts.
export const CHECKS = {
  marketing: { id: 'marketing-check', title: 'Get a marketing check' },
  katy: { id: 'katy-check', title: 'Get a Katy SEO check' },
  plumber: { id: 'plumber-check', title: 'Get a plumber SEO check' },
  video: { id: 'video-plan', title: 'Get a video plan' },
  b2b: { id: 'b2b-check', title: 'Get a B2B marketing check' },
  builder: { id: 'builder-check', title: 'Get a builder marketing check' },
  wix: { id: 'wix-check', title: 'Get a Wix website check' },
  contractor: { id: 'contractor-check', title: 'Get a contractor website check' },
  hvac: { id: 'hvac-check', title: 'Get an HVAC marketing check' },
  small: { id: 'small-business-check', title: 'Get a small business website check' },
  school: { id: 'school-check', title: 'Get a school website check' },
  app: { id: 'app-plan', title: 'Get an app plan' },
  care: { id: 'care-check', title: 'Get a website health check' },
  realestate: { id: 'real-estate-check', title: 'Get a real estate marketing check' },
  seo: { id: 'seo-check', title: 'Get a Houston SEO check' },
  nonprofit: { id: 'nonprofit-check', title: 'Get a nonprofit marketing check' },
  area: { id: 'area-check', title: 'Get a local marketing check' }, // the page passes its own title, e.g. "Get a Pearland marketing check"
  redesign: { id: 'redesign-check', title: 'Check my redesign' },
};
export type CheckKind = keyof typeof CHECKS;
