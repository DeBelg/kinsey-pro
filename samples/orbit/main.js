// Sample 3 · Orbit: graphite black, mint / sky dust that joins into faint
// constellations around the cursor, yellow aura. Films are an index list with a
// floating preview that follows the cursor; photos sit in a calm grid.
import '../../src/shared/base.css';
import './style.css';
import { space } from '../../src/shared/space.js';
import { loadContent, card, el, openPlayer, openImage, stillFor, ratioOf } from '../../src/shared/media.js';
import { createHoverPreview } from '../../src/shared/hover-preview.js';
import { mobilePreview, modeSwitch } from '../../src/shared/mobile-preview.js';
import { nav, about, cv, contact, section, chapters, reel, bySlug, scrollToHash } from '../../src/shared/site.js';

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

// Floating preview that trails the cursor over the index list (see src/shared/hover-preview.js).
const preview = createHoverPreview({
  still: stillFor,
  loop: (p) => (p.preview?.kind === 'gif' ? p.preview.src : null),
  ratio: ratioOf,
  label: kindOf,
});

let n = 0;
function index(projects) {
  const named = projects.filter((p) => p.named);
  const stills = projects.filter((p) => !p.named);
  return el('div', {}, [
    named.length ? el('ol', { class: 'index' }, named.map((p) => {
      const num = String(++n).padStart(2, '0');
      const row = el('li', { tabindex: 0 }, [
        el('span', { class: 'ix-num' }, num),
        el('span', { class: 'ix-title' }, p.title),
        el('span', { class: 'ix-kind' }, kindOf(p)),
        el('span', { class: 'ix-go' }, p.video ? 'Play ↗' : 'View'),
        el('span', { class: 'ix-lens', 'aria-hidden': 'true' }),   // phone: ambient
        el('div', { class: 'ix-media', 'aria-hidden': 'true' }, [el('div', { class: 'ix-media-inner' })]),   // phone: unfold
      ]);
      preview.attach(row, p);
      row.addEventListener('click', () => (p.video ? openPlayer(p) : openImage(p)));
      row.addEventListener('keydown', (e) => e.key === 'Enter' && row.click());
      return row;
    })) : null,
    stills.length ? el('div', { class: 'grid' }, stills.map((p) => card(p, { showTitle: false }))) : null,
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
