import { describe, it, expect } from 'vitest';
import { parseState, resolveMedia, htmlToText, extractPage } from '../tools/extract-cargo.mjs';
import { titleKey, prettyTitle, toProjects, toChapters, addDurations } from '../tools/build-content.mjs';

describe('curation', () => {
  const towa = { hash: 'T1', media: resolveMedia({ hash: 'T1', display_name: 'TOWA BIRD Vogue Cover Story', is_url: true, url_type: 'vimeo', url: 'https://vimeo.com/1201797058', url_id: '1201797058' }) };
  const towaStill = { hash: 'T2', media: resolveMedia({ hash: 'T2', name: 'Vogue_Towa_IMG_0342.jpg', display_name: 'Vogue_Towa_IMG_0342.jpg', is_image: true, file_type: 'jpg' }) };
  const amyl = { hash: 'A1', media: resolveMedia({ hash: 'A1', display_name: 'AMYL AND THE SNIFFERS Vogue Portugal Cover Story', is_url: true, url_type: 'vimeo', url: 'https://vimeo.com/1199818151', url_id: '1199818151' }) };
  it('leaves out the Towa Bird Vogue cover (film and still) but keeps other Vogue work', () => {
    const titles = toProjects([towa, towaStill, amyl]).map((p) => p.title);
    expect(titles).toEqual(['AMYL AND THE SNIFFERS Vogue Portugal Cover Story']);
  });
  it('adds film lengths from Vimeo oEmbed and survives failures', async () => {
    const sections = [{ projects: toProjects([amyl]), chapters: [{ projects: toProjects([amyl]) }] }];
    const calls = [];
    const fake = async (url) => { calls.push(url); return { ok: true, json: async () => ({ duration: 59 }) }; };
    expect(await addDurations(sections, fake)).toBe(1);
    expect(calls).toHaveLength(1); // one lookup per film id
    expect(sections[0].projects[0].video.duration).toBe(59);
    expect(sections[0].chapters[0].projects[0].video.duration).toBe(59);
    const fresh = { ...amyl, media: { ...amyl.media, duration: undefined } };
    const broken = [{ projects: toProjects([fresh]), chapters: [] }];
    await addDurations(broken, async () => { throw new Error('offline'); });
    expect(broken[0].projects[0].video.duration).toBeUndefined();
  });
});

const vimeo = { hash: 'S1', display_name: 'LAUFEY Hilton Honors TV Commercial', is_url: true, url_type: 'vimeo', url: 'https://vimeo.com/1043362389?fl=tl', url_id: '1043362389', url_thumb: 'https://i.vimeocdn.com/x.jpg', width: 1920, height: 1080 };
const gif = { hash: 'N2', name: 'LAUFEY-Hilton-Honors-TV-Commercial-high-7.gif', display_name: 'LAUFEY-Hilton-Honors-TV-Commercial-high-7.gif', is_image: true, file_type: 'gif', width: 739, height: 415 };
const jpg = { hash: 'K3', name: 'Kinsey-Cv.jpg', display_name: 'Kinsey-Cv.jpg', is_image: true, file_type: 'jpg', width: 2550, height: 3300 };
const mp4 = { hash: 'Z4', name: 'reel v1.MP4', display_name: 'reel v1.MP4', is_video: true, has_audio_track: false, duration: 15, width: 1080, height: 1920, poster: { hash: 'W5', name: '9.jpg' } };
const yt = { hash: 'B6', display_name: 'Counting Jaws | National Geographic', is_url: true, url_type: 'youtube', url: 'https://www.youtube.com/embed/Ua4Abrc6orM?si=abc', width: 200, height: 113 };

const page = {
  id: 'T1', purl: 'main-scroll', title: 'Main scroll',
  content: '<br /><media-item hash="S1" scale="45%" muted="true"></media-item><media-item class="linked" hash="N2" href="example-project"></media-item><br />Hello &amp; <a href="bio" rel="history">BIO</a>',
  media: [vimeo, gif, jpg],
};

describe('parseState', () => {
  it('reads window.__PRELOADED_STATE__ out of the page HTML', () => {
    const html = `<html><script>window.__PRELOADED_STATE__= {"pages":{"byId":{"T1":{"purl":"x"}}}};</script></html>`;
    expect(parseState(html).pages.byId.T1.purl).toBe('x');
  });
  it('stops at a following window assignment in the same script', () => {
    const html = `<script>window.__PRELOADED_STATE__={"a":1};window.CargoEditor={}</script>`;
    expect(parseState(html)).toEqual({ a: 1 });
  });
  it('throws when the state is missing', () => {
    expect(() => parseState('<html></html>')).toThrow(/PRELOADED_STATE/);
  });
});

