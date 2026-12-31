// Puts social posts that have gone out onto /social. Needs ffmpeg; no npm install.
//   npm run social -- posts.json
// posts.json holds post documents from the command center calendar ({ id, data }): one, a list, or one per line.
// Only documents with status "posted" are added. One that's already on the page just gets any new links, so it's safe
// to pass every posted document each time: whatever an earlier run missed is caught up.
// Writes src/data/social.json, src/assets/social/<id>.jpg (picture or video cover) and public/social/<id>.mp4.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const DATA = 'src/data/social.json';
const NETWORKS = ['Facebook', 'Instagram', 'LinkedIn', 'TikTok', 'YouTube'];

const input = process.argv[2];
if (!input) { console.error('Usage: npm run social -- posts.json'); process.exit(1); }
const raw = readFileSync(input, 'utf8').trim();
let docs;
try { docs = JSON.parse(raw); docs = Array.isArray(docs) ? docs : docs.documents ?? docs.docs ?? [docs]; }
catch { docs = raw.split('\n').filter((l) => l.startsWith('{')).map((l) => JSON.parse(l)); }

// `result` reads "Facebook: https://… · Instagram: https://… · TikTok: posted (in review) https://…".
const linksIn = (result = '') => Object.fromEntries(NETWORKS.flatMap((name) => {
  const part = result.split(' · ').find((p) => p.trim().startsWith(name));
  const url = part?.match(/https:\/\/[^\s)]+/)?.[0];
  return url ? [[name.toLowerCase(), url]] : [];
}));

const probe = (file) => {
  const info = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,width,height:format=duration', '-of', 'json', file]));
  const v = info.streams.find((s) => s.codec_type === 'video');
  return { width: v.width, height: v.height, seconds: Math.round(info.format.duration), sound: info.streams.some((s) => s.codec_type === 'audio') };
};
const ffmpeg = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);

const posts = JSON.parse(readFileSync(DATA, 'utf8'));
mkdirSync('src/assets/social', { recursive: true });
mkdirSync('public/social', { recursive: true });
const added = [], relinked = [];

for (const { id, data: d } of docs) {
  if (!d || d.status !== 'posted' || d.siteSkip) continue; // siteSkip: goes on social only, for example a reaction to someone else's clip
  const links = linksIn(d.result);
  const known = posts.find((p) => p.id === id);
  if (known) {
    const merged = { ...known.links, ...links };
    if (JSON.stringify(merged) !== JSON.stringify(known.links)) { known.links = merged; relinked.push(id); }
    continue;
  }
  const video = d.format === 'animation';
  const source = `marketing/social/${id}.${video ? 'mp4' : 'jpg'}`;
  if (!existsSync(source)) { console.error(`${id}: ${source} is missing, so it was left out.`); process.exitCode = 1; continue; }
  const cover = `src/assets/social/${id}.jpg`;
  const { width, height, seconds, sound } = probe(source);
  if (video) {
    // Our silent animations end on the finished picture. Videos with sound open on their title. `coverAt` overrides both.
    const at = d.coverAt ?? (sound ? 2 : Math.max(0, seconds - 1.2));
    ffmpeg('-ss', String(at), '-i', source, '-frames:v', '1', '-q:v', '2', cover);
    ffmpeg('-i', source, '-vf', 'scale=720:-2', '-c:v', 'libx264', '-crf', '25', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '112k', '-movflags', '+faststart', `public/social/${id}.mp4`);
  } else copyFileSync(source, cover);
  posts.push({
    id, title: d.siteTitle || d.title, // the calendar's own title is sometimes a working title
    caption: d.caption, hashtags: d.hashtags || '', link: d.link || '', postedAt: d.postedAt, topic: d.bucket,
    kind: video ? 'video' : 'picture', width, height, ...(video ? { seconds, sound } : {}), ...(d.aiLabel ? { ai: true } : {}), links,
  });
  added.push(id);
}

posts.sort((a, b) => (a.postedAt < b.postedAt ? 1 : -1));
writeFileSync(DATA, JSON.stringify(posts, null, 2) + '\n');
console.log(`Added: ${added.join(', ') || 'none'}. New links: ${relinked.join(', ') || 'none'}. On the page: ${posts.length}.`);
