/* B41N song catalog: a flip book.
   catalog.json holds the songs (edit it to change a title, story or status), lyrics.json the lyrics.
   Sections: DATA · PAGES · BOOK (page turning) · PLAYER · SHORTLIST · FIND · LYRICS · BOOT */
'use strict';
{
const UNIVERSE = 'https://pages.becausemarketing.net/b41n'; // the earlier interactive song map
const EMAIL = 'brandon@becausemarketing.net';
const AUDIO = window.B41N_AUDIO || 'https://static.wixstatic.com/mp3/';
/** Songs that are not in the Wix media library ship with the book, in audio/. */
const src = (file) => (file.startsWith('audio/') ? file : AUDIO + file);
/** Songs with a video name it in the catalog as "<file id>/<best size>". Phones get the lighter 480p copy. */
const film = (s) => (window.B41N_VIDEO ? `${window.B41N_VIDEO}${s.id}.mp4` : s.video.startsWith('video/') ? s.video : `https://video.wixstatic.com/video/${single ? s.video.replace(/\d+p$/, '480p') : s.video}/mp4/file.mp4`);
const LINKS = [
  ['Spotify', 'https://open.spotify.com/artist/33MRGkT8FYfpb4xpUBDYyz'],
  ['Apple Music', 'https://music.apple.com/us/artist/b41n/1895133879'],
  ['YouTube Music', 'https://music.youtube.com/channel/UC8YmzUWmkRSKebI9ilE49jg'],
  ['Tidal', 'https://tidal.com/artist/78416168'],
  ['Deezer', 'https://www.deezer.com/us/artist/386951611'],
  ['TikTok', 'https://www.tiktok.com/@brandonjbain'],
  ['All platforms', 'https://distrokid.com/hyperfollow/b41n'],
];
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const I = {
  play: '<svg viewBox="0 0 24 24" class="solid i-play"><path d="M8 5v14l11-7z"/></svg><svg viewBox="0 0 24 24" class="solid i-pause"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>',
  film: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>',
  mark: '<svg viewBox="0 0 24 24"><path d="M6 3.5h12v17l-6-4.5-6 4.5z"/></svg>',
};

/* ---------- DATA ---------- */
let cols = [], songs = [], byId = {}, lyricsP = null;
const COUNTRY = ['hard-way-home', 'porch-light-gospels', 'blood-and-bones', 'lipstick-letters'];
/** Every song has a picture built around its title: a wide one for pages, a small square one for lists. */
const pic = (s) => `img/sound/${s.id}-p.webp`;
/** The small square ones share a single picture, nine across, in catalog order. */
const icon = (s) => `<i class="ic" style="background-position:${((s.n - 1) % 9) * 12.5}% ${Math.floor((s.n - 1) / 9) * (100 / 7)}%"></i>`;
const reel = (s) => (s.video ? `<span class="has">${I.film}</span><span class="sr">, has a video</span>` : '');
const sky = (id, v) => `img/form/${id}-p${v ? `-${v}` : ''}.webp`;
/** What each tile of the mosaic (img/form/all-p.webp, eight across) shows: a song, or a collection. */
const MOSAIC = [
  'good', 'this-ones-gonna-hurt', 'she-makes-miracles', 'lie-with-me', 'lipstick-letters', 'stop-the-bleeding', 'youll-never-see-you-like-i-do', 'breaking-through',
  'neon-vibes', 'dreams-come-true', 'i-never-think-about-you', 'all-the-things-i-cant-change', 'i-c-u', 'this-too-shall-pass', 'how-do-you-do', 'half-of-me',
  'retrospective', 'no-one-makes-it-out-alive', 'miss-you-missing-me', 'my-love', 'retrospective-song', 'interlocking-hearts', 'kiss-me-goodbye', 'fracture',
  'die-your-hero', 'the-air-i-breathe', 'no-ifs-left-to-give', 'grew-my-heart-in-two', 'steal-this-song', 'haunted-house', 'cold-shoulder', 'wrong-answers-only',
  'you-are-my-person', 'singles', 'ima-need-a-minute', 'leave-room-for-jesus', 'i-dont-deserve-you', 'my-own-worst-enemy', 'one-act-of-kindness-inspires-another', 'lifes-a-dash',
  'hard-times', 'let-go-on-bad-behavior', 'a-love-that-never-was', 'montgomery', 'her-problem', 'hard-way-home', 'she-makes-miracles', 'you-just-might-miss-it',
  'wabi-sabi', 'lovin-me-the-hard-way', 'the-one-you-feed-two-wolves', 'fix-me', 'retrospective-song', 'you-first', 'f-e-a-r', 'addicted-to-the-hurt',
  'gods-plan', 'blood-and-bones', 'force-of-nature', 'porch-light-gospels', 'valentines-day', 'thank-god-for-exs', 'jose-cuervo-was-a-friend-of-mine', 'feel-better',
  'make-love-last-forever', 'dont-let-the-door-hit-ya', 'dead-to-rights', 'someone-else-on-the-beach', 'permanent-reminder', 'whatever-it-takes-part-1', 'hero-out-of-me', 'apathetic',
  'lifes-not-fair-but-its-still-good', 'f-e-a-r', 'someone-else-on-the-beach', 'everything-i-never-knew-i-always-wanted', 'lovin-me-the-hard-way', 'unapologetic', 'dont-say-i-didnt-warn-you', 'whatever-it-took-part-2',
];
const wall = () => `<div class="wall grid">${MOSAIC.map((id, i) => {
  const c = cols.find((x) => x.id === id), t = esc(c ? c.name : byId[id].title), again = MOSAIC.indexOf(id) < i;
  return `<button data-go="${id}" data-wall="${t}"${c ? ' data-kind="Collection"' : ''} aria-label="Go to ${t}" style="--x:${i % 8};--y:${Math.floor(i / 8)}"${again ? ' tabindex="-1"' : ''}><i><span>${t}${c ? '<small>Collection</small>' : ''}</span></i></button>`;
}).join('')}</div>`;
const loadLyrics = () => (lyricsP ||= fetch('lyrics.json').then((r) => r.json()));

function wave(s, cls = '') {
  const bars = (s.wave || '').split('').map((ch) => `<i style="height:${10 + (parseInt(ch, 36) / 35) * 90}%"></i>`).join('');
  return `<div class="wave ${cls}" data-wave="${s.id}">${bars}</div>`;
}
/** Song artwork: its own cover, or a B41N sleeve cut from the catalog's art when the song has none. */
/** The small picture from the shared sheet sits under each song's own, so pages that fly past are never blank. */
function art(s, cls = '') { return `<div class="art ${cls}" style="background:url(img/sound/all-p.webp) ${((s.n - 1) % 9) * 12.5}% ${Math.floor((s.n - 1) / 9) * (100 / 7)}%/900% 800%"><img src="${pic(s)}" alt="" draggable="false"></div>`; }

/* ---------- PAGES ---------- */
let single = false, pages = [], at = {}, last = 0;
const page = (key, cls, html, name = '') => ({ key, cls, html, name });
const foilLogo = '<i class="foil logo" role="img" aria-label="B41N"></i>';

function songBlock(s) {
  const facts = [s.voice && (s.voice === 'Duet' ? 'Male and female duet' : `${s.voice} voice`), COUNTRY.includes(s.col.id) ? s.col.genre : s.tags.join(', ') || (s.col.id === 'singles' ? '' : s.col.genre)].filter(Boolean).join(' · ');
  const status = s.status === 'unavailable' ? '<span class="tag off">Unavailable</span>' : s.status === 'available' ? '<span class="tag">Available</span>' : '';
  return `<article class="song ${s.style || s.lyric ? '' : 'bare'}" data-song="${s.id}">
    <div class="look" role="button" tabindex="0" data-listen="${s.id}" aria-label="Watch ${esc(s.title)} play">${art(s)}<b class="grow"><svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></b></div>
    <div class="name"><h3>${esc(s.title)}${s.explicit ? ' <abbr title="Explicit lyrics">E</abbr>' : ''}</h3></div>
    ${s.video ? `<div class="reel"><button data-watch="${s.id}" aria-label="Watch the ${esc(s.title)} video">${I.film}<span>Watch the video</span></button></div>` : ''}
    <div class="body">
      <p class="facts">${facts ? `<span>${esc(facts)}</span>` : ''}${status}</p>
      ${s.story ? `<p class="story">${esc(s.story)}</p>` : ''}
      ${s.style ? `<p class="style">${esc(s.style)}.</p>` : ''}
      ${s.writers ? `<p class="style">Written by ${esc(s.writers)}.</p>` : ''}
      ${s.notice ? `<p class="style notice">${esc(s.notice)} <button data-go="notes">See notice</button></p>` : ''}
    </div>
    ${s.lyric ? `<blockquote>“${esc(s.lyric)}”</blockquote>` : ''}
    <div class="deck">
      ${s.audio ? `<button class="play" data-play="${s.id}" aria-label="Play ${esc(s.title)}">${I.play}</button>${wave(s)}<time>${mmss(s.sec)}</time>`
      : `<p class="soon">${s.yt ? `<a href="https://www.youtube.com/watch?v=${s.yt}" target="_blank" rel="noopener">Listen on YouTube</a>` : 'Demo on request'}</p>`}
      ${s.acoustic ? `<button class="txt" data-play="${s.id}" data-ac="1">Acoustic</button>` : ''}
      ${s.lyrics ? `<button class="txt" data-lyrics="${s.id}">Lyrics</button>` : ''}
      <button class="mark" data-star="${s.id}" aria-label="Shortlist ${esc(s.title)}" aria-pressed="false">${I.mark}</button>
    </div>
  </article>`;
}
const poster = (c, s) => page(`p-${c.id}`, `paper poster k-${c.id}`, `
  <blockquote><p>${esc(s.lyric)}</p><cite>${esc(s.title)}</cite></blockquote>${s.audio ? `<button class="pill" data-play="${s.id}">${I.play}<span>Play the song</span></button><div class="plate" style="background-image:url(${pic(s)})"></div>` : ''}`, c.name);
const thumb = (s, big) => `<button class="mini" data-listen="${s.id}" tabindex="-1" aria-hidden="true">${s.video ? `<b class="vid">${I.film}</b>` : ''}${big ? `<img src="${pic(s)}" alt="" draggable="false">` : icon(s)}</button>`;
/** A row of sculptures that runs off both edges of the page. */
const frieze = (...ids) => `<div class="frieze">${ids.slice(0, single ? 3 : 4).map((id) => `<button data-listen="${id}" aria-label="Watch ${esc(byId[id].title)} play"><img src="img/sound/${id}-p.webp" alt="" draggable="false"></button>`).join('')}</div>`;
const wide = (img) => `<div class="bleed" style="background-image:url(${img})"></div>`;
const trackRow = (s, i, all) => `<li data-song="${s.id}"><button class="play" data-play="${s.id}" ${s.audio ? '' : 'disabled'} aria-label="Play ${esc(s.title)}"><em>${i + 1}</em>${I.play}</button>${thumb(s, all.length < 7)}<button class="name" data-go="${s.id}">${esc(s.title)}${reel(s)}</button><time>${s.sec ? mmss(s.sec) : ''}</time></li>`;

function buildPages() {
  const P = [], ready = songs.filter((s) => s.audio).length, coll = cols.filter((c) => c.id !== 'singles').length;
  const aboutText = `<p class="lead">B41N is the songwriting identity of Brandon J. Bain, a Texas-based songwriter creating honest, emotionally driven music for today’s artists.</p>
    <p>His catalog moves through modern country, Americana, folk, pop, and cinematic influences, pairing memorable hooks with vivid storytelling and conversational lyrics. The songs explore love, regret, ambition, family, faith, heartbreak, and the quiet moments that shape who we become.</p>
    <p>Every song begins with an emotion, an idea, or a line that feels true. From stripped-down acoustic confessionals to bold, radio-ready anthems, the goal remains the same: write songs that connect quickly, linger after the final note, and give an artist something meaningful to make their own.</p>
    <p class="sign">Piano, songwriting, guitar</p>`;
  P.push(page('cover', 'cover hard', `<div class="full" style="background-image:url(img/form/cover-p.webp)"></div>${foilLogo}<p class="sub">The song catalog</p><p class="by">Songs by Brandon J. Bain</p><button class="pill open" data-turn="1"><span>Open the book</span></button><i class="sheen"></i>`, 'Cover'));
  const mosaic = `<div class="full" style="background-image:url(img/form/all-p.webp)"></div>${wall()}`;
  if (single) P.push(page('end1', 'paper walls', `${wall()}<div class="pick"><p>Tap a picture to see its song.</p></div>`, 'Every song'));
  else P.push(page('end1', 'paper hard end', mosaic));
  P.push(page('title', 'paper title', `${frieze('someone-else-on-the-beach', 'she-makes-miracles', 'retrospective-song', 'how-do-you-do')}<div class="mid">${foilLogo}<h1>${songs.length} songs looking for the right voice</h1><p>${coll} collections and ${cols.at(-1).songs.length} singles by Texas songwriter Brandon J. Bain, open to artists, managers, publishers, labels, and music supervisors.</p><p class="made">Every song has its own sculpture, built around its title.</p></div>
    <ul class="how"><li><b>Listen</b>Press play on any song, or tap its picture for the big view.</li><li><b>Watch</b>${songs.filter((s) => s.video).length} songs have a video that plays right on the page.</li><li><b>Read</b>Open the lyrics beside the demo.</li><li><b>Shortlist</b>Tap the bookmark, then send your list from the back of the book.</li></ul>`, 'Title page'));
  if (!single) P.push(page('portrait', 'dark', '<div class="full" style="background-image:url(img/form/detail-p.webp)"></div>'));
  P.push(page('about', 'paper about', `<img class="seated" src="img/form/brandon.webp" width="1674" height="940" alt="Brandon J. Bain, seated on a stool in a navy suit, smiling" draggable="false"><h2>About</h2>${aboutText}`, 'About'));
  P.push(page('contents', 'paper contents', `<h2>Contents</h2><ol>${cols.map((c) => `<li><button data-go="${c.id}"><span class="thumb"><img src="${sky(c.id, 1)}" alt="" draggable="false"></span><span class="n"><b>${esc(c.name)}</b><small>${esc(c.genre)}. ${esc(c.voice)}</small></span><span class="q">${c.songs.length}<small>songs</small></span><span class="pg" data-pg="${c.id}"></span></button></li>`).join('')}</ol>
    <p class="also"><button data-go="licensing">Licensing</button><button data-go="shortlist">Your shortlist</button><button data-go="contact">Contact</button><a href="${UNIVERSE}" target="_blank" rel="noopener">Song universe</a></p>`, 'Contents'));
  const n = (f) => songs.filter(f).length;
  const briefs = [['A female lead', 'female', FILTERS.female, 'dreams-come-true'], ['A male lead', 'male', FILTERS.male, 'unapologetic'], ['Country', 'country', FILTERS.country, 'how-do-you-do'], ['Pop, rock and indie', 'pop', FILTERS.pop, 'retrospective-song'], ['An acoustic version', 'acoustic', FILTERS.acoustic, 'steal-this-song'], ['Under three and a half minutes', 'short', FILTERS.short, 'ima-need-a-minute'], ['Singles and new releases', 'new', FILTERS.new, 'montgomery'], ['Songs with a video', 'video', FILTERS.video, 'you-are-my-person']];
  P.push(page('brief', 'paper brief', `<h2>What are you looking&nbsp;for?</h2><ul>${briefs.map(([t, k, f, id]) => `<li><button data-brief="${k}"><i style="background-image:url(img/sound/${id}-p.webp)"></i><span>${t}</span><b>${n(f)}</b></button></li>`).join('')}</ul><p>${ready} demos are ready to play.</p>`, 'Find by brief'));

  for (const c of cols) {
    const night = `paper k-${c.id}`;
    const head = `<p class="genre">${esc(c.genre)}. ${esc(c.voice)}</p><h2 class="${c.name.length > 14 ? 'lg' : ''}">${esc(c.name)}</h2>`, desc = `<p class="desc">${esc(c.about)}</p>`;
    const list = `<ol class="tracks ${c.songs.length > 9 ? 'tight' : c.songs.length < 7 ? 'few' : ''}">${c.songs.map(trackRow).join('')}</ol>`;
    const back = `<div class="full" style="background-image:url(${sky(c.id)})"></div>`;
    if (single) {
      P.push(page(c.id, `paper opener k-${c.id}`, `<div class="scene" style="background-image:url(${sky(c.id, 1)})"></div>${head}${desc}`, c.name));
      P.push(page(`t-${c.id}`, `paper opener list k-${c.id}`, `<div class="scene low" style="background-image:url(${sky(c.id, 1)})"></div><h2 class="sm">${esc(c.name)}</h2>${list}`, c.name));
      for (const s of c.songs) { P.push(page(s.id, `${night} songs one`, songBlock(s), c.name)); }
    } else {
      P.push(page(c.id, `paper opener left k-${c.id}`, back, c.name));
      P.push(page(`t-${c.id}`, `paper opener right k-${c.id}`, `${head}${desc}${list}`, c.name));
      const start = P.length;
      for (const s of c.songs) P.push(page(s.id, `${night} songs one`, songBlock(s), c.name));
      if ((P.length - start) % 2) P.push(poster(c, c.songs.filter((s) => s.lyric && s.lyric.length < 80).sort((a, b) => b.lyric.length - a.lyric.length)[0]));
    }
  }
  P.push(page('licensing', 'paper legal', `${frieze('make-love-last-forever', 'half-of-me', 'the-one-you-feed-two-wolves', 'die-your-hero')}<h2>Licensing</h2>
    <h3>Who it’s for</h3><p>Recording artists, producers, publishers, music supervisors, filmmakers, advertisers, and other approved creative partners.</p>
    <h3>What’s possible</h3><p>Artist cuts, co-writing, publishing partnerships, and synchronization licensing for film, television, advertising, digital media, and other commercial uses.</p>
    <h3>Who owns it</h3><p>All songs, lyrics, melodies, compositions, and related intellectual property remain the property of Brandon J. Bain and their respective rights holders unless otherwise agreed to in writing. No song may be recorded, reproduced, distributed, altered, licensed, or commercially used without prior written authorization and an executed agreement.</p>
    <h3>Next step</h3><p>Shortlist the songs you want to talk about and send the list. For availability, publishing information, or permission requests, write to <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`, 'Licensing'));
  P.push(page('notes', 'paper legal', `${frieze('retrospective-song', 'miss-you-missing-me', 'interlocking-hearts', 'you-just-might-miss-it')}<h2>Good to know</h2>
    <h3>Releases and stems</h3><p>Every song in this catalog has been released. Stems can be created for any song on request.</p>
    <h3>How the demos were made</h3><p>The music and vocals on these recordings were created with AI tools. Any resemblance to existing artists or recordings is coincidental.</p>
    <h3>Co-writers</h3><p>${[...new Set(songs.map((s) => s.writers).filter(Boolean))].map((w) => { const t = songs.filter((s) => s.writers === w).map((s) => `“${esc(s.title)}”`); return `${t.join(' and ')} ${t.length > 1 ? 'were' : 'was'} written by ${esc(w)}.`; }).join(' ')}</p>
    <h3>Artists named in this catalog</h3><p>Morgan Wallen is named only to identify the artist a song is intended to be offered to. Brandon J. Bain and B41N are not affiliated with, sponsored by, or endorsed by Morgan Wallen, his label, or his publishers, and claim no rights in his work. His name, likeness, trademarks, recordings, and compositions belong to him and their respective owners.</p>`, 'Good to know'));
  P.push(page('shortlist', 'paper short', `${wide('img/sound/permanent-reminder-p.webp')}<h2>Your shortlist</h2><div data-shortlist></div>`, 'Shortlist'));
  if (!single) P.push({ ...poster(byId['breaking-through'].col, byId['breaking-through']), key: 'p-shortlist', name: 'Shortlist' });
  P.push(page('contact', 'paper contact', `${wide(sky('singles', 1))}<div class="mid"><h2>Let’s get a song cut</h2><a class="pill" href="mailto:${EMAIL}?subject=B41N%20song%20catalog"><span>Email Brandon</span></a><p class="mail">${EMAIL}</p></div><div class="links">${LINKS.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</div><p class="fine">© ${new Date().getFullYear()} B41N. All rights reserved.</p>`, 'Contact'));
  if (!single) P.push(page('end2', 'paper hard end', mosaic));
  P.push(page('back', 'cover hard back', `<div class="full" style="background-image:url(img/form/back-p.webp)"></div>${foilLogo}<p class="by web">becausemarketing.net/b41n</p>`, 'Back cover'));

  pages = P; at = {};
  P.forEach((p, i) => { p.i = i; at[p.key] = i; (p.ids || []).forEach((id) => { at[id] = i; }); });
  last = single ? P.length - 1 : P.length / 2;
  if (!single && P.length % 2) console.error('The book needs an even number of pages, got', P.length);
}
const gauge = Object.assign(document.createElement('div'), { id: 'gauge', inert: true }); document.body.append(gauge);
const spreadOf = (i) => (single ? i : Math.ceil(i / 2));
const leftOf = (s) => (single ? null : pages[2 * s - 1]);
const rightOf = (s) => (single ? pages[s] : pages[2 * s]);

function render(p, side) {
  const el = document.createElement('div');
  if (!p) { el.className = 'page none'; return el; }
  el.className = `page ${p.cls} ${side}`;
  const plain = /cover|end|poster/.test(p.cls) || p.key === 'portrait' || p.key === 'cover';
  el.innerHTML = `${p.html}${plain ? '' : `<footer><span>${esc(p.name)}</span><b>${p.i}</b></footer>`}`;
  $$('[data-pg]', el).forEach((x) => { x.textContent = at[x.dataset.pg]; });
  $$('[data-shortlist]', el).forEach(fillShortlist);
  sync(el);
  // Copy varies a lot in length: step the type down until this page fits, and remember the step.
  // If the smallest comfortable size is still too long, go back up a little and let the page scroll.
  const steps = single ? 3 : 4, fit = (n) => { for (let i = 1; i <= 4; i++) el.classList.toggle(`fit${i}`, i <= n); };
  if (p.fit === undefined) {
    gauge.replaceChildren(el);
    for (p.fit = 0; p.fit < steps && spills(el); p.fit++) fit(p.fit + 1);
    p.long = spills(el); if (p.long && single) p.fit = 1;
    el.remove();
  }
  fit(p.fit);
  if (p.long) scroller(el, p);
  return el;
}
/** True when anything on a page runs past its edge, into its footer or, on a song, into its player. */
function spills(el) {
  const box = el.getBoundingClientRect(), foot = $(':scope>footer', el), end = foot ? foot.getBoundingClientRect().top : box.bottom - 8;
  if (el.scrollHeight - el.clientHeight > 1) return true;
  for (const c of el.children) {
    if (c === foot || c.matches('.full,.wall,.plate,.sheen,.bleed,.frieze,.scene,.banner')) continue;
    for (const x of [c, ...$$('h1,h2,h3,p,li,blockquote,cite,.pill,.deck,.links', c)]) { const b = x.getBoundingClientRect(); if (b.height && (b.bottom > end + 1 || b.top < box.top - 1)) return true; }
  }
  return $$('.song', el).some((s) => { const d = $('.deck', s).getBoundingClientRect().top, b = $('blockquote', s) || $('.body', s); return b.getBoundingClientRect().bottom > d + 1; });
}
function scroller(el, p) {
  const box = document.createElement('div'), more = document.createElement('button');
  box.className = 'scroll'; box.tabIndex = 0; box.setAttribute('role', 'region'); box.setAttribute('aria-label', p.name || 'Page'); box.dataset.i = p.i;
  box.append(...[...el.children].filter((c) => !c.matches('.full,.sheen,footer')));
  more.className = 'more'; more.innerHTML = 'Scroll for more<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';
  more.onclick = () => box.scrollBy({ top: box.clientHeight * 0.8, behavior: calm.matches ? 'auto' : 'smooth' });
  const mark = () => el.classList.toggle('rest', box.scrollHeight - box.clientHeight - box.scrollTop > 12);
  box.addEventListener('scroll', () => { p.top = box.scrollTop; mark(); }, { passive: true });
  el.classList.add('long', 'rest'); el.append(box, more);
}
/** A page keeps its scroll position while it turns. Call once it is in the document. */
const keepPlace = (root) => $$('.scroll', root).forEach((b) => { b.scrollTop = pages[b.dataset.i].top || 0; b.dispatchEvent(new Event('scroll')); });

/* ---------- BOOK ---------- */
const stage = $('#stage'), book = $('#book');
let W = 640, H = 800, z = 1, cur = 0, leaves = [], queued = null, L, R, stackL, stackR, peek = null;
const N = 12;                                            // strips a page is cut into so it can bend
/** Safari's engine (every iPhone browser included) draws the bending strips in the wrong order, so there, and on
    any one-page screen, the page folds over in 2D instead. Only Safari's engine has GestureEvent. */
const WEBKIT = 'GestureEvent' in window || /[?&]fold\b/.test(location.search);
let flat = false;

function measure() {
  const r = stage.getBoundingClientRect(), was = single;
  single = r.width < 1000 && r.height > r.width * 0.95;
  if (single) { W = 390; z = (r.width - 20) / W; H = clamp((r.height - 14) / z, r.width > 600 ? 590 : 470, 760); z = Math.min(z, (r.height - 14) / H); }
  else { W = 640; H = 800; z = Math.min((r.width - (r.width > 1000 ? 170 : 24)) / (2 * W), (r.height - 34) / H); }
  flat = single || WEBKIT;
  document.documentElement.classList.toggle('single', single); document.documentElement.classList.toggle('flat', flat);
  $('#hint').textContent = innerHeight < 480 ? 'Turn your phone upright for bigger pages.' : matchMedia('(pointer: coarse)').matches ? 'Swipe to turn the page. Tap play on any song.' : 'Drag a page or use the arrow keys. Press play on any song.';
  const s = document.documentElement.style;
  s.setProperty('--z', z); s.setProperty('--W', `${W * z}px`); s.setProperty('--H', `${H * z}px`); s.setProperty('--h', `${H}px`);
  return was !== single;
}
function layout(keepKey) {
  endScrub();
  buildPages();
  book.innerHTML = '<div class="board l"></div><div class="board r"></div><div class="edge l"></div><div class="edge r"></div><div class="slot l"></div><div class="slot r"></div>';
  [L, R, stackL, stackR] = [$('.slot.l', book), $('.slot.r', book), $('.edge.l', book), $('.edge.r', book)];
  leaves = []; peek = null; queued = null;
  cur = clamp(spreadOf(at[keepKey] ?? 0), 0, last);
  put(L, leftOf(cur), 'l'); put(R, rightOf(cur), 'r'); settle();
  $('#rail').max = last;
  $('.ticks').innerHTML = cols.map((c) => `<i style="left:${(spreadOf(at[c.id]) / last) * 100}%"></i>`).join('');
}
const put = (slot, p, side) => { slot.replaceChildren(render(p, side)); keepPlace(slot); slot.classList.toggle('empty', !p); };

/** The page name sits centered over the slider's handle, and stops at the edge of the screen. */
function label(s) {
  const l = leftOf(s), r = rightOf(s), p = [r, l].find((x) => x && x.name) || r || l, nums = [l, r].filter(Boolean).map((x) => x.i);
  const slide = $('.slide'), out = $('#where'), f = (scrub ? +$('#rail').value : s) / last;
  slide.style.setProperty('--f', f); $('#rail').setAttribute('aria-valuetext', p.name);
  out.textContent = p.key === 'cover' || p.key === 'back' ? p.name : single ? `${p.name} · ${nums[0]}` : `${p.name} · ${nums.join('–')} of ${pages.length - 1}`;
  const box = slide.getBoundingClientRect(), tw = parseFloat(getComputedStyle(slide).getPropertyValue('--tw')), w = out.offsetWidth;
  const x = tw / 2 + (box.width - tw) * f - w / 2;
  slide.style.setProperty('--wx', `${clamp(x, 12 - box.left, innerWidth - 12 - w - box.left)}px`);
}

/** Covers, page edges and the book's place on the table, for any point between two spreads. */
function dress(p) {
  const f = p / last, front = p < 0.5, back = p > last - 0.5;
  book.classList.toggle('at-front', front); book.classList.toggle('at-back', back);
  book.style.setProperty('--shift', single ? '0px' : `${((Math.max(0, p - last + 1) - Math.max(0, 1 - p)) * W * z) / 2}px`);
  stackL.style.width = `${front ? 0 : 2 + f * 11}px`; stackR.style.width = `${back ? 0 : 2 + (1 - f) * 11}px`;
}
/** Everything that follows the current spread: shift, page stack, address, labels, neighbours. */
function settle() {
  const open = [leftOf(cur), rightOf(cur)];
  pages.forEach((p) => { if (!open.includes(p)) p.top = 0; });
  dress(cur);
  $('#prev').disabled = cur === 0; $('#next').disabled = cur === last;
  tint();
  const l = leftOf(cur), r = rightOf(cur), main = [r, l].find((p) => p && p.name) || r || l;
  const nums = [l, r].filter(Boolean).map((p) => p.i);
  $('#rail').value = cur;
  label(cur);
  $('#live').textContent = `${main.name}, page ${nums.join(' and ')}`;
  const key = (l && l.name ? l : main).key;
  try { history.replaceState(null, '', key === 'cover' ? location.pathname + location.search : `#${key}`); } catch {}
  for (const s of [cur - 1, cur + 1]) if (s >= 0 && s <= last) for (const p of [leftOf(s), rightOf(s)]) if (p) for (const m of p.html.matchAll(/img\/[\w/-]+\.webp/g)) new Image().src = m[0];
  Film.keep();
}

/** The room takes a quiet tint from the collection that is open. */
let lit = '';
const tint = () => light([rightOf(cur), leftOf(cur)].map((p) => p && /\bk-([\w-]+)/.exec(p.cls)).find(Boolean)?.[1] || 'cover');
function light(k) {
  if (k === lit) return;
  lit = k;
  const room = $('#room'), next = document.createElement('div');
  next.className = `room k-${k}`; room.append(next);
  next.animate([{ opacity: 0 }, { opacity: 1 }], { duration: calm.matches ? 0 : 1400, easing: 'ease' }).onfinish = () => { if (room.lastChild === next) room.replaceChildren(next); };
}
/** A turning page: vertical strips, each hinged on the one before, front and back printed on both faces. */
function makeLeaf(from, to, cuts = N) {
  const fwd = to > from, front = fwd ? rightOf(from) : rightOf(to), back = fwd ? leftOf(to) : leftOf(from);
  const stiff = (p) => !!p && p.cls.split(' ').includes('hard'), hard = stiff(front) || stiff(back); // the covers only, not 'k-hard-way-home'
  if (flat) return makeFold(from, to, fwd, front, back, hard);
  const n = hard ? 1 : cuts, w = (W * z) / n, el = document.createElement('div');
  el.className = `leaf${hard ? ' board-leaf' : ''}`; el.inert = true; el.setAttribute('aria-hidden', 'true');
  const F = render(front, 'r'), B = back ? render(back, 'l') : Object.assign(document.createElement('div'), { className: 'page paper blank l' });
  const strips = []; let host = el;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div'); s.className = 'strip'; s.style.width = `${w}px`; s.style.left = i ? `${w}px` : 0;
    const face = (cls, src, off) => {
      const f = document.createElement('div'); f.className = `face ${cls}`; f.style.width = `${w + (hard || i === n - 1 ? 0 : 1.5)}px`;
      const c = src.cloneNode(true); c.style.marginLeft = `${-off / z}px`; f.append(c);
      const sh = document.createElement('i'); sh.className = 'shade'; f.append(sh); s.append(f); return sh;
    };
    const a = face('f', F, i * w), b = face('b', B, (n - 1 - i) * w - (hard || i === n - 1 ? 0 : 1.5));
    host.append(s); host = s; strips.push({ s, a, b });
  }
  const cast = [document.createElement('div'), document.createElement('div')];
  cast[0].className = 'cast l'; cast[1].className = 'cast r'; if (!Math.min(from, to)) cast[0].hidden = true; if (Math.max(from, to) === last) cast[1].hidden = true; book.append(...cast, el); keepPlace(el);
  return { from, to, fwd, el, cast, strips, hard, t: 0, raf: 0 };
}
/** t runs 0 to 1 as the page goes from right to left. The free edge leads, then trails, like paper in the air. */
function pose(leaf) {
  if (leaf.front) { fold(leaf); return; }
  const t = leaf.fwd ? leaf.t : 1 - leaf.t, A = -180 * t, n = leaf.strips.length;
  const bend = leaf.hard ? 0 : 82 * Math.sin(2 * Math.PI * t) + 10 * Math.sin(Math.PI * t);
  // Pages in the air stack in order: first one up is on top where it left, underneath where it lands.
  const rank = leaves.length - leaves.indexOf(leaf), up1 = (t < 0.5) === leaf.fwd;
  leaf.el.style.transform = `translateZ(${7 + (up1 ? rank : -rank) * 0.7}px)`;
  const angle = (i) => clamp(A + bend * (0.5 - (n > 1 ? i / (n - 1) : 0.5)), -180, 0);
  const dark = (i) => Math.sin((angle(clamp(i, 0, n - 1)) * Math.PI) / -180), rgba = (v) => `rgba(48,42,34,${(v * 0.55).toFixed(3)})`;
  leaf.strips.forEach(({ s, a, b }, i) => {
    s.style.transform = `rotateY(${angle(i) - (i ? angle(i - 1) : 0)}deg)`;
    // Shade runs smoothly from strip to strip, so the bend reads as one curve.
    const near = (dark(i - 1) + dark(i)) / 2, far = (dark(i) + dark(i + 1)) / 2;
    a.style.background = `linear-gradient(90deg,${rgba(0.52 * near)},${rgba(0.52 * far)})`;
    b.style.background = `linear-gradient(270deg,${rgba(0.36 * near)},${rgba(0.36 * far)})`;
  });
  const up = Math.sin(Math.PI * t);
  leaf.cast[1].style.opacity = t < 0.5 ? up * 0.75 : up * 0.35; leaf.cast[0].style.opacity = t > 0.5 ? up * 0.75 : up * 0.25;
}
/** The flat page turn: the page is cut along a moving crease, and the part past it is laid back over itself. */
function makeFold(from, to, fwd, front, back, hard) {
  const div = (cls, ...kids) => { const d = document.createElement('div'); d.className = cls; d.append(...kids); return d; };
  const el = div('fold'); el.inert = true; el.setAttribute('aria-hidden', 'true');
  const glow = div('glow'), gloom = div('gloom'), trail = div('trail');
  const F = div('sheet', render(front, 'r'), gloom), B = div('sheet', back ? render(back, 'l') : div('page paper blank l'), glow), under = div('under');
  el.append(under, F, trail, B); book.append(el); keepPlace(el);
  return { from, to, fwd, el, cast: [], hard, t: 0, raf: 0, front: F, back: B, under, trail, glow, gloom, lead: 1 };
}
function fold(leaf) {
  const t = leaf.fwd ? leaf.t : 1 - leaf.t, w = W * z, h = H * z, up = Math.sin(Math.PI * t), { front: F, back: B, under, trail, glow, gloom } = leaf;
  // The later page starts underneath and lands on top.
  const i = leaves.indexOf(leaf) * (leaf.fwd ? 1 : -1);
  under.style.zIndex = F.style.zIndex = 20 - i; trail.style.zIndex = B.style.zIndex = 40 + i;
  if (leaf.hard) {
    // A cover is stiff: one board swinging on the spine, showing whichever side faces the reader.
    const a = -180 * t, first = t < 0.5; F.style.visibility = first ? '' : 'hidden'; B.style.visibility = first ? 'hidden' : '';
    F.style.transformOrigin = '0 50%'; F.style.transform = `perspective(2600px) rotateY(${a}deg)`;
    B.style.transformOrigin = '100% 50%'; B.style.transform = `translateX(${-w}px) perspective(2600px) rotateY(${a + 180}deg)`;
    trail.style.display = 'none'; glow.style.opacity = 0; gloom.style.opacity = 0; under.style.transform = 'none'; under.style.opacity = first ? up * 0.8 : 0;
    return;
  }
  // The crease crosses the middle of the page at x = c and leans by k, so one corner leads.
  const c = w * (1 - t), k = -0.12 * up * leaf.lead, at = (y) => c + k * (y - h / 2);
  const keep = [], over = [], box = [[0, 0], [w, 0], [w, h], [0, h]], d = ([x, y]) => x - at(y);
  box.forEach((p, n) => {
    const q = box[(n + 1) % 4], a = d(p), b = d(q);
    (a <= 0 ? keep : over).push(p);
    if (a * b < 0) { const s = a / (a - b), m = [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s]; keep.push(m); over.push(m); }
  });
  const poly = (pts) => (pts.length > 2 ? `polygon(${pts.map(([x, y]) => `${x.toFixed(2)}px ${y.toFixed(2)}px`).join(',')})` : 'polygon(0 0,0 0,0 0)');
  F.style.clipPath = poly(keep); B.style.clipPath = poly(over.map(([x, y]) => [w - x, y]));
  // Mirror across the crease. The back is already printed mirrored, so this is a plain slide and turn.
  const n = 1 + k * k, m00 = (2 * k * k) / n - 1, m01 = (2 * k) / n, m11 = 2 / n - 1, px = w - c, py = -h / 2;
  B.style.transform = trail.style.transform = `matrix(${-m00},${-m01},${m01},${m11},${c + m00 * px + m01 * py},${h / 2 + m01 * px + m11 * py})`;
  const lean = (Math.atan(k) * 180) / Math.PI;
  glow.style.transform = `translateX(${w - c}px) skewX(${-lean}deg)`; glow.style.opacity = Math.min(1, up * 2.5);
  gloom.style.transform = `translateX(${c}px) skewX(${lean}deg)`; gloom.style.opacity = up * 0.5;
  under.style.transform = `translateX(${c}px) skewX(${lean}deg)`; under.style.opacity = up;
  // Shadow of the free edge, only along the part of it that has left the page.
  const ys = over.filter(([x]) => x > w - 0.01).map((p) => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
  trail.style.opacity = ys.length > 1 ? up : 0; if (ys.length > 1) trail.style.setProperty('--from', `${y0}px`), trail.style.setProperty('--to', `${h - y1}px`);
}
function run(leaf, target, ms, done) {
  cancelAnimationFrame(leaf.raf);
  const a = leaf.t, t0 = performance.now(), ease = leaf.dragged ? (x) => 1 - (1 - x) ** 3 : (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
  const step = (now) => {
    const x = clamp((now - t0) / ms, 0, 1); leaf.t = a + (target - a) * ease(x); pose(leaf);
    if (x < 1) leaf.raf = requestAnimationFrame(step); else done();
  };
  leaf.raf = requestAnimationFrame(step);
}
function lift(from, to) {
  const leaf = makeLeaf(from, to); leaves.push(leaf);
  if (leaf.fwd) put(R, rightOf(to), 'r'); else put(L, leftOf(to), 'l');
  pose(leaf); return leaf;
}
function drop(leaf) { leaf.el.remove(); leaf.cast.forEach((c) => c.remove()); leaves = leaves.filter((x) => x !== leaf); }
function land(leaf, ms = single ? 780 : 1000) {
  leaf.landing = true; cur = leaf.to; settle();
  run(leaf, 1, ms, () => {
    if (leaf.fwd) put(L, leftOf(leaf.to), 'l'); else put(R, rightOf(leaf.to), 'r');
    drop(leaf);
    if (!leaves.length && queued !== null) { const q = queued; queued = null; go(q); }
  });
}
function fallBack(leaf, ms = 420) {
  leaf.dragged = true;
  run(leaf, 0, ms, () => { if (leaf.fwd) put(R, rightOf(leaf.from), 'r'); else put(L, leftOf(leaf.from), 'l'); drop(leaf); Film.keep(); });
}
/** Turn to a spread. Quick presses overlap; a far jump riffles a few pages on the way. */
function go(to) {
  to = clamp(to, 0, last);
  if (scrub) { scrub.held = false; scrub.to = to; $('#rail').value = to; label(to); return; }
  if (peek) { const p = peek; peek = null; if (p.to === to) { land(p, 850); return; } p.el.style.display = 'none'; cancelAnimationFrame(p.raf); if (p.fwd) put(R, rightOf(p.from), 'r'); else put(L, leftOf(p.from), 'l'); drop(p); }
  if (to === cur) return;
  if (calm.matches) { cur = to; put(L, leftOf(cur), 'l'); put(R, rightOf(cur), 'r'); book.animate([{ opacity: 0.2 }, { opacity: 1 }], 220); settle(); return; }
  const fwd = to > cur;
  if (leaves.some((l) => l.fwd !== fwd || !l.landing) || leaves.length > 3) { queued = to; return; }
  const span = Math.abs(to - cur), hops = span > 6 ? 4 : span > 2 ? 3 : 1, from = cur;
  if (hops === 1) { land(lift(cur, to)); return; }
  const stops = Array.from({ length: hops }, (_, i) => (i === hops - 1 ? to : from + (fwd ? 1 : -1) * (i + 1)));
  stops.forEach((s, i) => setTimeout(() => { if (scrub || cur !== (i ? stops[i - 1] : from)) return; land(lift(cur, s), 820 + i * 60); }, i * 130));
}
const goKey = (k) => { if (k in at) go(spreadOf(at[k])); };

/* dragging and edge peeling */
let drag = null;
book.addEventListener('pointerdown', (e) => {
  if (e.button || scrub || calm.matches || e.target.closest('button:not(.wall>*),a,input,.wave,.film')) return;
  drag = { x: e.clientX, y: e.clientY, id: e.pointerId, leaf: null, time: e.timeStamp };
});
addEventListener('pointermove', (e) => {
  if (drag && e.pointerId === drag.id) {
    const dx = e.clientX - drag.x;
    if (!drag.leaf) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return;
      const to = cur + (dx < 0 ? 1 : -1);
      if (to < 0 || to > last || leaves.some((l) => l !== peek)) { drag = null; return; }
      if (peek && peek.to === to) { drag.leaf = peek; peek = null; cancelAnimationFrame(drag.leaf.raf); }
      else { if (peek) { fallBack(peek, 1); peek = null; } drag.leaf = lift(cur, to); const b = book.getBoundingClientRect(); drag.leaf.lead = drag.y < b.top + b.height * 0.4 ? -1 : 1; }
      drag.t0 = drag.leaf.t; drag.leaf.dragged = true; document.documentElement.classList.add('grabbing');
    }
    const range = W * z * (single ? 1.05 : 1.7);
    drag.leaf.t = clamp(drag.t0 + (drag.leaf.fwd ? -dx : dx) / range, 0, 1); drag.v = (e.clientX - (drag.px ?? e.clientX)) / Math.max(1, e.timeStamp - (drag.pt ?? e.timeStamp)); drag.px = e.clientX; drag.pt = e.timeStamp;
    pose(drag.leaf); return;
  }
  if (e.pointerType !== 'mouse' || scrub || single || calm.matches || e.buttons) return;
  const r = book.getBoundingClientRect(), y = e.clientY > r.top && e.clientY < r.bottom, m = 40 * z, over = !e.target.closest?.('button,a,dialog,.player,.rail,.top');
  const side = y && over && cur !== last && R.firstChild && inEdge(R, e.clientX, 1, m) ? 1 : y && over && cur !== 0 && inEdge(L, e.clientX, -1, m) ? -1 : 0;
  book.classList.toggle('edge-hot', !!side);
  if (side && !peek && !leaves.length && !Film.on) { peek = lift(cur, cur + side); peek.dragged = true; run(peek, 0.055, 320, () => {}); }
  else if (!side && peek) { const p = peek; peek = null; fallBack(p, 260); }
});
const inEdge = (slot, x, dir, m) => { const b = slot.getBoundingClientRect(); return dir > 0 ? x > b.right - m && x < b.right + 6 : x < b.left + m && x > b.left - 6; };
const release = (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null; document.documentElement.classList.remove('grabbing');
  if (!d.leaf) {
    if (peek && e.type === 'pointerup') go(peek.to);
    else if (single && e.type === 'pointerup' && !e.target.closest('button,a,[data-listen]') && Math.abs(e.clientX - d.x) < 6) { const f = e.clientX / innerWidth; if (f > 0.86) go(cur + 1); else if (f < 0.14) go(cur - 1); }
    return;
  }
  const flick = d.leaf.fwd ? d.v < -0.35 : d.v > 0.35;
  if (flick || d.leaf.t > 0.36) land(d.leaf, 300 + 520 * (1 - d.leaf.t)); else fallBack(d.leaf);
};
addEventListener('pointerup', release); addEventListener('pointercancel', release);
$('#prev').onclick = () => go((queued ?? cur) - 1);
$('#next').onclick = () => go((queued ?? cur) + 1);

/* The slider turns the pages as it moves. `pos` is where the book is, in spreads and parts of a spread; it chases the handle.
   Slowly, one page follows the hand. The further the handle gets ahead, the more pages are in the air at once. */
let scrub = null;
const nearest = (v) => clamp(Math.round(v), 0, last);
function clearLeaves() { leaves.slice().forEach((l) => { cancelAnimationFrame(l.raf); drop(l); }); peek = null; queued = null; }
function endScrub() {
  if (!scrub) return;
  cancelAnimationFrame(scrub.raf); scrub = null; clearLeaves(); book.classList.remove('scrub');
}
function startScrub() {
  clearLeaves(); drag = null; document.documentElement.classList.remove('grabbing'); book.classList.remove('edge-hot');
  scrub = { pos: cur, to: cur, held: true, lo: cur, hi: cur, at: performance.now() };
  put(L, leftOf(cur), 'l'); put(R, rightOf(cur), 'r'); book.classList.add('scrub');
  scrub.raf = requestAnimationFrame(chase);
}
/** Show the book at `p`: page i, on its way from spread i to i + 1, is in the air while p passes it. */
function hold(p, spread) {
  const t = (i) => (p - i + (spread - 1) / 2) / spread;
  let lo = Math.max(0, Math.floor(p - (spread + 1) / 2)), hi;
  while (lo < last && t(lo) >= 1 - 1e-4) lo++;
  for (hi = lo; hi < last && t(hi) > 1e-4;) hi++;
  // Pages rushing past are cut into fewer strips, which are quicker to build; one that slows down gets its full curve back.
  const cuts = spread > 1.5 ? N / 2 : N, rough = (l) => spread < 1.1 && l.strips && !l.hard && l.strips.length < N;
  leaves.slice().forEach((l) => { if (l.from < lo || l.from >= hi || rough(l)) drop(l); });
  for (let i = lo; i < hi; i++) if (!leaves.some((l) => l.from === i)) leaves.push(makeLeaf(i, i + 1, cuts));
  leaves.sort((a, b) => a.from - b.from);
  if (lo !== scrub.lo) put(L, leftOf(lo), 'l');
  if (hi !== scrub.hi) put(R, rightOf(hi), 'r');
  scrub.lo = lo; scrub.hi = hi;
  leaves.forEach((l) => { l.t = clamp(t(l.from), 0, 1); pose(l); });
  dress(p);
}
function chase(now) {
  const s = scrub, dt = clamp(now - s.at, 1, 50), gap = s.to - s.pos; s.at = now;
  const step = gap * (1 - Math.exp(-dt / (s.held ? 55 : 90))), most = (dt * last) / 1000; // the whole book in a second at most
  s.pos += clamp(step, -most, most);
  if (Math.abs(s.to - s.pos) < 0.004) s.pos = s.to;
  cur = nearest(s.pos);
  if (!s.held && s.pos === s.to) { endScrub(); put(L, leftOf(cur), 'l'); put(R, rightOf(cur), 'r'); settle(); return; }
  hold(s.pos, 1 + clamp(Math.abs(s.to - s.pos) - 0.4, 0, 3));
  if (Math.abs(s.to - s.pos) < 0.6) tint(); // the room changes color once the pages slow down
  s.raf = requestAnimationFrame(chase);
}
$('#rail').oninput = (e) => {
  const v = +e.target.value, n = nearest(v);
  if (calm.matches) { // no moving pages: each spread simply appears as the handle reaches it
    if (n !== cur) { clearLeaves(); cur = n; put(L, leftOf(cur), 'l'); put(R, rightOf(cur), 'r'); settle(); }
    e.target.value = v; $('.slide').style.setProperty('--f', v / last); return;
  }
  if (!scrub) startScrub();
  scrub.held = true; scrub.to = v; label(n);
};
$('#rail').onkeydown = (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const d = { ArrowRight: 1, ArrowUp: 1, PageDown: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: -1 }[e.key], from = scrub ? nearest(scrub.to) : queued ?? cur;
  if (d) go(from + d); else if (e.key === 'Home') go(0); else if (e.key === 'End') go(last); else return;
  e.preventDefault();
};
new ResizeObserver(() => { if (pages.length) label(nearest(+$('#rail').value)); }).observe($('.slide'));
document.fonts?.ready.then(() => { if (pages.length) label(nearest(+$('#rail').value)); });
/** Let go: the book finishes on the nearest spread. `change` alone is not enough: it stays silent when the handle ends where it began. */
const letGo = () => { if (scrub?.held) go(nearest(scrub.to)); else if (calm.matches) settle(); };
$('#rail').onchange = (e) => { letGo(); if (!scrub) go(nearest(+e.target.value)); };
for (const ev of ['mouseup', 'touchend', 'blur']) $('#rail').addEventListener(ev, letGo);

/* ---------- PLAYER ---------- */
const audio = new Audio(); audio.preload = 'none';
let now = null, ac = false;
function play(id, acoustic = false) {
  const s = byId[id]; if (!s || !s.audio) return;
  if (now === s && ac === acoustic) { if (audio.paused) start(); else audio.pause(); return; }
  now = s; ac = acoustic; audio.src = src(acoustic ? s.acoustic : s.audio); start();
  $('#player').hidden = false; $('#hint').classList.add('gone');
  $('#pcover').innerHTML = art(s); $('#ptitle').textContent = s.title; $('#pcol').textContent = acoustic ? `${s.col.name}, acoustic version` : s.col.name;
  $('#pwave').innerHTML = $(':scope > *', Object.assign(document.createElement('div'), { innerHTML: wave(s) })).innerHTML;
  $('#pdur').textContent = mmss(s.sec); $('#plyr').hidden = !s.lyrics;
  if ('mediaSession' in navigator) { try { navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: 'B41N', album: s.col.name }); } catch {} }
  sync(document); tick(); Live.follow(s);
}
const start = () => audio.play().catch((e) => { if (e.name !== 'AbortError') toast('That demo would not load. Check your connection and try again.'); });
function step(d) { const list = songs.filter((s) => s.audio), i = list.indexOf(now); play(list[(i + d + list.length) % list.length].id); }
function tick() {
  const d = audio.duration || (now ? now.sec : 0), f = d ? audio.currentTime / d : 0;
  $('#pnow').textContent = mmss(audio.currentTime || 0); if (audio.duration) $('#pdur').textContent = mmss(audio.duration);
  $('#pwave').setAttribute('aria-valuenow', Math.round(f * 100));
  const paint = (w, f) => { const b = w.children, k = Math.round(f * b.length); for (let i = 0; i < b.length; i++) b[i].classList.toggle('on', i < k); };
  paint($('#pwave'), f);
  if (now) $$(`[data-wave="${now.id}"]`).forEach((w) => paint(w, f));
}
function sync(root) {
  const on = !audio.paused;
  $$('[data-play]', root).forEach((b) => { const me = now && b.dataset.play === now.id && !!b.dataset.ac === ac; b.classList.toggle('on', !!(me && on)); });
  $$('[data-song]', root).forEach((b) => b.classList.toggle('live', !!now && b.dataset.song === now.id));
  $$('.record', root).forEach((b) => b.classList.toggle('spin', !!now && on && b.dataset.col === now.col.id));
  $$('[data-star]', root).forEach((b) => { const y = short.has(b.dataset.star); b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); });
  $('#pplay').classList.toggle('on', on); $('#pplay').setAttribute('aria-label', on ? 'Pause' : 'Play');
  if (now) $('#pstar').classList.toggle('on', short.has(now.id));
}
for (const ev of ['play', 'pause']) audio.addEventListener(ev, () => sync(document));
audio.addEventListener('play', () => Film.stop());
audio.addEventListener('timeupdate', tick);
audio.addEventListener('ended', () => step(1));
$('#pplay').onclick = () => now && (audio.paused ? start() : audio.pause());
$('#pnext').onclick = () => step(1); $('#pprev').onclick = () => (audio.currentTime > 4 ? (audio.currentTime = 0) : step(-1));
$('#pcover').onclick = () => now && Live.open(now.id);
$('#plyr').onclick = () => now && showLyrics(now.id);
$('#pstar').onclick = () => now && star(now.id);
const seek = (w, x) => { const b = w.getBoundingClientRect(); if (audio.duration) { audio.currentTime = clamp((x - b.left) / b.width, 0, 0.999) * audio.duration; tick(); } };
$('#pwave').addEventListener('pointerdown', (e) => { const w = e.currentTarget; seek(w, e.clientX); w.setPointerCapture(e.pointerId); w.onpointermove = (m) => seek(w, m.clientX); w.onpointerup = w.onpointercancel = () => { w.onpointermove = null; }; });
$('#pwave').addEventListener('keydown', (e) => { const d = { ArrowRight: 5, ArrowLeft: -5 }[e.key]; if (d && audio.duration) { e.stopPropagation(); audio.currentTime = clamp(audio.currentTime + d, 0, audio.duration - 1); } });
if ('mediaSession' in navigator) for (const [k, f] of [['nexttrack', () => step(1)], ['previoustrack', () => step(-1)], ['play', start], ['pause', () => audio.pause()]]) try { navigator.mediaSession.setActionHandler(k, f); } catch {}

