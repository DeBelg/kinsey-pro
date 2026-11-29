#!/usr/bin/env node
// Extract a Cargo 3 page into clean JSON: text, layout order, and resolved media URLs.
// Usage: node tools/extract-cargo.mjs <slug|url> [outDir]
// Cargo ships every rendered page in window.__PRELOADED_STATE__ (pages.byId[*].content + .media).
// <media-item hash="…"> tags in content are resolved against page.media by hash.
import fs from 'node:fs';
import path from 'node:path';

const FREIGHT = 'https://freight.cargo.site';
export const imageUrl = (m, w = 2000, q = 85) => `${FREIGHT}/w/${w}/q/${q}/i/${m.hash}/${encodeURIComponent(m.name)}`;
export const gifUrl = (m) => `${FREIGHT}/t/original/i/${m.hash}/${encodeURIComponent(m.name)}`;
export const videoUrl = (m) => `${FREIGHT}/m/${m.hash}/${encodeURIComponent(m.name)}`;
export const vimeoEmbed = (m) => `https://player.vimeo.com/video/${m.url_id}`;

export function parseState(html) {
  const marker = 'window.__PRELOADED_STATE__=';
  const i = html.indexOf(marker);
  if (i < 0) throw new Error('no __PRELOADED_STATE__ in page');
  let s = html.slice(i + marker.length);
  s = s.slice(0, s.indexOf('</script>')).trim().replace(/;\s*$/, '');
  try { return JSON.parse(s); } catch { return JSON.parse(s.slice(0, s.indexOf(';window.'))); }
}

const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([a-z-]+)="([^"]*)"/g)].map((a) => [a[1], a[2]]));

export function resolveMedia(m) {
  if (!m) return null;
  const base = { hash: m.hash, title: m.display_name, width: m.width, height: m.height };
  if (m.is_url && m.url_type === 'vimeo') return { kind: 'vimeo', id: m.url_id, page: m.url, embed: vimeoEmbed(m), thumb: m.url_thumb, ...base };
  if (m.is_url && m.url_type === 'youtube') {
    const id = (m.url.match(/(?:embed\/|v=|youtu\.be\/)([\w-]{6,})/) || [])[1] || m.url_id;
    return { kind: 'youtube', id, page: m.url, embed: `https://www.youtube-nocookie.com/embed/${id}`, thumb: m.url_thumb || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, ...base };
  }
  if (m.is_url) return { kind: m.url_type || 'url', page: m.url, thumb: m.url_thumb, ...base };
  if (m.is_video) return { kind: 'video', src: videoUrl(m), poster: m.poster ? imageUrl(m.poster) : null, duration: m.duration, audio: !!m.has_audio_track, ...base };
  if (m.is_image && m.file_type === 'gif') return { kind: 'gif', src: gifUrl(m), srcSmall: imageUrl(m, 800), ...base };
  if (m.is_image) return { kind: 'image', src: imageUrl(m), srcSmall: imageUrl(m, 800), ...base };
  return { kind: 'other', mime: m.mime_type, ...base };
}

export function htmlToText(html) {
  return html
    .replace(/<media-item[^>]*><\/media-item>/g, '')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gs, (_, h, t) => {
      const label = t.replace(/<[^>]+>/g, '').trim();
      return label ? `[${label}](${h})` : `(${h})`;
    })
    .replace(/<[^>]+>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function extractPage(p) {
  const byHash = Object.fromEntries((p.media || []).map((m) => [m.hash, m]));
  const blocks = [...(p.content || '').matchAll(/<media-item([^>]*)><\/media-item>/g)].map((t) => {
    const a = attrs(t[1]);
    return { hash: a.hash, attrs: a, media: resolveMedia(byHash[a.hash]) };
  });
  // Text and media in page order, so captions/stories stay next to their images.
  let mi = 0;
  const sequence = (p.content || '').split(/(<media-item[^>]*><\/media-item>)/).flatMap((chunk) => {
    if (chunk.startsWith('<media-item')) return [{ type: 'media', ...blocks[mi++] }];
    const text = htmlToText(chunk);
    return text.replace(/[\s‘’'"]/g, '').length >= 3 ? [{ type: 'text', text }] : [];
  });
  return {
    id: p.id, slug: p.purl, title: p.title, pin: p.pin, overlay: p.overlay,
    sequence,
    text: htmlToText(p.content || ''),
    links: [...(p.content || '').matchAll(/href="([^"]+)"/g)].map((x) => x[1]),
    layout: blocks,
    unusedMedia: (p.media || []).filter((m) => !blocks.some((b) => b.hash === m.hash)).map(resolveMedia),
    localCss: p.local_css,
    rawContent: p.content,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = process.argv[2];
  const out = process.argv[3] || 'research/raw';
  if (!arg) { console.error('usage: extract-cargo.mjs <slug|url> [outDir]'); process.exit(1); }
  const url = arg.startsWith('http') ? arg : `https://kinsey.pro/${arg}`;
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
  const html = await res.text();
  const state = parseState(html);
  const pages = Object.values(state.pages.byId).map(extractPage);
  fs.mkdirSync(out, { recursive: true });
  const slug = arg.startsWith('http') ? new URL(arg).pathname.replace(/\W+/g, '') || 'home' : arg;
  fs.writeFileSync(path.join(out, `${slug}.html`), html);
  fs.writeFileSync(path.join(out, `${slug}.json`), JSON.stringify({ url, status: res.status, pages }, null, 1));
  for (const p of pages) console.log(`${p.slug}\t${p.layout.length} media blocks\t${p.text.length} chars text`);
}
