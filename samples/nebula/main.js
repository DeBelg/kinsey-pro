// Sample 2 · Nebula: matte black with drifting lavender / peach / sage clouds and a
// soft yellow aura. Work runs in horizontal film strips, one per chapter.
import '../../src/shared/base.css';
import './style.css';
import { space } from '../../src/shared/space.js';
import { loadContent, card, el, openPlayer } from '../../src/shared/media.js';
import { nav, about, cv, contact, section, chapters, reel, bySlug, scrollToHash } from '../../src/shared/site.js';

space(document.querySelector('.space'), {
  stars: 170,
  starColors: ['#ebe6f2', '#f6dccb', '#f2e2a0'],
  glow: [244, 228, 168],
  glowAlpha: 0.13,
  glowRadius: 0.38,
  drift: 0.008,
  nebula: [
    { color: [196, 186, 230], alpha: 0.10, x: 0.15, y: 0.2, r: 0.55 },  // lavender
    { color: [240, 200, 180], alpha: 0.08, x: 0.85, y: 0.65, r: 0.5 },  // peach
    { color: [190, 214, 196], alpha: 0.06, x: 0.5, y: 1.0, r: 0.6 },    // sage
  ],
});

function strip(projects) {
  const track = el('div', { class: 'strip-track' }, projects.map((p) => card(p)));
  const wrap = el('div', { class: 'strip' }, [track]);
  // Vertical wheel scrolls the strip sideways while hovering it.
  wrap.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const max = track.scrollWidth - track.clientWidth;
    if ((e.deltaY > 0 && track.scrollLeft < max - 1) || (e.deltaY < 0 && track.scrollLeft > 0)) {
      e.preventDefault();
      track.scrollLeft += e.deltaY;
    }
  }, { passive: false });
  return wrap;
}

const content = await loadContent();
const r = reel(content);
const selected = bySlug(content, 'main-scroll').projects.filter((p) => p !== r);

document.getElementById('app').append(
  nav(),
  el('main', { id: 'top' }, [
    el('section', { class: 'hero' }, [
      el('h1', {}, [el('span', {}, 'Kinsey')]),
      el('p', { class: 'hero-sub' }, [el('em', {}, 'cinematographer & photographer'), el('br'), 'Berlin · Los Angeles · worldwide']),
      r ? el('button', { class: 'orb', onclick: () => openPlayer(r), 'aria-label': 'Play the reel' }, [el('span', {}, 'reel')]) : null,
    ]),
    section('work', 'Selected', strip(selected)),
    ...['documentary', 'portraits', 'commercial', 'beauty'].map((slug) => {
      const sec = bySlug(content, slug);
      return section(slug, sec.label, chapters(sec, strip), slug === 'portraits' ? 'photo' : '');
    }),
    about(content.pages.bio?.text || ''),
    cv(),
  ]),
  contact(),
);
scrollToHash();