/* ---------- SHORTLIST ---------- */
const short = new Set(store.get('b41n-shortlist') || []);
function star(id) {
  if (short.has(id)) short.delete(id); else { short.add(id); toast(`${byId[id].title} is on your shortlist`); }
  store.set('b41n-shortlist', [...short]); count(); sync(document);
  const p = pages[at.shortlist]; delete p.fit; // its length changed, so fit it again
  if (leftOf(cur) === p) put(L, p, 'l'); else if (rightOf(cur) === p) put(R, p, 'r');
}
const count = () => { const c = $('.count'); c.textContent = short.size; c.hidden = !short.size; };
const picked = () => [...short].map((id) => byId[id]).filter(Boolean);
const listText = () => picked().map((s, i) => `${i + 1}. ${s.title} (${s.col.name}${s.sec ? `, ${mmss(s.sec)}` : ''})`).join('\n');
function fillShortlist(el) {
  const p = picked();
  if (!p.length) { el.innerHTML = '<p class="lead">Nothing here yet.</p><p>Tap the bookmark on any song and it lands on this page, ready to send. Your list stays on this device.</p><button class="pill" data-go="contents"><span>Browse the collections</span></button>'; return; }
  const body = `Hi Brandon,\n\nI went through the B41N catalog and would like to talk about:\n\n${listText()}\n\n`;
  el.innerHTML = `<ol class="tracks">${p.map((s, i) => `<li data-song="${s.id}"><button class="play" data-play="${s.id}" ${s.audio ? '' : 'disabled'} aria-label="Play ${esc(s.title)}"><em>${i + 1}</em>${I.play}</button>${thumb(s)}<button class="name" data-go="${s.id}">${esc(s.title)}<small>${esc(s.col.name)}</small></button><button class="mark on" data-star="${s.id}" aria-label="Remove ${esc(s.title)}">${I.mark}</button></li>`).join('')}</ol>
    <div class="acts"><a class="pill" href="mailto:${EMAIL}?subject=${encodeURIComponent('B41N shortlist')}&body=${encodeURIComponent(body)}"><span>Email this list</span></a><button class="txt" data-copy>Copy it instead</button></div>`;
  sync(el);
}

