// Sample 1 · Aura: warm matte black, butter-yellow cursor aura, quiet dust.
// Editorial masonry; stories kept next to their images.
import '../../src/shared/base.css';
import './style.css';
import { space } from '../../src/shared/space.js';
import { loadContent, card, el, openPlayer } from '../../src/shared/media.js';
import { nav, about, cv, contact, section, chapters, reel, bySlug, scrollToHash } from '../../src/shared/site.js';

space(document.querySelector('.space'), {
  stars: 240,
  starColors: ['#ece6d6', '#f2e2a0', '#e9d9c4'],
  glow: [242, 226, 160],
  glowAlpha: 0.15,
  glowRadius: 0.45,
  nebula: [{ color: [242, 226, 160], alpha: 0.035, x: 0.8, y: 0.15, r: 0.5 }],
});

const masonry = (projects) => el('div', { class: 'masonry' }, projects.map((p) => card(p)));

const content = await loadContent();
const r = reel(content);
const selected = bySlug(content, 'main-scroll').projects.filter((p) => p !== r);

document.getElementById('app').append(
  nav(),
  el('main', { id: 'top' }, [
    el('section', { class: 'hero' }, [
      el('p', { class: 'hero-kicker' }, 'Cinematographer · Photographer · Lighting Director'),
      el('h1', {}, ['Light, ', el('em', {}, 'held'), ' still.']),
      el('p', { class: 'hero-sub' }, 'Kinsey works out of Berlin, across Europe and anywhere the job is. Twenty years behind the camera for Apple, Prada, Saint Laurent, Vogue and National Geographic.'),
      r ? el('button', { class: 'pill', onclick: () => openPlayer(r) }, 'Watch the reel') : null,
    ]),
    section('work', 'Selected work', masonry(selected)),
    ...['documentary', 'portraits', 'commercial', 'beauty'].map((slug) => {
      const sec = bySlug(content, slug);
      return section(slug, sec.label, chapters(sec, masonry), slug === 'portraits' ? 'tight' : '');
    }),
    about(content.pages.bio?.text || ''),
    cv(),
  ]),
  contact(),
);
scrollToHash();
