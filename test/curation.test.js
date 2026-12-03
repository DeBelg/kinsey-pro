import { describe, it, expect } from 'vitest';
import { linkVideos, applyMoves, attachLoops, hidden, MOVES } from '../tools/build-content.mjs';
import { loopFor, ratioOf, srcsetFor, stillFor, vimeoBackground } from '../src/shared/media.js';
import { parseVimeoMessage, vimeoPlaying } from '../src/shared/hover-preview.js';
import { loopUrl } from '../src/shared/mobile-preview.js';

const gifProject = (key, extra = {}) => ({ key, title: key, named: true, video: null, preview: { kind: 'gif', hash: `H-${key}`, src: `https://freight.cargo.site/t/original/i/H/${key}.gif`, width: 739, height: 415 }, stills: [], ...extra });
const photo = (key) => ({ key, title: key, named: false, video: null, preview: { kind: 'image', src: `https://freight.cargo.site/w/2000/q/85/i/X/${key}.jpg`, srcSmall: 'small', width: 3000, height: 2000 }, stills: [] });

describe('curation rules', () => {
  it('hides Reflection, the reel crops and the Towa Vogue cover, nothing else', () => {
    for (const k of ['reflection', 'kinseyreel high6 ezgif com crop', 'towa bird vogue cover story', 'vogue towa img 0342']) expect(hidden({ key: k })).toBe(true);
    for (const k of ['coterie', 'amyl and the sniffers vogue portugal cover story', 'reflections of light']) expect(hidden({ key: k })).toBe(false);
  });

  it('links loops to the matching Vimeo film from the media library', () => {
    const sections = [{ projects: [], chapters: [{ projects: [gifProject('gxve campaign feat gwen stefani'), gifProject('tatcha'), photo('x1')] }] }];
    const vimeo = new Map([['gxve campaign feat gwen stefani', { kind: 'vimeo', id: '736311465', title: 'GXVE' }]]);
    expect(linkVideos(sections, vimeo)).toBe(1);
    const [gxve, tatcha, still] = sections[0].chapters[0].projects;
    expect(gxve.video.id).toBe('736311465');
    expect(tatcha.video).toBeNull();
    expect(still.video).toBeNull(); // unnamed stills never get a film
  });

  it('moves the trumpet player to the top of the Room Series and the feet into the middle of Rainbow', () => {
    const sections = [
      { slug: 'portraits', chapters: [{ projects: [photo('a'), photo('b')] }, { projects: [photo('c'), photo('625a7475v1')] }] },
      { slug: 'documentary', chapters: [{ projects: [] }, { projects: ['6', 'r0040539', '8', '10', 's', '7', 'r1', '12', 'r2', '3'].map(photo) }] },
    ];
    applyMoves(sections, MOVES);
    expect(sections[0].chapters[0].projects.map((p) => p.key)).toEqual(['a', 'b']);
    expect(sections[0].chapters[1].projects.map((p) => p.key)).toEqual(['625a7475v1', 'c']);
    applyMoves(sections, MOVES); // running it again (--curate) changes nothing
    expect(sections[0].chapters[1].projects.map((p) => p.key)).toEqual(['625a7475v1', 'c']);
    const rainbow = sections[1].chapters[1].projects.map((p) => p.key);
    expect(rainbow.at(-1)).toBe('r2');
    expect(rainbow.indexOf('3')).toBe(4);
    expect(rainbow).toHaveLength(10);
  });

  it('attaches generated loops and posters only when the files exist', () => {
    const p = gifProject('coterie');
    attachLoops([{ projects: [], chapters: [{ projects: [p] }] }], (f) => f.endsWith('H-coterie.mp4') || f.endsWith('H-coterie.jpg'));
    expect(p.preview.loop).toBe('loops/H-coterie.mp4');
    expect(p.preview.poster).toBe('loops/H-coterie.jpg');
    const q = gifProject('none');
    attachLoops([{ projects: [], chapters: [{ projects: [q] }] }], () => false);
    expect(q.preview.loop).toBeUndefined();
  });
});

describe('preview sources', () => {
  const film = { video: { kind: 'vimeo', id: '1', thumb: 'https://i.vimeocdn.com/video/1-a-d_200x150', width: 1920, height: 1080 }, preview: { kind: 'gif', src: 'x.gif', width: 554, height: 554 } };
  it('plays the real film for Vimeo projects, the small MP4 for loops, never a GIF when an MP4 exists', () => {
    expect(loopFor(film)).toEqual({ kind: 'vimeo', id: '1' });
    expect(loopFor({ preview: { kind: 'gif', src: 'x.gif', loop: 'loops/h.mp4' } })).toEqual({ kind: 'video', src: '/loops/h.mp4' });
    expect(loopFor({ preview: { kind: 'gif', src: 'x.gif' } })).toEqual({ kind: 'image', src: 'x.gif' });
    expect(loopFor({ preview: { kind: 'image', src: 'y.jpg' } })).toBeNull();
    expect(vimeoBackground('1')).toMatch(/background=1.*muted=1/);
  });
  it('uses the film shape, not a square GIF, and posters for loops', () => {
    expect(ratioOf(film)).toBeCloseTo(16 / 9);
    expect(stillFor({ preview: { kind: 'gif', src: 'x.gif', poster: 'loops/h.jpg' } })).toBe('/loops/h.jpg');
  });
  it('builds responsive photo sizes capped at the original width', () => {
    expect(srcsetFor({ kind: 'image', src: 'https://f/w/2000/q/85/i/X/a.jpg', width: 3000 })).toBe(
      'https://f/w/640/q/85/i/X/a.jpg 640w, https://f/w/1000/q/85/i/X/a.jpg 1000w, https://f/w/1600/q/85/i/X/a.jpg 1600w, https://f/w/2400/q/85/i/X/a.jpg 2400w');
    expect(srcsetFor({ kind: 'image', src: 'https://f/w/2000/q/85/i/X/a.jpg', width: 1091 })).toBe('https://f/w/640/q/85/i/X/a.jpg 640w, https://f/w/1000/q/85/i/X/a.jpg 1000w');
    expect(srcsetFor({ kind: 'gif', src: 'x.gif' })).toBeNull();
  });
  it('phones only get MP4 loops', () => {
    expect(loopUrl({ preview: { kind: 'gif', src: 'x.gif', loop: 'loops/h.mp4' } })).toBe('/loops/h.mp4');
    expect(loopUrl({ preview: { kind: 'gif', src: 'x.gif' } })).toBeNull();
  });
});

describe('Vimeo player messages', () => {
  it('parses strings and objects, ignores junk', () => {
    expect(parseVimeoMessage('{"event":"ready"}')).toEqual({ event: 'ready' });
    expect(parseVimeoMessage({ event: 'play' })).toEqual({ event: 'play' });
    for (const junk of ['nope', '{"x":1}', null, 42]) expect(parseVimeoMessage(junk)).toBeNull();
  });
  it('only counts real playback', () => {
    expect(vimeoPlaying({ event: 'play' })).toBe(true);
    expect(vimeoPlaying({ event: 'timeupdate', data: { seconds: 0.5 } })).toBe(true);
    expect(vimeoPlaying({ event: 'timeupdate', data: { seconds: 0 } })).toBe(false);
    expect(vimeoPlaying({ event: 'ready' })).toBe(false);
    expect(vimeoPlaying(null)).toBe(false);
  });
});
