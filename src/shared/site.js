// Page chrome: nav, about (bio), CV, contact.
import { el } from './media.js';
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

// Bio text from kinsey.pro/bio, split into paragraphs; the first line is just the name.
export function about(bioText) {
  const paras = bioText.split(/\n\s*\n/).map((s) => s.trim()).filter((s) => s && s.toLowerCase() !== 'kinsey');
  return el('section', { id: 'about', class: 'about' }, [
    el('div', { class: 'about-photo' }, [el('img', { src: CV.portrait, alt: 'Kinsey on set holding a slate', loading: 'lazy' })]),
    el('div', { class: 'about-text' }, [
      el('h2', { class: 'section-title' }, 'About'),
      el('p', { class: 'lede' }, paras[0] || ''),
      ...paras.slice(1).map((p) => el('p', {}, p)),
    ]),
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
  return sec.chapters.map((ch) => el('div', { class: 'chapter' }, [
    ch.title || ch.text
      ? el('div', { class: 'chapter-intro' }, [
          el('h3', {}, ch.title || ''),
          ch.text ? el('div', { class: 'chapter-text' }, ch.text.split(/\n+/).map((t) => t.trim()).filter(Boolean).map((t) => el('p', {}, t))) : null,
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
