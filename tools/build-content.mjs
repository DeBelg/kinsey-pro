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
  return projects;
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
  for (const s of SECTIONS) {
    const pages = await loadPage(s.slug, offline);
    const page = pages.find((p) => p.slug === s.slug);
    if (!page) { console.warn(`missing ${s.slug}`); continue; }
    out.sections.push({ ...s, text: page.text, projects: toProjects(page.layout), chapters: toChapters(page.sequence) });
  }
  for (const slug of TEXT_PAGES) {
    const pages = await loadPage(slug === 'contact' ? 'bio' : slug, offline);
    const page = pages.find((p) => p.slug === slug);
    if (page) out.pages[slug] = { text: page.text, media: page.layout.map((b) => b.media).filter(Boolean) };
  }
  fs.mkdirSync('public', { recursive: true });
  fs.writeFileSync('public/content.json', JSON.stringify(out, null, 1));
  for (const s of out.sections) console.log(`${s.slug}\t${s.projects.length} projects`);
  console.log('pages', Object.keys(out.pages).join(', '));
}

if (import.meta.url === `file://${process.argv[1]}`) main();
