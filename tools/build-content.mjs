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

// Order changes (mf 2026-11-29). key = titleKey of the item; `to` = { section, chapter (index), index }.
//  - Portraits lead with the trumpet player (from the Room Series).
//  - Operation Rainbow should not end on the man's feet ("3"); move it into the middle.
export const MOVES = [
  { section: 'portraits', key: '625a7475v1', to: { section: 'portraits', chapter: 0, index: 0 } },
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

function loadPage(slug, offline) {
  if (offline) return JSON.parse(fs.readFileSync(`research/raw/${slug}.json`, 'utf8')).pages;
  return fetch(`https://kinsey.pro/${slug}`, { headers: { 'user-agent': 'Mozilla/5.0' } })
    .then((r) => r.text())
    .then((html) => Object.values(parseState(html).pages.byId).map(extractPage));
}

async function main() {
  const offline = process.argv.includes('--offline');
  const out = { source: 'https://kinsey.pro', builtAt: new Date().toISOString(), sections: [], pages: {} };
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
  fs.mkdirSync('public', { recursive: true });
  if (!offline) console.log('film lengths looked up for', await addDurations(out.sections), 'Vimeo ids');
  fs.writeFileSync('public/content.json', JSON.stringify(out, null, 1));
  for (const s of out.sections) console.log(`${s.slug}\t${s.projects.length} projects`);
  console.log('pages', Object.keys(out.pages).join(', '));
}

if (import.meta.url === `file://${process.argv[1]}`) main();
