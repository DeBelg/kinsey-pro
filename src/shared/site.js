// Page chrome: nav, about (bio), CV, contact.
import { el, openImage } from './media.js';
import { CV } from './cv.js';

export const NAV = [
  ['work', 'Work'], ['documentary', 'Documentary'], ['portraits', 'Portraits'],
  ['commercial', 'Commercial'], ['beauty', 'Beauty'], ['about', 'About'], ['cv', 'CV'], ['contact', 'Contact'],
];

export function nav({ samples = false } = {}) {
  return el('header', { class: 'site-nav' }, [
    el('a', { class: 'brand', href: '#top' }, 'Kinsey'),
    el('nav', {}, NAV.map(([id, label]) => el('a', { href: `#${id}` }, label))),
    samples ? el('a', { class: 'switch', href: import.meta.env.BASE_URL }, 'samples') : null,
  ]);
}

// Every story and the bio open the same way: the first sentence is the lede (bigger), the rest of that
// paragraph follows as normal text. A short first line without a full stop ("Los Angeles, 2025–2026")
// is a dateline, shown small above the lede.
const ABBR = /\b(Dr|St|Mr|Mrs|Ms|Jr|Sr|vs|No)\.$/;
export function splitLede(text = '') {
  const paras = text.split(/\n+/).map((t) => t.trim()).filter(Boolean);
  const meta = paras.length > 1 && paras[0].length <= 40 && !/[.!?]["”’)]?$/.test(paras[0]) ? paras.shift() : null;
  const first = paras.shift() || '';
  let cut = -1;
  for (const m of first.matchAll(/[.!?]["”’)]?(?=\s+["“‘(]?[A-Z0-9])/g)) {
    const end = m.index + m[0].length;
    if (!ABBR.test(first.slice(0, end))) { cut = end; break; }
  }
  const lede = cut < 0 ? first : first.slice(0, cut);
  const rest = cut < 0 ? '' : first.slice(cut).trim();
  return { meta, lede, rest: [rest, ...paras].filter(Boolean) };
}

function storyText({ meta, lede, rest }) {
  return [meta ? el('p', { class: 'dateline' }, meta) : null, lede ? el('p', { class: 'lede' }, lede) : null, ...rest.map((t) => el('p', {}, t))];
}

// Bio text, split into paragraphs; the first line is just the name.
export function about(bioText) {
  const text = bioText.split(/\n\s*\n/).map((s) => s.trim()).filter((s) => s && s.toLowerCase() !== 'kinsey').join('\n');
  const portrait = el('img', { src: CV.portrait, alt: 'Kinsey on set holding a slate', loading: 'lazy', tabindex: 0, role: 'button' });
  const enlarge = () => openImage({ named: false, preview: { kind: 'image', src: CV.portrait.replace(/\/w\/\d+\//, '/w/2000/') } });
  portrait.addEventListener('click', enlarge);
  portrait.addEventListener('keydown', (e) => e.key === 'Enter' && enlarge());
  return el('section', { id: 'about', class: 'about' }, [
    el('div', { class: 'about-photo' }, [portrait]),
    el('div', { class: 'about-text' }, [el('h2', { class: 'section-title' }, 'About'), ...storyText(splitLede(text))]),
  ]);
}

export function cv() {
  return el('section', { id: 'cv', class: 'cv' }, [
    el('h2', { class: 'section-title' }, 'CV'),
    el('p', { class: 'cv-roles' }, CV.roles.join(' · ')),
    el('p', { class: 'cv-summary' }, CV.summary),
    el('div', { class: 'cv-cols' }, [
      el('div', {}, [
        el('h3', {}, 'Selected clients'),
        el('ul', { class: 'cv-list' }, CV.clients.map(([c, role, yr, note]) => el('li', {}, [
          el('span', { class: 'cv-year' }, yr), el('strong', {}, c), el('span', { class: 'cv-role' }, role), note ? el('em', {}, note) : null,
        ]))),
      ]),
      el('div', {}, [
        el('h3', {}, 'Experience'),
        el('ul', { class: 'cv-list' }, CV.experience.map(([yr, role]) => el('li', {}, [el('span', { class: 'cv-year' }, yr), el('span', {}, role)]))),
        el('h3', {}, 'Skills'),
        el('p', { class: 'cv-skills' }, CV.skills.map((s) => el('span', {}, s))),
      ]),
    ]),
  ]);
}

export function contact() {
  return el('footer', { id: 'contact', class: 'contact' }, [
    el('p', { class: 'contact-kicker' }, 'Cinematographer · Photographer'),
    el('a', { class: 'contact-mail', href: `mailto:${CV.email}` }, CV.email),
    el('p', { class: 'contact-meta' }, [CV.location, ' · ', el('a', { href: CV.instagram, target: '_blank', rel: 'noopener' }, 'Instagram')]),
    el('p', { class: 'contact-note' }, 'Design sample · media served from kinsey.pro'),
  ]);
}

export function section(id, title, children, cls = '') {
  return el('section', { id, class: `work-section ${cls}` }, [el('h2', { class: 'section-title' }, title), ...[].concat(children)]);
}

// Render a section's chapters (story title + text + media) with a sample-specific media layout.
// Intro = title (left column) + text split into real paragraphs (right column).
export function chapters(sec, renderProjects) {
  return sec.chapters.map((ch) => el('div', { class: `chapter${ch.phoneSwapLast ? ' swap-last-phone' : ''}` }, [
    ch.title || ch.text
      ? el('div', { class: 'chapter-intro' }, [
          el('h3', {}, ch.title || ''),
          ch.text ? el('div', { class: 'chapter-text' }, storyText(splitLede(ch.text))) : null,
        ])
      : null,
    renderProjects(ch.projects),
  ]));
}

export function reel(content) {
  return bySlug(content, 'main-scroll').projects.find((p) => /reel/i.test(p.title) && p.video);
}

// Content renders after an async fetch, so jump to #section ourselves.
export function scrollToHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
}

export function bySlug(content, slug) {
  return content.sections.find((s) => s.slug === slug) || { projects: [] };
}
