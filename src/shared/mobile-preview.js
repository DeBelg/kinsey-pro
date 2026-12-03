// Phone: preview the project that is "in focus" while scrolling the index list.
// A focus line sits a little above the middle of the screen; the row on (or nearest to)
// that line is the active one. Three ways to show it:
//   viewfinder  a small glass card docked at the bottom that follows the active project
//   unfold      the active row opens in place and shows its still, then its loop
//   ambient     the active still becomes a soft, blurred light behind the list + a small lens
// Loops (10-16 MB GIFs) only load after the row stays in focus for a while, never on Save-Data/2G/3G.
import { el, stillFor, ratioOf, openPlayer, openImage, asset } from './media.js';

export const MODES = ['viewfinder', 'unfold', 'ambient'];

// Index of the rect under focusY, else the nearest one within maxGap px, else -1.
export function pickActive(rects, focusY, { maxGap = 140 } = {}) {
  let best = -1, bestD = Infinity;
  rects.forEach((r, i) => {
    const d = focusY < r.top ? r.top - focusY : focusY > r.bottom ? focusY - r.bottom : 0;
    if (d < bestD) { bestD = d; best = i; }
  });
  return bestD <= maxGap ? best : -1;
}

export function loopAllowed(conn) {
  if (!conn) return true;
  if (conn.saveData) return false;
  return !/^(slow-2g|2g|3g)$/.test(conn.effectiveType || '');
}

// mf 2026-12-03: "use format 3" = ambient is the site's phone preview; the others stay reachable via ?m=.
export const DEFAULT_MODE = 'ambient';
export function modeFrom(search) {
  const m = new URLSearchParams(search).get('m');
  return MODES.includes(m) ? m : DEFAULT_MODE;
}

const open = (p) => (p.video ? openPlayer(p) : openImage(p));
// Phones only play our small MP4 loops (≈0.5–1.3 MB); never the 15 MB GIFs or a Vimeo frame.
export const loopUrl = (p) => (p.preview?.loop ? asset(p.preview.loop) : null);

function loadImg(url) {
  return new Promise((res, rej) => { const i = new Image(); i.decoding = 'async'; i.onload = () => res(url); i.onerror = rej; i.src = url; });
}

function videoEl(cls) {
  const v = el('video', { class: cls, muted: true, loop: true, playsinline: true, preload: 'none', 'aria-hidden': 'true' });
  v.muted = true;
  return v;
}
function stopVideo(v) {
  v.classList.remove('show');
  if (v.getAttribute('src')) { v.pause(); v.removeAttribute('src'); v.load(); }
}
function playInto(v, url, onShow) {
  v.addEventListener('playing', () => { v.classList.add('show'); onShow?.(); }, { once: true });
  v.src = url;
  v.play().catch(() => {});
}

// One pending loop at a time, started only after the row has stayed in focus.
function loopScheduler() {
  let timer = 0;
  const cancel = () => clearTimeout(timer);
  return {
    cancel,
    schedule(p, onReady, delay) {
      cancel();
      const url = loopUrl(p);
      if (!url || !loopAllowed(navigator.connection)) return;
      timer = setTimeout(() => onReady(url), delay ?? (stillFor(p) ? 900 : 150));
    },
  };
}

// Two stacked images that crossfade, so a change never flashes empty.
function crossfader(container) {
  const a = el('img', { alt: '' }), b = el('img', { alt: '' });
  container.append(a, b);
  let front = a, want = null;
  return {
    show(url) {
      want = url;
      if (!url) { a.classList.remove('show'); b.classList.remove('show'); return; }
      loadImg(url).then(() => {
        if (want !== url) return;
        const back = front === a ? b : a;
        back.src = url;
        back.classList.add('show');
        front.classList.remove('show');
        front = back;
      }, () => {});
    },
  };
}