/* ---------- FIND ---------- */
const FILTERS = {
  female: (s) => /Female|Duet/.test(s.voice) || s.col.voice === 'Female voice', male: (s) => /^Male|Duet/.test(s.voice) || (!s.voice && s.col.voice === 'Male voice'),
  duet: (s) => s.voice === 'Duet', country: (s) => COUNTRY.includes(s.col.id) || s.tags.includes('Country'),
  pop: (s) => !COUNTRY.includes(s.col.id) && (s.col.id !== 'singles' || s.tags.some((t) => /Pop|Rock|Indie|EDM|R&B/.test(t))),
  acoustic: (s) => !!s.acoustic, short: (s) => s.audio && s.sec < 210, new: (s) => s.col.id === 'singles', video: (s) => !!s.video,
};
const CHIP = { video: 'Has a video', female: 'Female voice', male: 'Male voice', duet: 'Duet', country: 'Country', pop: 'Pop, rock, indie', acoustic: 'Acoustic version', short: 'Under 3:30', new: 'Singles' };
let active = new Set();
function search() {
  const q = $('#q').value.trim().toLowerCase().replace(/’/g, "'"), hay = (s) => `${s.title} ${s.story || ''} ${s.style || ''} ${s.lyric || ''} ${s.col.name} ${s.col.genre} ${s.tags.join(' ')} ${s.words || ''}`.toLowerCase().replace(/’/g, "'");
  const hits = songs.filter((s) => [...active].every((k) => FILTERS[k](s)) && (!q || hay(s).includes(q)));
  if (q) hits.sort((a, b) => b.title.toLowerCase().includes(q) - a.title.toLowerCase().includes(q));
  $('#found').textContent = hits.length === 1 ? '1 song' : `${hits.length} songs`;
  $('#results').innerHTML = hits.map((s) => `<li data-song="${s.id}"><button class="play" data-play="${s.id}" ${s.audio ? '' : 'disabled'} aria-label="Play ${esc(s.title)}">${I.play}</button>${thumb(s)}<button class="name" data-go="${s.id}"><b>${esc(s.title)}${reel(s)}</b><small>${esc(s.col.name)}</small></button><time>${s.sec ? mmss(s.sec) : ''}</time><button class="mark" data-star="${s.id}" aria-label="Shortlist ${esc(s.title)}">${I.mark}</button></li>`).join('');
  $$('#chips button').forEach((b) => b.setAttribute('aria-pressed', active.has(b.dataset.chip)));
  sync($('#find'));
}
function openFind(keys = []) {
  active = new Set(keys); $('#q').value = ''; search(); if (!$('#find').open) $('#find').show(); $('#lyrics').close(); panel();
  loadLyrics().then((l) => songs.forEach((s) => { s.words = (l[s.id] || '').replace(/\s+/g, ' '); })).catch(() => {});
  if (!keys.length && !single) $('#q').focus();
}
$('#chips').innerHTML = Object.entries(CHIP).map(([k, t]) => `<button data-chip="${k}" aria-pressed="false">${t}</button>`).join('');
$('#q').oninput = search;
$('#openFind').onclick = () => ($('#find').open ? $('#find').close() : openFind());

