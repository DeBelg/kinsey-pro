// Sample 3 · Orbit: graphite black, mint / sky dust that joins into faint
// constellations around the cursor, yellow aura. Films are an index list with a
// floating preview that follows the cursor; photos sit in a calm grid.
import '../shared/base.css';
import './style.css';
import { space } from '../shared/space.js';
import { loadContent, card, el, openPlayer, openImage, stillFor, ratioOf, clock, loopFor, vimeoBackground } from '../shared/media.js';
import { createHoverPreview } from '../shared/hover-preview.js';
import { mobilePreview, modeSwitch } from '../shared/mobile-preview.js';
import { nav, about, cv, contact, section, chapters, reel, bySlug, scrollToHash } from '../shared/site.js';

space(document.querySelector('.space'), {
  stars: 260,
  starColors: ['#d6ebe3', '#cfdff2', '#f2e2a0'],
  glow: [242, 228, 170],
  glowAlpha: 0.12,
  glowRadius: 0.34,
  constellation: true,
  drift: 0.006,
  nebula: [{ color: [190, 220, 236], alpha: 0.04, x: 0.2, y: 0.8, r: 0.55 }],
});

const kindOf = (p) => (p.video ? (p.video.kind === 'youtube' ? 'Episode' : 'Film') : 'Loop');
const labelOf = (p) => [kindOf(p), clock(p.video?.duration)].filter(Boolean).join(' · ');

// Floating preview that trails the cursor over the index list (see src/shared/hover-preview.js).
const preview = createHoverPreview({
  still: stillFor,
  loop: loopFor,            // the real film (Vimeo) or a small MP4 loop, never a 15 MB GIF
  vimeoUrl: vimeoBackground,
  ratio: ratioOf,
  label: labelOf,
  clearOf: (row) => row.querySelector('.ix-play'), // never cover the play button
});

const PLAY = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.8v8.4L10.2 6z" fill="currentColor"/></svg>';

// Always-visible play button right after the title: icon + length (films) or "View" (loops).
function playChip(p) {
  const chip = el('span', { class: `ix-play${p.video ? '' : ' is-view'}` }, [p.video ? clock(p.video.duration) || 'Play' : 'View']);
  if (p.video) chip.insertAdjacentHTML('afterbegin', PLAY);
  return chip;
}

// Photos keep their real shape: each tile grows in proportion to its aspect ratio (justified rows),
// so nothing gets punched in (credits, a shark's bite, a 16:9 triptych stay whole).
function gridCard(p) {
  const c = card(p, { showTitle: false, sizes: '(max-width: 820px) 100vw, 50vw' });
  c.style.setProperty('--r', ratioOf(p).toFixed(4));
  return c;
}

let n = 0;
function index(projects) {
  const named = projects.filter((p) => p.named);
  const stills = projects.filter((p) => !p.named);
  return el('div', {}, [
    named.length ? el('ol', { class: 'index' }, named.map((p) => {
      const num = String(++n).padStart(2, '0');
      const row = el('li', { tabindex: 0, role: 'button', 'aria-label': `${p.video ? 'Play' : 'View'}: ${p.title}${p.video?.duration ? `, ${clock(p.video.duration)}` : ''}`, 'data-kind': labelOf(p) }, [
        el('span', { class: 'ix-num' }, num),
        el('span', { class: 'ix-title' }, [el('span', { class: 'ix-name' }, p.title), playChip(p)]),
        el('span', { class: 'ix-lens', 'aria-hidden': 'true' }),   // phone: ambient
        el('div', { class: 'ix-media', 'aria-hidden': 'true' }, [el('div', { class: 'ix-media-inner' })]),   // phone: unfold
      ]);
      preview.attach(row, p);
      row.addEventListener('click', () => (p.video ? openPlayer(p) : openImage(p)));
      row.addEventListener('keydown', (e) => e.key === 'Enter' && row.click());
      return row;
    })) : null,
    stills.length ? el('div', { class: 'grid' }, stills.map(gridCard)) : null,
  ]);
}

const content = await loadContent();
const r = reel(content);
const selected = bySlug(content, 'main-scroll').projects.filter((p) => p !== r);

const header = nav();
header.append(modeSwitch());
document.getElementById('app').append(
  header,
  el('main', { id: 'top' }, [
    el('section', { class: 'hero' }, [
      el('div', { class: 'hero-grid' }, [
        el('h1', {}, ['Kinsey', el('small', {}, 'Cinematographer, Photographer, Lighting Director')]),
        el('dl', { class: 'hero-facts' }, [
          el('dt', {}, 'Based'), el('dd', {}, 'Berlin'),
          el('dt', {}, 'Working'), el('dd', {}, 'Europe & worldwide'),
          el('dt', {}, 'Since'), el('dd', {}, '2005'),
          el('dt', {}, 'Clients'), el('dd', {}, 'Apple, Prada, Saint Laurent, Vogue, National Geographic'),
        ]),
      ]),
      r ? el('button', { class: 'reel-btn', onclick: () => openPlayer(r) }, [el('i'), 'Play reel · 1:15']) : null,
    ]),
    section('work', 'Selected', index(selected)),
    ...['documentary', 'portraits', 'commercial', 'beauty'].map((slug) => {
      const sec = bySlug(content, slug);
      return section(slug, sec.label, chapters(sec, index));
    }),
    about(content.pages.bio?.text || ''),
    cv(),
  ]),
  contact(),
);
scrollToHash();
// Phone (≤ 820px): preview the project in focus while scrolling. ?m=viewfinder | unfold | ambient
mobilePreview();
