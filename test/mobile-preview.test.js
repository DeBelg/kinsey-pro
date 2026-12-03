import { describe, it, expect } from 'vitest';
import { pickActive, loopAllowed, modeFrom } from '../src/shared/mobile-preview.js';

const rows = [{ top: 100, bottom: 160 }, { top: 160, bottom: 220 }, { top: 220, bottom: 280 }];

describe('pickActive', () => {
  it('picks the row under the focus line', () => {
    expect(pickActive(rows, 190)).toBe(1);
  });
  it('picks the nearest row when the line falls in a gap', () => {
    expect(pickActive([{ top: 0, bottom: 50 }, { top: 120, bottom: 170 }], 100)).toBe(1);
  });
  it('returns -1 when nothing is close to the line', () => {
    expect(pickActive(rows, 700)).toBe(-1);
    expect(pickActive([], 300)).toBe(-1);
  });
  it('honours a custom max gap', () => {
    expect(pickActive(rows, 330, { maxGap: 40 })).toBe(-1);
    expect(pickActive(rows, 330, { maxGap: 60 })).toBe(2);
  });
});

describe('loopAllowed', () => {
  it('allows loops on unknown or fast connections', () => {
    expect(loopAllowed(undefined)).toBe(true);
    expect(loopAllowed({ effectiveType: '4g' })).toBe(true);
  });
  it('blocks loops on Save-Data and slow connections', () => {
    expect(loopAllowed({ saveData: true, effectiveType: '4g' })).toBe(false);
    for (const t of ['slow-2g', '2g', '3g']) expect(loopAllowed({ effectiveType: t })).toBe(false);
  });
});

describe('modeFrom', () => {
  it('reads ?m= and falls back to ambient (format 3)', () => {
    expect(modeFrom('?m=unfold')).toBe('unfold');
    expect(modeFrom('?m=viewfinder&x=1')).toBe('viewfinder');
    expect(modeFrom('?m=nope')).toBe('ambient');
    expect(modeFrom('')).toBe('ambient');
  });
});