/* ---------- LYRICS ---------- */
function lyricHTML(l) {
  const head = /^\[?\s*((final|pre|post|power|sung|spoken)?[\s-]*(verse|chorus|bridge|intro|outro|hook|pre-?chorus|tag|refrain|instrumental)[^a-z]*(\d+)?[\w\s(),[\]-]{0,18}|spoken( quickly)?)\]?$/i;
  return l.split('\n').map((x) => (!x ? '<br>' : head.test(x) ? `<h3>${esc(x.replace(/[[\]]/g, '').trim().toLowerCase().replace(/^./, (c) => c.toUpperCase()))}</h3>` : `<p>${esc(x)}</p>`)).join('');
}
async function showLyrics(id) {
  const s = byId[id]; $('#find').close(); $('#ltitle').textContent = s.title; $('#lart').innerHTML = `<img src="${pic(s)}" alt="">`; $('#lyrics').className = `k-${s.col.id}`; $('#ltext').textContent = 'Loading…'; if (!$('#lyrics').open) $('#lyrics').show(); panel();
  try {
    const l = (await loadLyrics())[id] || '';
    $('#ltext').innerHTML = lyricHTML(l);
  } catch { lyricsP = null; $('#ltext').textContent = 'The lyrics would not load. Try again in a moment.'; }
  $('#lyrics').scrollTop = 0;
}