export function trackInView(getRows, onChange, { focus = 0.42 } = {}) {
  let active = null, queued = false;
  const run = () => {
    queued = false;
    const vh = innerHeight;
    const vis = [], rects = [];
    for (const r of getRows()) {
      const b = r.getBoundingClientRect();
      if (b.bottom > 0 && b.top < vh) { vis.push(r); rects.push(b); }
    }
    const i = pickActive(rects, vh * focus);
    const next = i >= 0 ? vis[i] : null;
    if (next !== active) { const prev = active; active = next; onChange(next, prev); }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  queue();
  return { refresh: queue, get active() { return active; } };
}

function markActive(row, prev) {
  prev?.classList.remove('is-active');
  row?.classList.add('is-active');
  for (const list of document.querySelectorAll('.index')) list.classList.toggle('has-active', !!row && list.contains(row));
}

// 1 · Viewfinder: a docked glass card at the bottom of the screen.
function viewfinder() {
  const media = el('div', { class: 'vf-media' });
  const fade = crossfader(media);
  const loopEl = videoEl('vf-loop');
  media.append(loopEl);
  const num = el('span', { class: 'vf-num' }), title = el('span', { class: 'vf-title' }), kind = el('span', { class: 'vf-kind' });
  const card = el('button', { class: 'vf', type: 'button' }, [
    media, el('span', { class: 'vf-text' }, [el('span', { class: 'vf-line' }, [num, kind]), title]), el('span', { class: 'vf-play' }, 'Play'),
  ]);
  document.body.append(card);
  const loops = loopScheduler();
  let cur = null;
  card.addEventListener('click', () => cur && open(cur));
  return (row, prev) => {
    markActive(row, prev);
    loops.cancel();
    stopVideo(loopEl);
    if (!row) { card.classList.remove('on'); cur = null; return; }
    const p = cur = row._preview;
    num.textContent = row.querySelector('.ix-num')?.textContent || '';
    kind.textContent = row.dataset.kind || '';
    title.textContent = p.title;
    card.querySelector('.vf-play').textContent = p.video ? 'Play' : 'View';
    card.classList.add('on');
    media.classList.toggle('empty', !stillFor(p));
    fade.show(stillFor(p));
    loops.schedule(p, (url) => { if (cur === p) playInto(loopEl, url, () => media.classList.remove('empty')); });
  };
}

// 2 · Unfold: the active row opens in place.
function unfold() {
  const loops = loopScheduler();
  const ensure = (row) => {
    const slot = row.querySelector('.ix-media');
    if (slot.dataset.ready) return slot;
    slot.dataset.ready = '1';
    const p = row._preview;
    const still = stillFor(p);
    const frame = el('div', { class: `ix-frame${still ? '' : ' empty'}`, style: `aspect-ratio:${Math.max(ratioOf(p), 0.8).toFixed(3)}` }, [
      still ? el('img', { class: 'ix-still', alt: '', src: still, decoding: 'async' }) : null,
      videoEl('ix-loop'),
      el('span', { class: 'ix-tap' }, p.video ? 'Play' : 'View'),
    ]);
    slot.firstElementChild.append(frame);
    return slot;
  };
  return (row, prev) => {
    loops.cancel();
    const prevLoop = prev?.querySelector('.ix-loop');
    if (prevLoop) stopVideo(prevLoop);
    // Rows above the new one close without animation and we scroll by the same amount,
    // so the list never jumps under the thumb (iOS Safari has no scroll anchoring).
    if (prev && row && prev.compareDocumentPosition(row) & Node.DOCUMENT_POSITION_FOLLOWING) {
      const before = prev.getBoundingClientRect().height;
      prev.classList.add('no-anim');
      markActive(row, prev);
      const after = prev.getBoundingClientRect().height;
      scrollBy(0, after - before);
      requestAnimationFrame(() => prev.classList.remove('no-anim'));
    } else {
      markActive(row, prev);
    }
    if (!row) return;
    const slot = ensure(row);
    const p = row._preview;
    loops.schedule(p, (url) => {
      if (!row.classList.contains('is-active')) return;
      playInto(slot.querySelector('.ix-loop'), url, () => slot.querySelector('.ix-frame').classList.remove('empty'));
    });
  };
}

// 3 · Ambient: the active still lights the background, a small lens sits on the row.
function ambient() {
  const layer = el('div', { class: 'amb', 'aria-hidden': 'true' });
  document.querySelector('.space')?.after(layer);
  const fade = crossfader(layer);
  return (row, prev) => {
    markActive(row, prev);
    if (!row) { fade.show(null); return; }
    const p = row._preview, s = stillFor(p);
    fade.show(s);
    const lens = row.querySelector('.ix-lens');
    if (lens && s && !lens.dataset.ready) { lens.dataset.ready = '1'; lens.append(el('img', { alt: '', src: s, decoding: 'async' })); }
  };
}

export function mobilePreview({ query = '(max-width: 820px)', mode = modeFrom(location.search) } = {}) {
  const mq = matchMedia(query);
  if (!mq.matches) return null;
  document.body.classList.add(`m-${mode}`);
  const show = { viewfinder, unfold, ambient }[mode]();
  return trackInView(() => document.querySelectorAll('.index li[data-preview]'), show, { focus: mode === 'unfold' ? 0.3 : 0.42 });
}

// Small segmented control to flip between the three phone variations.
export function modeSwitch(current = modeFrom(location.search)) {
  return el('div', { class: 'm-switch', role: 'group', 'aria-label': 'Phone preview style' }, MODES.map((m, i) => el('a', {
    href: `?m=${m}${location.hash || '#work'}`, class: m === current ? 'on' : null, 'aria-current': m === current ? 'true' : null, title: m,
  }, String(i + 1))));
}
