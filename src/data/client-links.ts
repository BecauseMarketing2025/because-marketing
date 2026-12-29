// Client websites we link to. Brandon picks who goes on this list (first group: Dec 29 2026). It feeds the
// "Sites we've built" list on /websites, where a listed client's name links to its site and its picture enlarges.
// Every address was opened and checked before it was added.
import type { ImageMetadata } from 'astro';
import { galleryFor } from './gallery';
const files = import.meta.glob<{ default: ImageMetadata }>(['../assets/sites/*.jpg', '../assets/work/*.jpg', '../assets/gallery/moore-control-home.jpg'], { eager: true });

/** name, industry, address, screenshot (path under src/assets) */
const CLIENTS: [string, string, string, string][] = [
  ['Austin Custom Pools', 'Custom pools', 'https://www.austincustompools.net/', 'work/austin-custom-pools'],
  ['Brown Land Services', 'Dirt contracting', 'https://www.brownlandservicesllc.com/', 'sites/brown-land-services'],
  ['Capital Bedding', 'Mattress maker', 'https://www.capitalbedding.net/', 'sites/capital-bedding'],
  ['Elevate Construction', 'Construction training', 'https://www.elevateconstructionevents.com/', 'sites/elevate-construction'],
  ['Elvaé Sleep', 'Luxury mattresses', 'https://www.elvaesleep.com/', 'work/elvae-sleep'],
  ['ETJ Consulting', 'School safety', 'https://www.etjconsultingllc.com/', 'work/etj-consulting'],
  ['Family Psychiatry of the Woodlands', 'Healthcare', 'https://www.woodlandsfamilypsychiatry.com/', 'sites/family-psychiatry-woodlands'],
  ['Genuine Insurance Solutions', 'Insurance', 'https://www.genuineinsurancesolutions.com/', 'sites/genuine-insurance'],
  ['Golden Dreams Mattress', 'Mattress showroom', 'https://www.goldendreamsmattress.com/', 'sites/golden-dreams'],
  ['Gunsmoke Salsa', 'Food & beverage', 'https://www.gunsmokesalsa.com/', 'sites/gunsmoke-salsa'],
  ['Halstead', 'Mattresses & sofas', 'https://www.halstead.ca/', 'sites/halstead'],
  ['HS2', 'Mattress springs', 'https://www.hs2springs.com/', 'sites/hs2'],
  ['Levitate Sleep', 'Bedding', 'https://www.levitate-sleep.com/', 'sites/levitate'],
  ['Moore Control Systems', 'Industrial controls', 'https://www.moore-control.com/', 'gallery/moore-control-home'],
  ['Nüwave', 'Natural latex foam', 'https://www.nuwavelatex.com/', 'sites/nuwave'],
  ['Plant & Machinery, Inc.', 'Industrial auctions', 'https://www.pmi-auction.com/', 'sites/plant-and-machinery'],
  ['Precise Power Systems', 'Fluid systems', 'https://www.precisepowersystems.com/', 'sites/precise-power-systems'],
  ['School Safety Solutions', 'School safety', 'https://www.schoolsafetysolutionsllc.com/', 'work/school-safety-solutions'],
  ['SMFAD Law', 'Law firm', 'https://www.smfadlaw.com/', 'sites/smfad-law'],
  ['Tennille, Inc.', 'Metal fabrication', 'https://www.tennilletx.com/', 'sites/tennille'],
  ['Texas Pro Fleet', 'Fleet leasing', 'https://www.texasprofleet.com/', 'work/texas-pro-fleet'],
  ['Third Coast', 'Oil & gas', 'https://www.third-coast.com/', 'sites/g12'],
  ['Truly Guided Plumbing', 'Plumbing', 'https://www.trulyguidedplumbing.com/', 'work/truly-guided-plumbing'],
];
const byName = new Map(CLIENTS.map((c) => [c[0], c]));
export const LINKED_CLIENTS = CLIENTS.map(([name, industry, url]) => [name, industry, url] as [string, string, string]);
/** The client's site when we link to it, or undefined. */
export const clientUrl = (name: string) => byName.get(name)?.[2];
export const siteShot = (name: string) => {
  const f = byName.get(name)?.[3];
  return f ? files[`../assets/${f}.jpg`].default : galleryFor(name);
};