/* Videos play on the page itself, in place of the song's picture, or on the stage of the listening view.
   One <video> serves the whole book. It survives a page being drawn again, and stops when its page is turned. */
const Film = (() => {
  const v = document.createElement('video'), box = document.createElement('div'), back = document.createElement('img'); let song = null, live = false, rolling = false;
  Object.assign(v, { controls: true, playsInline: true, preload: 'metadata' }); v.setAttribute('playsinline', ''); back.alt = '';
  box.className = 'film'; box.innerHTML = '<button class="shut" aria-label="Close the video"><svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></svg></button>'; box.prepend(back, v);
  const full = () => document.fullscreenElement === v || !!v.webkitDisplayingFullscreen;
  /** Lay the video over the picture. False when that song's page is not open. */
  function mount() {
    if (live) { box.removeAttribute('style'); $('#lstage').append(box); return true; }
    const el = $(`#book>.slot .song[data-song="${song.id}"]`); if (!el) return false;
    const look = $('.look', el); Object.assign(box.style, { top: `${look.offsetTop}px`, height: `${look.offsetHeight}px` });
    if (box.parentNode !== el) el.append(box);
    return true;
  }
  const roll = () => v.play().catch((e) => { if (e.name !== 'AbortError' && e.name !== 'NotAllowedError' && song) toast('That video would not start. Check your connection and try again.'); });
  function stop() {
    if (!song) return;
    const id = song.id, focus = box.contains(document.activeElement);
    song = null; rolling = false; v.pause(); box.remove(); v.removeAttribute('src'); v.load();
    if (focus) $(`${live ? '#listen' : '#book>.slot'} [data-watch="${id}"]`)?.focus({ preventScroll: true });
  }
  function open(id) {
    const s = byId[id]; if (!s?.video) return;
    stop(); audio.pause(); song = s; live = $('#listen').open;
    back.src = pic(s); v.setAttribute('aria-label', `${s.title}, video`); v.src = film(s);
    if (!mount()) { stop(); return; }
    v.focus({ preventScroll: true }); roll();
    if ('mediaSession' in navigator) { try { navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: 'B41N', album: s.col.name }); } catch {} }
  }
  /** After the book redraws or turns: put the video back on its page, or stop it when that page has gone. */
  function keep() {
    if (!song || live) return;
    if (![leftOf(cur), rightOf(cur)].some((p) => p?.key === song.id)) { stop(); return; }
    const lost = !v.isConnected; if (mount() && lost && rolling) roll();
  }
  v.addEventListener('playing', () => { rolling = true; });
  v.addEventListener('pause', () => { if (v.isConnected) rolling = false; }); // leaving the page also pauses it
  v.addEventListener('ended', stop);
  v.addEventListener('error', () => { if (song && v.getAttribute('src')) { stop(); toast('That video would not load. Check your connection and try again.'); } });
  $('.shut', box).onclick = (e) => { e.stopPropagation(); stop(); };
  for (const ev of ['fullscreenchange', 'webkitendfullscreen']) v.addEventListener(ev, () => { if (song && !full()) refit(); });
  return { open, stop, keep, full, toggle() { if (v.paused) roll(); else v.pause(); }, get on() { return !!song; } };
})();

