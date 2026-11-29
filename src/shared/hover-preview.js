// Floating preview that follows the cursor over a list of projects.
// - Never shows the previous project's image: each hover gets a token, late loads are dropped.
// - Shows the light still at once, crossfades the heavy GIF loop in only after a short dwell,
//   and cancels GIF downloads the cursor has already moved away from.
// - Keeps inside the viewport (flips to the left of the cursor near the right edge).
// - Follows scrolling, hides on click, ignores touch.
import { el } from './media.js';

// Box size for a given aspect ratio, scaled down to fit maxW x maxH.
export function previewSize(ratio, { landscapeW = 380, portraitH = 420, maxW = Infinity, maxH = Infinity } = {}) {
  const r = ratio > 0 && Number.isFinite(ratio) ? ratio : 16 / 9;
  let w, h;
  if (r >= 1) { w = landscapeW; h = w / r; } else { h = portraitH; w = h * r; }
  const s = Math.min(1, maxW / w, maxH / h);
  return { w: Math.round(w * s), h: Math.round(h * s) };
}

// Top-left corner for the preview: right of the cursor, flipped left when it would
// overflow, vertically centred on the cursor, always clamped inside the viewport.
export function placePreview({ x, y, w, h, vw, vh, gap = 28, margin = 16 }) {
  let left = x + gap;
  let side = 'right';
  if (left + w > vw - margin) { left = x - gap - w; side = 'left'; }
  left = Math.max(margin, Math.min(left, vw - margin - w));
  const top = Math.max(margin, Math.min(y - h / 2, vh - margin - h));
  return { left: Math.round(left), top: Math.round(top), side };
}

// clearOf(row) may return an element (e.g. the row's play button) the preview must not cover:
// the preview then starts to the right of it.
export function createHoverPreview({ still, loop, ratio, label, dwell = 180, clearOf = null }) {
  const stillEl = el('img', { class: 'float-still', alt: '' });
  const loopEl = el('img', { class: 'float-loop', alt: '' });
  const labelEl = el('span', { class: 'float-label' });
  const root = el('div', { class: 'float', 'aria-hidden': 'true' }, [el('div', { class: 'float-media' }, [stillEl, loopEl]), labelEl]);
  document.body.append(root);

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loaded = new Set();          // urls known to be in the browser cache
  const inflight = new Map();        // url -> { img, promise }
  const cursor = { x: -999, y: -999 };
  const pos = { x: 0, y: 0 };
  let token = 0, current = null, row = null, visible = false, raf = 0, loopTimer = 0, leaveTimer = 0;
  let size = { w: 0, h: 0 };

  function load(url) {
    if (loaded.has(url)) return Promise.resolve(url);
    if (inflight.has(url)) return inflight.get(url).promise;
    const img = new Image();
    img.decoding = 'async';
    const promise = new Promise((res, rej) => {
      img.onload = () => { inflight.delete(url); loaded.add(url); res(url); };
      img.onerror = () => { inflight.delete(url); rej(new Error('load failed')); };
    });
    img.src = url;
    inflight.set(url, { img, promise });
    return promise;
  }
  // Stop downloading heavy loops for projects the cursor already left.
  function cancelLoops(keep) {
    for (const [url, { img }] of inflight) if (url !== keep && url.endsWith('.gif')) { img.src = ''; inflight.delete(url); }
  }

  function setLayer(elm, url, t, cls) {
    elm.src = url;
    (elm.decode ? elm.decode() : Promise.resolve()).catch(() => {}).then(() => { if (t === token) root.classList.add(cls); });
  }

  function show(p, from) {
    clearTimeout(leaveTimer);
    if (current === p && visible) return;
    const t = ++token;
    current = p;
    row = from;
    clearTimeout(loopTimer);
    root.classList.remove('ready', 'has-loop', 'loading', 'failed');   // instant: old pixels never show
    size = previewSize(ratio(p), { maxW: innerWidth * 0.42, maxH: innerHeight * 0.62 });
    root.style.width = `${size.w}px`;
    root.style.height = `${size.h}px`;
    labelEl.textContent = label(p);

    const s = still(p), l = loop(p);
    cancelLoops(l);
    if (s) load(s).then(() => { if (t === token) setLayer(stillEl, s, t, 'ready'); }, () => {});
    if (l) {
      loopTimer = setTimeout(() => {
        if (t !== token) return;
        root.classList.add('loading');
        load(l).then(() => { if (t === token) { root.classList.remove('loading'); setLayer(loopEl, l, t, 'has-loop'); root.classList.add('ready'); } },
          () => { if (t === token) { root.classList.remove('loading'); root.classList.add('failed'); if (!s) labelEl.textContent = `${label(p)} · preview unavailable`; } });
      }, s ? dwell : 0);
    }
    if (!visible) { pos.x = cursor.x; pos.y = cursor.y; }   // appear at the cursor, no fly-in
    visible = true;
    root.classList.add('on');
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function hide() {
    token++;
    clearTimeout(loopTimer);
    visible = false;
    current = null;
    row = null;
    root.classList.remove('on', 'loading');
    cancelLoops(null);
  }

  function tick() {
    const k = reduce ? 1 : 0.22;
    pos.x += (cursor.x - pos.x) * k;
    pos.y += (cursor.y - pos.y) * k;
    const keep = row && clearOf ? clearOf(row)?.getBoundingClientRect() : null;
    const x = keep ? Math.max(pos.x, keep.right) : pos.x;
    const p = placePreview({ x, y: pos.y, w: size.w, h: size.h, vw: innerWidth, vh: innerHeight });
    root.style.transform = `translate3d(${p.left}px, ${p.top}px, 0)`;
    root.dataset.side = p.side;
    raf = visible || Math.abs(cursor.x - pos.x) > 0.5 ? requestAnimationFrame(tick) : 0;
  }

  // After a scroll the list moves under a still cursor: re-check what is under it.
  let scrollQueued = false;
  function recheck() {
    scrollQueued = false;
    if (cursor.x < 0) return;
    const hit = document.elementFromPoint(cursor.x, cursor.y)?.closest('[data-preview]');
    if (hit?._preview) show(hit._preview, hit);
    else if (visible) hide();
  }

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    cursor.x = e.clientX; cursor.y = e.clientY;
  }, { passive: true });
  addEventListener('scroll', () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(recheck); } }, { passive: true });
  addEventListener('blur', hide);
  document.addEventListener('mouseout', (e) => { if (!e.relatedTarget) { cursor.x = cursor.y = -999; hide(); } });

  return {
    root,
    attach(rowEl, p) {
      rowEl.dataset.preview = '';
      rowEl._preview = p;
      rowEl.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') { cursor.x = e.clientX; cursor.y = e.clientY; show(p, rowEl); } });
      // Small delay so moving straight onto the next row swaps instead of blinking.
      rowEl.addEventListener('pointerleave', () => { clearTimeout(leaveTimer); leaveTimer = setTimeout(() => { if (row === rowEl) hide(); }, 70); });
      rowEl.addEventListener('click', hide);
      rowEl.addEventListener('focus', () => {
        if (!rowEl.matches(':focus-visible')) return;
        const r = rowEl.getBoundingClientRect();
        cursor.x = Math.min(r.left + r.width * 0.55, innerWidth - 40); cursor.y = r.top + r.height / 2;
        show(p, rowEl);
      });
      rowEl.addEventListener('blur', () => { if (row === rowEl) hide(); });
    },
    hide,
  };
}
