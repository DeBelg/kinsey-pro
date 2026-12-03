#!/usr/bin/env node
// Build public/content.json from the live Cargo site, so the new front end
// always uses Kinsey's own hosted media (freight.cargo.site + Vimeo) with no re-uploads.
// Usage: node tools/build-content.mjs [--offline]   (--offline reuses research/raw/*.json)
import fs from 'node:fs';
import { parseState, extractPage } from './extract-cargo.mjs';

export const SECTIONS = [
  { slug: 'main-scroll', label: 'Selected' },
  { slug: 'documentary', label: 'Documentary' },
  { slug: 'portraits', label: 'Portraits' },
  { slug: 'commercial', label: 'Commercial' },
  { slug: 'beauty', label: 'Beauty' },
];
export const TEXT_PAGES = ['bio', 'cv', 'contact'];

// "LAUFEY-Hilton-Honors-TV-Commercial-high-7.gif" and "LAUFEY Hilton Honors TV Commercial" -> same key
export function titleKey(title = '') {
  return title
    .toLowerCase()
    .replace(/\.(gif|jpe?g|png|webp|mp4|mov)$/i, '')
    .replace(/[-_]high(-\d+)?$/, '')
    .replace(/[-_]\d+$/, '')
    .replace(/campagin/g, 'campaign')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function prettyTitle(title = '') {
  const fixed = title.replace(/Campagin/g, 'Campaign');
  if (/\s/.test(fixed) && !/\.(gif|jpe?g|png|mp4)$/i.test(fixed)) return fixed.replace(/\s+/g, ' ').trim();
  return fixed
    .replace(/\.(gif|jpe?g|png|webp|mp4|mov)$/i, '')
    .replace(/[-_]high(-\d+)?$/i, '')
    .replace(/---/g, ' & ')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Merge a page's ordered media blocks into projects: one entry per title,
// holding its playable video (Vimeo/mp4) and its preview (gif/image).
export function toProjects(layout) {
  const projects = [];
  const byKey = new Map();
  for (const b of layout) {
    const m = b.media;
    if (!m) continue;
    const key = titleKey(m.title) || b.hash;
    let p = byKey.get(key);
    if (!p) {
      p = { key, title: prettyTitle(m.title), video: null, preview: null, stills: [] };
      byKey.set(key, p);
      projects.push(p);
    }
    if (m.kind === 'vimeo' || m.kind === 'video' || m.kind === 'youtube') {
      p.video = m;
      if (/\s/.test(m.title || '')) p.title = prettyTitle(m.title);
    } else if (m.kind === 'gif' || m.kind === 'image') {
      if (!p.preview) p.preview = m;
      else p.stills.push(m);
    }
  }
  // Untitled stills (camera filenames like 625A6529er, IMG 1234) are photos, not named projects.
  for (const p of projects) p.named = !!p.video || (p.preview?.kind === 'gif' && !/kinseyreel|ezgif/i.test(p.key));
  return projects.filter((p) => !hidden(p));
}

// Left out of the new site on purpose; matched on the normalised title key.
// 2026-11-29 mf: "Remove Vogue Cover" (Towa Bird Vogue cover film + its still).
// 2026-11-29 mf: commercial "lose reflection, it's just blank"; "commercial gifs are too low res and
//   punched in" = the three 736x307 ezgif crops of the reel (the reel itself stays).
export const HIDE = [/^towa bird vogue cover story$/, /^vogue towa img/, /^reflection$/, /^kinseyreel/];
export const hidden = (p) => HIDE.some((re) => re.test(p.key));

// Order changes. key = titleKey of the item; `to` = { section, chapter (index), index }.
//  - 2026-12-03 Kinsey: the Room Series (portraits chapter 1) leads with the trumpet player.
//    (Until then it led Portraits, mf 2026-11-29.)
//  - Operation Rainbow should not end on the man's feet ("3"); move it into the middle (mf 2026-11-29).
export const MOVES = [
  { section: 'portraits', key: '625a7475v1', to: { section: 'portraits', chapter: 1, index: 0 } },
  { section: 'documentary', key: '3', to: { section: 'documentary', chapter: 1, index: 4 } },
];

export function applyMoves(sections, moves = MOVES) {
  for (const mv of moves) {
    const from = sections.find((s) => s.slug === mv.section);
    const to = sections.find((s) => s.slug === mv.to.section);
    if (!from || !to?.chapters[mv.to.chapter]) continue;
    for (const ch of from.chapters) {
      const i = ch.projects.findIndex((p) => p.key === mv.key);
      if (i < 0) continue;
      const [p] = ch.projects.splice(i, 1);
      to.chapters[mv.to.chapter].projects.splice(mv.to.index, 0, p);
      break;
    }
  }
  return sections;
}

// Kinsey's own rewrites (notes of 2026-12-03). Matched on section + current chapter title; text
// paragraphs are separated by \n. Applied after every content refresh so Cargo's old text never returns.
export const COPY = [
  {
    section: 'documentary', title: 'Dior x Saks Carousel of Dreams 2023',
    text: [
      "Americans romanticize Christmas in New York. Miniaturist Rachael Ferris built the tiny worlds inside Dior's Carousel of Dreams at Saks Fifth Avenue, recreating New York and Paris landmarks for the holiday windows.",
      "I pitched Dior a larger series on the makers. When that didn't come together, I photographed it anyway.",
      'I watched the figures get painted by hand and the buildings go together piece by piece, all at fingernail scale. Then the windows opened, and nearly 300,000 lights lit up the ten story facade. Every ten minutes, crowds of thousands gathered in the cold to marvel. It pulled attention away from the tree and took over center stage.',
      'I wanted to photograph both the hands behind the magic and the wonder they created.',
    ],
  },
  {
    section: 'documentary', title: 'Operation Rainbow 2018',
    text: [
      'In 2018, I joined thirty unpaid volunteers on a medical mission to Guatemala with Operation Rainbow, documenting surgeons who provide free orthopedic care to children and young adults with little access to specialized medicine.',
      'I saw a boy walking with his legs bent backward, his body forming a bridge. I saw a broken arm held together with a piece of wood nailed into place. In five days, the team saw 500 patients and performed 70 surgeries.',
      'I had spent five years in healthcare, specializing in physical therapy with stroke patients and people recovering from knee and hip replacements. Watching these surgeons pour themselves into their patients reminded me why so many of us entered the field. It was also the beginning of my documentary work: shining a light on people in need and the people who dedicate themselves to helping them.',
      'On the final day, the lead surgeon, Dr. Gus, noticed I was favoring one leg. A torn ACL, I told him.',
      'Months later, he reconstructed it in Los Angeles with a cadaver ligament and waived the $59,000 surgical fee. I stayed with him and his wife, a nurse practitioner, while I learned to walk properly again. Their generosity has stayed with me ever since.',
      "The film from the trip premiered in San Francisco and raised $90,000, funding Operation Rainbow's next two missions abroad.",
    ],
  },
  {
    section: 'documentary', title: 'National Geographic 2021',
    text: [
      "In November 2021, I spent four days aboard the research vessel Sharkwater, filming great white sharks for an hour long episode of National Geographic's SharkFest. We worked off Point Conception, a stretch of the Santa Barbara Channel known as the Cape Horn of the Pacific for its converging currents and unpredictable seas. We counted sixteen great whites.",
      "I shot boat to boat, rigged a monitor to a painter's pole to see what the underwater camera saw in real time, and ran a bite cam that put the lens right at a shark's jaws as it closed.",
      'It was exhilarating work, on some of the roughest water on the California coast.',
    ],
  },
];

export const BIO = [
  'Kinsey',
  'Kinsey is a cinematographer and photographer based in Berlin, working throughout Europe and internationally. His career spans more than twenty years, from action sports in Arizona to commercial, editorial, and documentary work in Los Angeles.',
  'At five years old, flipping through a stack of magazines, he landed on a spread of underwater photography: vibrant color, alien light. His grandmother told him it was National Geographic. In that moment, he knew he wanted to become a photographer.',
  'He picked up a camera professionally in 2005, after his photography found an audience on MySpace and led to work for Ride BMX Magazine and commissions documenting Arizona nightlife. Real estate and architecture followed, sharpening his eye for light and composition. In 2010, after shooting ten magazine covers, he moved from Tempe to Los Angeles, and in 2011 began working as a cinematographer.',
  "In 2014, he was invited to light a full scale Spinosaurus for a National Geographic cover story, turning a Chicago parking lot into another world. He had always dreamed of seeing his work in National Geographic. He never imagined he'd end up in its pages too.",
  "Since then, he has shot for Apple, Prada, L'Oréal, Saks Fifth Avenue, Coachella, and National Geographic. Most recently, he was director of photography on a documentary series following museum conservators in Berlin. He is currently developing his first feature, a dark comedy about trauma, growth, and community.",
].join('\n\n');

// Phone only: these chapters show their last two photos the other way round (Kinsey 2026-12-03:
// Shark Week, Portraits, Room Series).
export const PHONE_SWAP_LAST = [
  { section: 'documentary', title: 'National Geographic 2021' },
  { section: 'portraits', title: 'I love being welcomed into your space.' },
  { section: 'portraits', title: 'Room Series' },
];

export function applyCopy(out, copy = COPY, bio = BIO, swaps = PHONE_SWAP_LAST) {
  const chapter = (section, title) => out.sections.find((s) => s.slug === section)?.chapters.find((c) => c.title === title);
  const missing = [];
  for (const c of copy) {
    const ch = chapter(c.section, c.title);
    if (!ch) { missing.push(c.title); continue; }
    ch.text = c.text.join('\n');
  }
  for (const s of swaps) {
    const ch = chapter(s.section, s.title);
    if (ch) ch.phoneSwapLast = true; else missing.push(s.title);
  }
  if (bio && out.pages?.bio) out.pages.bio.text = bio;
  return missing;
}

// Loops on the site that have no film attached get the matching Vimeo film from anywhere in
// Kinsey's Cargo media library (often uploaded but not placed), e.g. GXVE, Our Creative Nature.
export function linkVideos(sections, vimeoByKey) {
  let linked = 0;
  const find = (key) => vimeoByKey.get(key) || [...vimeoByKey.entries()].find(([k]) => k.length >= 8 && key.length >= 8 && (k.startsWith(key) || key.startsWith(k)))?.[1];
  for (const s of sections) {
    for (const p of [...(s.projects || []), ...s.chapters.flatMap((c) => c.projects)]) {
      if (p.video || !p.named) continue;
      const v = find(p.key);
      if (v) { p.video = { ...v }; linked++; }
    }
  }
  return linked;
}

// Small MP4 loop + poster made from GIFs that have no film (tools/make-loops.mjs writes them).
export function attachLoops(sections, exists = (f) => fs.existsSync(f)) {
  for (const s of sections) {
    for (const p of [...(s.projects || []), ...s.chapters.flatMap((c) => c.projects)]) {
      const m = p.preview;
      if (m?.kind !== 'gif' || !m.hash) continue;
      if (exists(`public/loops/${m.hash}.mp4`)) m.loop = `loops/${m.hash}.mp4`;
      if (exists(`public/loops/${m.hash}.jpg`)) m.poster = `loops/${m.hash}.jpg`;
    }
  }
}

// Film lengths from Vimeo oEmbed (public, no key). Best effort: a failed lookup just leaves no length.
export async function addDurations(sections, fetchImpl = fetch) {
  const videos = sections.flatMap((s) => [...(s.projects || []), ...s.chapters.flatMap((c) => c.projects)]).map((p) => p.video).filter((v) => v?.kind === 'vimeo' && v.id);
  const byId = new Map();
  for (const v of videos) byId.set(v.id, [...(byId.get(v.id) || []), v]);
  await Promise.all([...byId.keys()].map(async (id) => {
    try {
      const res = await fetchImpl(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(`https://vimeo.com/${id}`)}`, { signal: AbortSignal.timeout(10000) });
      if (!res.ok) return;
      const { duration } = await res.json();
      if (Number.isFinite(duration) && duration > 0) for (const v of byId.get(id)) v.duration = duration;
    } catch { /* leave it without a length */ }
  }));
  return byId.size;
}

// Group a page sequence into chapters: a text block that follows media opens a new chapter.
// A short first line becomes the chapter title.
export function toChapters(sequence = []) {
  const chapters = [];
  let cur = null;
  let pending = [];
  const flush = () => { if (cur) cur.projects = toProjects(pending); pending = []; };
  for (const item of sequence) {
    if (item.type === 'text') {
      if (!cur || pending.length) { flush(); cur = { title: null, text: '', projects: [] }; chapters.push(cur); }
      const lines = item.text.split('\n').map((l) => l.trim()).filter((l) => l.replace(/[\s‘’'"“”]/g, ''));
      if (!cur.title && lines.length > 1 && lines[0].length <= 70) cur.title = lines.shift();
      cur.text = [cur.text, lines.join('\n')].filter(Boolean).join('\n\n');
    } else {
      if (!cur) { cur = { title: null, text: '', projects: [] }; chapters.push(cur); }
      pending.push(item);
    }
  }
  flush();
  return chapters;
}

// kinsey.pro itself is the new site since 2026-11-29; the Cargo original still lives on its subdomain.
export const SOURCE = 'https://kinsey.cargo.site';

function loadPage(slug, offline) {
  if (offline) return JSON.parse(fs.readFileSync(`research/raw/${slug}.json`, 'utf8')).pages;
  return fetch(`${SOURCE}/${slug}`, { headers: { 'user-agent': 'Mozilla/5.0' } })
    .then((r) => r.text())
    .then((html) => Object.values(parseState(html).pages.byId).map(extractPage));
}

// --curate: apply MOVES, COPY and PHONE_SWAP_LAST to the current public/content.json without refetching.
function curate() {
  const out = JSON.parse(fs.readFileSync('public/content.json', 'utf8'));
  applyMoves(out.sections);
  const missing = applyCopy(out);
  if (missing.length) console.warn('chapters not found:', missing.join(' | '));
  fs.writeFileSync('public/content.json', JSON.stringify(out, null, 1));
  console.log('curated public/content.json');
}

async function main() {
  if (process.argv.includes('--curate')) return curate();
  const offline = process.argv.includes('--offline');
  const out = { source: SOURCE, builtAt: new Date().toISOString(), sections: [], pages: {} };
  const vimeoByKey = new Map();
  for (const s of SECTIONS) {
    const pages = await loadPage(s.slug, offline);
    for (const pg of pages) for (const m of [...pg.layout.map((b) => b.media), ...(pg.unusedMedia || [])]) if (m?.kind === 'vimeo') vimeoByKey.set(titleKey(m.title), m);
    const page = pages.find((p) => p.slug === s.slug);
    if (!page) { console.warn(`missing ${s.slug}`); continue; }
    out.sections.push({ ...s, text: page.text, projects: toProjects(page.layout), chapters: toChapters(page.sequence) });
  }
  console.log('films linked to loops:', linkVideos(out.sections, vimeoByKey));
  applyMoves(out.sections);
  attachLoops(out.sections);
  for (const slug of TEXT_PAGES) {
    const pages = await loadPage(slug === 'contact' ? 'bio' : slug, offline);
    const page = pages.find((p) => p.slug === slug);
    if (page) out.pages[slug] = { text: page.text, media: page.layout.map((b) => b.media).filter(Boolean) };
  }
  const missing = applyCopy(out);
  if (missing.length) console.warn('chapters not found for copy/phone order:', missing.join(' | '));
  fs.mkdirSync('public', { recursive: true });
  if (!offline) console.log('film lengths looked up for', await addDurations(out.sections), 'Vimeo ids');
  fs.writeFileSync('public/content.json', JSON.stringify(out, null, 1));
  for (const s of out.sections) console.log(`${s.slug}\t${s.projects.length} projects`);
  console.log('pages', Object.keys(out.pages).join(', '));
}

if (import.meta.url === `file://${process.argv[1]}`) main();