/* Listening view: a song's sculpture, built live from the same loudness curve as its printed picture.
   The played part stands up, the light travels with the song, and a finger or cursor can move the light. */
const GLOSS = { 'hard-way-home': 0.22, 'porch-light-gospels': 0.12, 'blood-and-bones': 0.06, 'lipstick-letters': 0.42, 'neon-vibes': 0.45, retrospective: 0.35, 'wabi-sabi': 0.2, singles: 0.5 };
const LIVE_VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
/* The song's own picture, lit a second time. Light and dark in the picture stand in for its relief, so a lamp can move over it;
   with the lamp at rest (upper left) and nothing playing it is exactly the printed picture. */
const LIVE_FRAG = `#version 300 es
precision highp float;
uniform sampler2D uM; uniform vec2 uR, uZ, uS; uniform float uP, uA, uL, uG;
out vec4 o;
float lum(vec2 u, float b){ return dot(textureLod(uM, u, b).rgb, vec3(.30, .59, .11)); }
vec2 slope(vec2 u, float b){ vec2 e = exp2(b) / uS; return vec2(lum(u + vec2(e.x, 0.), b) - lum(u - vec2(e.x, 0.), b), lum(u + vec2(0., e.y), b) - lum(u - vec2(0., e.y), b)); }
void main(){ vec2 g = vec2(gl_FragCoord.x, uR.y - gl_FragCoord.y), u = (g - .5 * uR) / max(uR.x / uS.x, uR.y / uS.y) / uS + .5;
  vec3 c = pow(texture(uM, u).rgb, vec3(2.2)); vec2 s = slope(u, 2.) + 1.3 * slope(u, 3.5), d = vec2(cos(uZ.x), sin(uZ.x)), home = vec2(-.788, -.616);
  float turn = clamp(dot(s, d - home) * 1.25, -.55, .9), low = 1. - smoothstep(.34, .95, uZ.y), q = dot((g / uR - .5) * 2., d);
  c *= 1. + turn; c *= 1. + .16 * q * length(d - home);
  float x = u.x - uP, near = exp(-x * x / .010), past = smoothstep(.07, -.07, x), y = dot(c, vec3(.30, .59, .11));
  vec3 rest = mix(vec3(y), c, .72) * .60; c = mix(c, mix(rest, c * 1.05, past), uA);
  c += uA * uL * near * c * (.55 + uG) + uA * uL * near * uG * pow(clamp(y, 0., 1.), 1.5) * vec3(1., .93, .80) * .8;
  c = c * (1. + c * .06) / (1. + c * .06 * step(1., c));
  o = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)), 1.); }`;