describe('resolveMedia', () => {
  it('turns Vimeo links into player embeds', () => {
    expect(resolveMedia(vimeo)).toMatchObject({ kind: 'vimeo', id: '1043362389', embed: 'https://player.vimeo.com/video/1043362389' });
  });
  it('serves GIFs untouched so they keep animating', () => {
    expect(resolveMedia(gif).src).toBe('https://freight.cargo.site/t/original/i/N2/LAUFEY-Hilton-Honors-TV-Commercial-high-7.gif');
  });
  it('builds resized freight URLs for images', () => {
    const r = resolveMedia(jpg);
    expect(r.src).toBe('https://freight.cargo.site/w/2000/q/85/i/K3/Kinsey-Cv.jpg');
    expect(r.srcSmall).toContain('/w/800/');
  });
  it('builds mp4 + poster URLs and URL-encodes file names', () => {
    const r = resolveMedia(mp4);
    expect(r.src).toBe('https://freight.cargo.site/m/Z4/reel%20v1.MP4');
    expect(r.poster).toBe('https://freight.cargo.site/w/2000/q/85/i/W5/9.jpg');
    expect(r.audio).toBe(false);
  });
  it('extracts the YouTube id and uses the no-cookie embed', () => {
    expect(resolveMedia(yt)).toMatchObject({ kind: 'youtube', id: 'Ua4Abrc6orM', embed: 'https://www.youtube-nocookie.com/embed/Ua4Abrc6orM' });
  });
  it('returns null for an unknown hash', () => {
    expect(resolveMedia(undefined)).toBeNull();
  });
});

describe('htmlToText / extractPage', () => {
  it('strips media tags, keeps link targets and decodes entities', () => {
    expect(htmlToText(page.content)).toBe('Hello & [BIO](bio)');
  });
  it('decodes numeric entities', () => {
    expect(htmlToText('I don&#x27;t &#8212; &amp;lt;')).toBe("I don't — &lt;");
  });
  it('keeps media order, attributes and reports unused media', () => {
    const p = extractPage(page);
    expect(p.layout.map((b) => b.hash)).toEqual(['S1', 'N2']);
    expect(p.layout[1].attrs).toMatchObject({ class: 'linked', href: 'example-project' });
    expect(p.unusedMedia.map((m) => m.title)).toEqual(['Kinsey-Cv.jpg']);
    expect(p.links).toEqual(['example-project', 'bio']);
  });
});

describe('sequence / chapters', () => {
  const doc = {
    id: 'D1', purl: 'documentary', title: 'Documentary',
    content: 'Artist Profiles<br />Short films.<br /><media-item hash="S1"></media-item><media-item hash="N2"></media-item> ‘ <br />Operation Rainbow 2018<br />Thirty volunteers.<br /><media-item hash="K3"></media-item>',
    media: [vimeo, gif, jpg],
  };
  it('keeps text and media in order and drops stray quote marks', () => {
    const seq = extractPage(doc).sequence;
    expect(seq.map((s) => s.type)).toEqual(['text', 'media', 'media', 'text', 'media']);
  });
  it('splits chapters at text that follows media, with short first lines as titles', () => {
    const ch = toChapters(extractPage(doc).sequence);
    expect(ch.map((c) => c.title)).toEqual(['Artist Profiles', 'Operation Rainbow 2018']);
    expect(ch[0].text).toBe('Short films.');
    expect(ch[0].projects).toHaveLength(1);
    expect(ch[1].projects[0].preview.kind).toBe('image');
  });
});

describe('projects', () => {
  it('matches a GIF filename to its Vimeo title', () => {
    expect(titleKey(gif.display_name)).toBe(titleKey(vimeo.display_name));
  });
  it('pretty-prints file names and fixes the Campagin typo', () => {
    expect(prettyTitle('About---Face-feat.-Halsey-Campaign-high.gif')).toBe('About & Face feat. Halsey Campaign');
    expect(prettyTitle('Urban Decay “Starstruck” Campagin')).toBe('Urban Decay “Starstruck” Campaign');
  });
  it('merges video + preview into one named project and keeps stills unnamed', () => {
    const p = extractPage(page);
    const still = { hash: 'X', media: resolveMedia({ hash: 'X', name: '625A6529er.jpg', display_name: '625A6529er.jpg', is_image: true, file_type: 'jpg' }) };
    const projects = toProjects([...p.layout, still]);
    expect(projects).toHaveLength(2);
    expect(projects[0]).toMatchObject({ title: 'LAUFEY Hilton Honors TV Commercial', named: true });
    expect(projects[0].video.kind).toBe('vimeo');
    expect(projects[0].preview.kind).toBe('gif');
    expect(projects[1].named).toBe(false);
  });
  it('treats YouTube items as playable video', () => {
    const projects = toProjects([{ hash: 'B6', media: resolveMedia(yt) }]);
    expect(projects[0].video.kind).toBe('youtube');
    expect(projects[0].named).toBe(true);
  });
});
