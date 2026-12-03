import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { applyCopy, COPY, BIO, PHONE_SWAP_LAST } from '../tools/build-content.mjs';
import { splitLede } from '../src/shared/site.js';

describe('lightbox', () => {
  // Bug 2026-12-03: `.lightbox { display: grid }` beat the [hidden] attribute, so after the first close an
  // invisible full-screen layer stayed on top and every later play button / photo click hit it.
  it('is really gone when hidden', () => {
    const css = fs.readFileSync('src/shared/base.css', 'utf8');
    expect(css).toMatch(/\.lightbox\[hidden\]\s*\{\s*display:\s*none/);
  });
});

describe('splitLede', () => {
  it('makes the first sentence the lede and keeps the rest of the paragraph', () => {
    expect(splitLede('Americans romanticize Christmas in New York. Miniaturist Rachael Ferris built it.\nNext.')).toEqual({
      meta: null, lede: 'Americans romanticize Christmas in New York.', rest: ['Miniaturist Rachael Ferris built it.', 'Next.'],
    });
  });
  it('treats a short line without a full stop as a dateline', () => {
    const r = splitLede('Los Angeles, 2025–2026\nI want to go home. Although I don\'t quite know where to call home.');
    expect(r.meta).toBe('Los Angeles, 2025–2026');
    expect(r.lede).toBe('I want to go home.');
    expect(r.rest).toEqual(["Although I don't quite know where to call home."]);
  });
  it('does not cut at abbreviations or numbers', () => {
    expect(splitLede('Dr. Gus saw $59,000.00 waived. Then more.').lede).toBe('Dr. Gus saw $59,000.00 waived.');
  });
  it('keeps a one-sentence text whole', () => {
    expect(splitLede('A moment for us to co-create, right here, right now.')).toEqual({ meta: null, lede: 'A moment for us to co-create, right here, right now.', rest: [] });
    expect(splitLede('')).toEqual({ meta: null, lede: '', rest: [] });
  });
});

describe('applyCopy', () => {
  const fresh = () => ({
    sections: [
      { slug: 'documentary', chapters: [{ title: 'Artist Profiles', text: 'keep' }, { title: 'Operation Rainbow 2018', text: 'old' }, { title: 'Dior x Saks Carousel of Dreams 2023', text: 'old' }, { title: 'National Geographic 2021', text: 'old' }] },
      { slug: 'portraits', chapters: [{ title: 'I love being welcomed into your space.', text: 'x' }, { title: 'Room Series', text: 'y' }] },
    ],
    pages: { bio: { text: 'old bio' } },
  });

  it("puts Kinsey's text in place, one paragraph per line, and marks the phone order chapters", () => {
    const out = fresh();
    expect(applyCopy(out)).toEqual([]);
    const doc = out.sections[0].chapters;
    expect(doc[0].text).toBe('keep');
    expect(doc[1].text.split('\n')).toHaveLength(6);
    expect(doc[1].text).toContain('In five days, the team saw 500 patients and performed 70 surgeries.');
    expect(doc[2].text.startsWith('Americans romanticize Christmas in New York.')).toBe(true);
    expect(doc[3].text).toContain("National Geographic's SharkFest");
    expect(out.pages.bio.text).toBe(BIO);
    expect(out.pages.bio.text.split('\n\n')).toHaveLength(6);
    expect(doc.filter((c) => c.phoneSwapLast).map((c) => c.title)).toEqual(['National Geographic 2021']);
    expect(out.sections[1].chapters.every((c) => c.phoneSwapLast)).toBe(true);
  });

  it('reports chapters it cannot find instead of failing silently', () => {
    const out = fresh();
    out.sections[0].chapters[3].title = 'Renamed';
    expect(applyCopy(out, COPY, BIO, PHONE_SWAP_LAST)).toEqual(['National Geographic 2021', 'National Geographic 2021']);
  });

  it('matches the live content.json', () => {
    const live = JSON.parse(fs.readFileSync('public/content.json', 'utf8'));
    expect(applyCopy(live)).toEqual([]);
    const room = live.sections.find((s) => s.slug === 'portraits').chapters[1];
    expect(room.projects[0].key).toBe('625a7475v1');
  });
});