/** The live sculpture on a canvas. Returns null when the browser can't draw it; the printed picture then stays. */
function sculptor(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return null;
  const P = gl.createProgram(), at = {}, u = (n) => (n in at ? at[n] : (at[n] = gl.getUniformLocation(P, n)));
  for (const [t, s] of [[gl.VERTEX_SHADER, LIVE_VERT], [gl.FRAGMENT_SHADER, LIVE_FRAG]]) { const S = gl.createShader(t); gl.shaderSource(S, s); gl.compileShader(S); if (!gl.getShaderParameter(S, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(S)); return null; } gl.attachShader(P, S); }
  gl.bindAttribLocation(P, 0, 'p'); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null;
  gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  return {
    size(w, h, q) { const k = Math.min(1.75, devicePixelRatio || 1, Math.sqrt(1.1e6 / Math.max(1, w * h))) * q, x = Math.max(2, Math.round(w * k)), y = Math.max(2, Math.round(h * k)); if (canvas.width !== x || canvas.height !== y) { canvas.width = x; canvas.height = y; } },
    song(s, img) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.uniform1f(u('uG'), GLOSS[s.col.id]); gl.uniform2f(u('uS'), img.naturalWidth, img.naturalHeight); },
    draw({ p, a, l, az, el }) { gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u('uR'), canvas.width, canvas.height); gl.uniform2f(u('uZ'), az, el); gl.uniform1f(u('uP'), p); gl.uniform1f(u('uA'), a); gl.uniform1f(u('uL'), l); gl.drawArrays(gl.TRIANGLES, 0, 3); },
  };
}
/** Loudness of a song from start to end, 0 to 1. */
function level(s) {
  const w = [...s.wave].map((ch) => parseInt(ch, 36) / 35), o = [...w].sort((x, y) => x - y), q = (f) => { const x = f * (o.length - 1), i = Math.floor(x); return o[i] + ((o[i + 1] ?? o[i]) - o[i]) * (x - i); };
  return w.map((v) => clamp((v - q(0.04)) / (q(0.97) - q(0.04) + 1e-6), 0, 1));
}

