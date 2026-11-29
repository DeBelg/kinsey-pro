import { describe, it, expect } from 'vitest';
import { previewSize, placePreview } from '../src/shared/hover-preview.js';
import { stillFor, vimeoThumb, clock } from '../src/shared/media.js';

describe('clock', () => {
  it('formats film lengths for the play button', () => {
    expect(clock(75)).toBe('1:15');
    expect(clock(30)).toBe('0:30');
    expect(clock(2664)).toBe('44:24');
    expect(clock(3725)).toBe('1:02:05');
    expect(clock(59.6)).toBe('1:00');
    for (const bad of [0, -3, undefined, NaN]) expect(clock(bad)).toBe('');
  });
});

const VW = 1440, VH = 900;

describe('previewSize', () => {
  it('uses a fixed width for landscape and a fixed height for portrait', () => {
    expect(previewSize(16 / 9)).toEqual({ w: 380, h: 214 });
    expect(previewSize(9 / 16)).toEqual({ w: 236, h: 420 });
  });
  it('scales down to fit the max box', () => {
    const s = previewSize(9 / 16, { maxW: 600, maxH: 300 });
    expect(s.h).toBe(300);
    expect(s.w).toBe(169);
  });
  it('falls back to 16:9 for a missing or broken ratio', () => {
    expect(previewSize(NaN)).toEqual(previewSize(16 / 9));
    expect(previewSize(0)).toEqual(previewSize(16 / 9));
  });
});

describe('placePreview', () => {
  const box = { w: 380, h: 214, vw: VW, vh: VH };
  it('sits right of the cursor, vertically centred', () => {
    expect(placePreview({ ...box, x: 400, y: 450 })).toEqual({ left: 428, top: 343, side: 'right' });
  });
  it('flips to the left near the right edge', () => {
    const p = placePreview({ ...box, x: 1300, y: 450 });
    expect(p.side).toBe('left');
    expect(p.left).toBe(1300 - 28 - 380);
  });
  it('never leaves the viewport at the bottom or top', () => {
    expect(placePreview({ ...box, x: 400, y: 895 }).top).toBe(VH - 16 - 214);
    expect(placePreview({ ...box, x: 400, y: 5 }).top).toBe(16);
  });
  it('clamps on a narrow viewport where neither side fits', () => {
    // right side overflows, left side would start at -158: clamp to the margin
    expect(placePreview({ w: 380, h: 214, vw: 500, vh: 600, x: 250, y: 300 }).left).toBe(16);
  });
});

describe('stillFor', () => {
  it('asks Vimeo for a width-only thumbnail so vertical films keep their ratio', () => {
    const u = 'https://i.vimeocdn.com/video/2169220901-abc-d_200x150?region=us';
    expect(vimeoThumb(u)).toBe('https://i.vimeocdn.com/video/2169220901-abc-d_960');
    expect(stillFor({ video: { kind: 'vimeo', thumb: u } })).toBe('https://i.vimeocdn.com/video/2169220901-abc-d_960');
  });
  it('uses the clean 16:9 YouTube frame instead of the letterboxed one', () => {
    expect(stillFor({ video: { kind: 'youtube', id: 'Ua4Abrc6orM', thumb: 'https://i.ytimg.com/vi/Ua4Abrc6orM/hqdefault.jpg' } }))
      .toBe('https://i.ytimg.com/vi/Ua4Abrc6orM/maxresdefault.jpg');
  });
  it('prefers a resized still image and never returns the heavy GIF', () => {
    expect(stillFor({ preview: { kind: 'image', srcSmall: 's.jpg', src: 'l.jpg' } })).toBe('s.jpg');
    expect(stillFor({ preview: { kind: 'gif', src: 'x.gif' } })).toBeNull();
  });
});
