#!/usr/bin/env node
// For loops that have no Vimeo film: turn the 10–16 MB GIF into a small MP4 (+ a poster frame)
// in public/loops/<hash>.{mp4,jpg}, so previews appear at once instead of after a 15 MB download.
// Needs ffmpeg/ffprobe. Usage: node tools/make-loops.mjs   (then content.json is updated in place)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { attachLoops } from './build-content.mjs';

const CONTENT = 'public/content.json';
const OUT = 'public/loops';

export function targets(content) {
  const seen = new Map();
  for (const s of content.sections) {
    for (const p of [...(s.projects || []), ...s.chapters.flatMap((c) => c.projects)]) {
      if (p.preview?.kind === 'gif' && !p.video && p.preview.hash) seen.set(p.preview.hash, p.preview);
    }
  }
  return [...seen.values()];
}

async function main() {
  const content = JSON.parse(fs.readFileSync(CONTENT, 'utf8'));
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'kinsey-gifs-')); // untrusted downloads live apart
  fs.mkdirSync(OUT, { recursive: true });
  for (const m of targets(content)) {
    const mp4 = path.join(OUT, `${m.hash}.mp4`);
    const jpg = path.join(OUT, `${m.hash}.jpg`);
    if (fs.existsSync(mp4) && fs.existsSync(jpg)) { console.log('have', m.title); continue; }
    const gif = path.join(work, `${m.hash}.gif`);
    const res = await fetch(m.src, { headers: { 'user-agent': 'Mozilla/5.0 (Macintosh) Chrome/131' } });
    if (!res.ok) { console.warn('skip', m.title, res.status); continue; }
    fs.writeFileSync(gif, Buffer.from(await res.arrayBuffer()));
    const frames = Number(execFileSync('ffprobe', ['-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', gif]).toString().trim()) || 1;
    const pick = Math.floor(frames * 0.4); // skip fade-ins at the start
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', gif, '-vf', `select=eq(n\\,${pick})`, '-frames:v', '1', '-q:v', '3', jpg]);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', gif, '-an', '-movflags', '+faststart', '-pix_fmt', 'yuv420p',
      '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', '-c:v', 'libx264', '-preset', 'slow', '-crf', '22', mp4]);
    const kb = (f) => Math.round(fs.statSync(f).size / 1024);
    console.log(`${m.title}: gif ${kb(gif)} KB → mp4 ${kb(mp4)} KB + poster ${kb(jpg)} KB`);
  }
  fs.rmSync(work, { recursive: true, force: true });
  attachLoops(content.sections);
  fs.writeFileSync(CONTENT, JSON.stringify(content, null, 1));
}

if (import.meta.url === `file://${process.argv[1]}`) main();