const Live = (() => {
  const box = $('#listen'), stageEl = $('#lstage'), cv = $('#lcanvas'); let art3 = null, tried = false, song = null, raf = 0, lv = [], q = 1, slow = 0, prev = 0, touch = null, ready = false;
  const st = { p: 0, a: 0, t: 0, l: 0, az: 0, el: 0.5 }, HOME = Math.PI * 1.211; // light from the upper left, as printed
  st.az = HOME;
  const mine = () => song && now === song;
  function frame(ts) {
    raf = 0; if (!box.open || !art3 || !ready) return;
    const dt = Math.min(0.1, (ts - prev) / 1000 || 0.016); if (ts - prev < 26) { raf = requestAnimationFrame(frame); return; }
    slow = dt > 0.075 ? slow + 1 : Math.max(0, slow - 1); if (slow > 12 && q > 0.45) { q *= 0.75; slow = 0; }
    prev = ts;
    const on = mine() && !audio.paused, d = audio.duration || song.sec, f = mine() && d ? audio.currentTime / d : 0, begun = mine() && (on || f > 0);
    const x = f * (lv.length - 1), i = Math.floor(x), loud = lv[i] + ((lv[i + 1] ?? lv[i]) - lv[i]) * (x - i), k = 1 - Math.exp(-dt * 4);
    st.a += ((begun ? 1 : 0) - st.a) * (1 - Math.exp(-dt * 1.6)); st.p += (f - st.p) * (Math.abs(f - st.p) > 0.02 ? k : 1); st.l += ((on ? 0.35 + 0.65 * loud : 0) - st.l) * k;
    if (on && !calm.matches) st.t += dt * (0.25 + 1.1 * loud);
    const az = touch ? touch.az : HOME + (calm.matches ? 0 : 0.55 * Math.sin(st.t * 0.32)), el = touch ? touch.el : 0.5;
    st.az += (az - st.az) * k; st.el += (el - st.el) * k;
    art3.size(stageEl.clientWidth, stageEl.clientHeight, q); art3.draw(st); box.classList.remove('flat');
    if (on || touch || Math.abs(az - st.az) > 0.002 || Math.abs((begun ? 1 : 0) - st.a) > 0.004 || st.l > 0.01 || Math.abs(f - st.p) > 0.001) wake();
  }
  const wake = () => { if (!raf && box.open && art3) raf = requestAnimationFrame(frame); };
  function show(s) {
    song = s; lv = level(s); box.className = `k-${s.col.id}`;
    $('#lpic').src = pic(s);
    $('#lcol').textContent = s.col.name; $('#lname').textContent = s.title; $('#lstory').textContent = s.story || '';
    $('#ldeck').innerHTML = `<button class="play" data-play="${s.id}" ${ac && now === s ? 'data-ac="1"' : ''} aria-label="Play ${esc(s.title)}">${I.play}</button>${wave(s)}<time>${mmss(s.sec)}</time>`;
    Film.stop(); const wt = $('#lwatch'); wt.hidden = !s.video; wt.dataset.watch = s.id;
    const mk = $('#lmark'); mk.dataset.star = s.id; $('#lpage').dataset.go = s.id;
    $('#lwords').innerHTML = ''; if (s.lyrics) loadLyrics().then((l) => { if (song === s) $('#lwords').innerHTML = `<h2>Lyrics</h2>${lyricHTML(l[s.id] || '')}<p class="rights">© Brandon J. Bain. All rights reserved.</p>`; }).catch(() => {});
    $('#lside').scrollTop = 0; sync(box); if (now === s) tick();
    if (!tried) { tried = true; art3 = sculptor(cv); if (art3) cv.addEventListener('webglcontextlost', () => { art3 = null; box.classList.add('flat'); }); }
    box.classList.add('flat'); ready = false;
    if (art3) { const im = new Image(); im.onload = () => { if (song !== s || !art3) return; art3.song(s, im); st.a = 0; st.p = 0; st.t = 0; ready = true; wake(); }; im.src = pic(s); }
  }
  function open(id) {
    const s = byId[id]; if (!s) return; $('#find').close(); $('#lyrics').close(); Film.stop(); if (!box.open) box.showModal(); show(s);
    if (s.audio && (now !== s || audio.paused)) { if (now === s) start(); else play(id); }
  }
  const aim = (e) => { const b = stageEl.getBoundingClientRect(), x = ((e.clientX - b.left) / b.width) * 2 - 1, y = ((e.clientY - b.top) / b.height) * 2 - 1; touch = { az: near(Math.atan2(y, x)), el: clamp(1.05 - Math.hypot(x, y) * 0.6, 0.34, 1.05) }; wake(); };
  const near = (a) => a + Math.round((st.az - a) / (2 * Math.PI)) * 2 * Math.PI;
  stageEl.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.pressure) aim(e); }); stageEl.addEventListener('pointerdown', aim);
  const off = () => { touch = null; st.az = HOME + near0(st.az - HOME); wake(); }, near0 = (a) => a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI;
  for (const ev of ['pointerleave', 'pointerup', 'pointercancel']) stageEl.addEventListener(ev, (e) => { if (ev !== 'pointerup' || e.pointerType !== 'mouse') off(); });
  $('#ldeck').addEventListener('pointerdown', (e) => { const w = e.target.closest('.wave'); if (w && mine()) seek(w, e.clientX); });
  $('#lprev').onclick = () => hop(-1); $('#lnext').onclick = () => hop(1);
  const hop = (d) => { const list = songs.filter((s) => s.audio), i = list.indexOf(song); play(list[(i + d + list.length) % list.length].id); };
  for (const ev of ['play', 'pause', 'seeked', 'timeupdate']) audio.addEventListener(ev, wake);
  addEventListener('resize', wake);
  return { open, follow(s) { if (box.open && song !== s) show(s); }, close() { box.close(); }, get isOpen() { return box.open; }, st };
})();
document.addEventListener('click', (e) => { const a = e.target.closest('[data-listen]'); if (a && !a.closest('.leaf,.fold')) Live.open(a.dataset.listen); });
document.addEventListener('keydown', (e) => { const a = e.target.closest?.('[data-listen]'); if (a && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); Live.open(a.dataset.listen); } }, true);

/* The wall of pictures: point at one and it lifts off the page with its name. On a touch screen the first tap lifts it, the second opens it. */
let finger = false; addEventListener('pointerdown', (e) => { finger = e.pointerType !== 'mouse'; }, true);
/** The lifted tile gets the song's own, sharper picture. */
for (const ev of ['pointerover', 'focusin']) document.addEventListener(ev, (e) => {
  const b = e.target.closest?.('.wall>button'); if (!b || b.dataset.sharp) return;
  const id = b.dataset.go; b.dataset.sharp = 1; $('i', b).style.backgroundImage = `url(${byId[id] ? pic(byId[id]) : sky(id, 1)}),url(img/form/all-p.webp)`;
});
/** True when this tap only lifted a tile. */
function lifted(b) {
  if (!finger || b.classList.contains('up')) return false;
  $$('.wall>.up').forEach((x) => x.classList.remove('up')); b.classList.add('up');
  const pick = $('.pick', b.closest('.page')), name = esc(b.dataset.wall);
  if (pick) pick.innerHTML = `<p><small>${b.dataset.kind || esc(byId[b.dataset.go].col.name)}</small><b>${name}</b></p><button class="pill" data-go="${b.dataset.go}"><span>Open</span></button>`;
  $('#live').textContent = b.dataset.wall; return true;
}

/* ---------- BOOT ---------- */
let toastT; const toast = (m) => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); };
document.addEventListener('click', (e) => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (b.closest('.leaf') || (d.wall && lifted(b))) return;
  if (d.watch) Film.open(d.watch);
  else if (d.play) play(d.play, !!d.ac);
  else if (d.star) star(d.star);
  else if (d.lyrics) showLyrics(d.lyrics);
  else if (d.go) { if (Live.isOpen) Live.close(); if (innerWidth < 1240) $('#find').close(); goKey(d.go); }
  else if (d.turn) go(cur + +d.turn);
  else if (d.brief) openFind([d.brief]);
  else if (d.chip) { if (active.has(d.chip)) active.delete(d.chip); else active.add(d.chip); search(); }
  else if ('copy' in d) navigator.clipboard.writeText(listText()).then(() => toast('Shortlist copied'), () => toast('Copying is blocked in this browser'));
  else if (b.classList.contains('x')) b.closest('dialog').close();
});
addEventListener('keydown', (e) => {
  if (e.target.matches('input[type=search]') && e.key !== 'Escape') return;
  if (e.key === 'Escape') { $('#find').close(); $('#lyrics').close(); }
  if (Film.on && (e.key === ' ' || e.key === 'Escape' || (e.target.closest?.('.film') && e.key.startsWith('Arrow')))) {
    // The browser's own video controls handle their keys while they have the focus.
    if (e.key === 'Escape') { e.preventDefault(); if (!Film.full()) Film.stop(); } else if (e.key === ' ' && !e.target.closest('button,a,video')) { e.preventDefault(); Film.toggle(); }
    return;
  }
  if (Live.isOpen) { if (e.key === ' ' && !e.target.closest('button,a')) { e.preventDefault(); $('#pplay').click(); } return; }
  if (e.target.id === 'rail' || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); $('#next').click(); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); $('#prev').click(); }
  else if (e.key === 'Home') go(0); else if (e.key === 'End') go(last);
  else if (e.key === ' ' && now && !e.target.closest('button,a')) { e.preventDefault(); $('#pplay').click(); }
});
$('#full').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}));
if (!document.fullscreenEnabled) $('#full').hidden = true;
const keyNow = () => (leftOf(cur)?.name ? leftOf(cur) : rightOf(cur) || leftOf(cur)).key;
function refit() {
  if (!pages.length || Film.full()) return; // still loading, or a video fills the screen (the book refits when it closes)
  const k = keyNow();
  if (measure()) { layout(k); return; }
  endScrub(); clearLeaves();
  pages.forEach((p) => { delete p.fit; }); put(L, leftOf(cur), 'l'); put(R, rightOf(cur), 'r'); settle();
}
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(refit, 120); });
/** Phones can enlarge all text after the page has loaded, and web fonts arrive late. Either one means fitting again. */
const probe = Object.assign(document.createElement('span'), { id: 'probe', inert: true, innerHTML: 'Songs by B41N<br><b>Songs by B41N</b>' }); document.body.append(probe);
let probed = 0; new ResizeObserver(() => { const w = probe.offsetWidth; if (probed && w !== probed) { clearTimeout(rz); rz = setTimeout(refit, 60); } probed = w; }).observe(probe);

/** On wide screens an open panel sits beside the book instead of on top of it. */
let beside = false;
function panel() {
  const want = innerWidth >= 1240 && !!$('dialog[open]');
  if (want !== beside) { beside = want; document.documentElement.classList.toggle('panel', want); refit(); }
}
$$('dialog').forEach((d) => d.addEventListener('close', panel));
$('#listen').addEventListener('close', Film.stop);
addEventListener('hashchange', () => goKey(location.hash.slice(1)));
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { const s = document.documentElement.style; s.setProperty('--mx', (e.clientX / innerWidth).toFixed(3)); s.setProperty('--my', (e.clientY / innerHeight).toFixed(3)); } }, { passive: true });

/* embers drifting up behind the book */
function embers() {
  const c = $('#embers'), g = c.getContext('2d'); let w, h, P = [];
  const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; P = Array.from({ length: Math.min(46, w / 26) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 1.7, v: 0.12 + Math.random() * 0.4, p: Math.random() * 6 })); };
  size(); addEventListener('resize', size);
  const f = (t) => { if (!document.hidden) { g.clearRect(0, 0, w, h); for (const e of P) { e.y -= e.v; e.x += Math.sin(t / 2400 + e.p) * 0.22; if (e.y < -5) { e.y = h + 5; e.x = Math.random() * w; } g.globalAlpha = 0.25 + 0.4 * Math.abs(Math.sin(t / 1300 + e.p)); g.fillStyle = e.r > 1.5 ? '#ffae2b' : '#ff6a13'; g.beginPath(); g.arc(e.x, e.y, e.r, 0, 7); g.fill(); } } requestAnimationFrame(f); };
  if (!calm.matches) requestAnimationFrame(f);
}

fetch('catalog.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((data) => {
  cols = data; let n = 0;
  songs = cols.flatMap((c) => c.songs.map((s) => Object.assign(s, { col: c, n: ++n }))); byId = Object.fromEntries(songs.map((s) => [s.id, s]));
  const asked = new URLSearchParams(location.search).get('song'); // links made for the song universe open the same song here
  measure(); count(); layout(location.hash.slice(1) || asked || 'cover'); embers();
  if (asked && /[?&]watch\b/.test(location.search)) Film.open(asked);
  document.documentElement.classList.add('ready');
}).catch((e) => { console.error(e); stage.innerHTML = `<p class="fail">The catalog would not load. Refresh the page, or write to ${EMAIL}.</p>`; });
}
