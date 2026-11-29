// Render Kinsey's media straight from his existing hosts (freight.cargo.site, Vimeo, YouTube).
// Heavy GIFs (10-15 MB each) are never loaded up front: cards show a light still and
// swap in the GIF when hovered or when the card sits in view.

export async function loadContent() {
  const res = await fetch(`${import.meta.env.BASE_URL}content.json`);
  return res.json();
}

// Width-only size keeps the film's own aspect ratio ("_1280x720" crops vertical films to 16:9).
export const vimeoThumb = (u, w = 960) => (u ? u.replace(/-d_\d+(x\d+)?/, `-d_${w}`).replace(/\?region=\w+/, '') : null);

// 75 -> "1:15", 2664 -> "44:24", 3725 -> "1:02:05"; nothing for missing/zero.
export function clock(s) {
  if (!Number.isFinite(s) || s <= 0) return '';
  const t = Math.round(s), h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), sec = String(t % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}

export function stillFor(p) {
  if (p.preview?.kind === 'image') return p.preview.srcSmall;
  if (p.video?.kind === 'vimeo') return vimeoThumb(p.video.thumb);
  // hqdefault is 4:3 with black bars; maxresdefault is the clean 16:9 frame.
  if (p.video?.kind === 'youtube') return p.video.id ? `https://i.ytimg.com/vi/${p.video.id}/maxresdefault.jpg` : p.video.thumb;
  if (p.video?.kind === 'video') return p.video.poster;
  return null;
}

export function ratioOf(p) {
  const m = p.preview || p.video || {};
  return m.width && m.height && m.width > 300 ? m.width / m.height : 16 / 9;
}

export function playerUrl(v) {
  if (v.kind === 'vimeo') return `${v.embed}?autoplay=1&dnt=1&title=0&byline=0&portrait=0&color=f2e2a0`;
  if (v.kind === 'youtube') return `${v.embed}?autoplay=1&rel=0&modestbranding=1`;
  return v.src;
}

function el(tag, attrs = {}, children = []) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'style') n.style.cssText = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (const c of [].concat(children)) if (c != null) n.append(c);
  return n;
}
export { el };

// A project card: still image, GIF on hover/in view, click opens the player or the full image.
export function card(p, { showTitle = true, eager = false } = {}) {
  const still = stillFor(p);
  const gif = p.preview?.kind === 'gif' ? p.preview.src : null;
  const img = still ? el('img', { alt: p.named ? p.title : 'Photograph by Kinsey', loading: eager ? 'eager' : 'lazy', decoding: 'async', src: still }) : null;
  const frame = el('div', { class: 'card-frame', style: `aspect-ratio:${ratioOf(p).toFixed(4)}` }, [img]);
  if (!still && gif) frame.classList.add('needs-gif');

  const node = el('figure', { class: `card${p.video ? ' has-video' : ''}${p.named ? ' named' : ' still'}`, tabindex: 0, 'data-key': p.key }, [
    frame,
    showTitle && p.named ? el('figcaption', {}, [el('span', { class: 'card-title' }, p.title), p.video ? el('span', { class: 'card-play' }, 'Play') : null]) : null,
  ]);

  if (gif) {
    const loadGif = () => {
      if (frame.dataset.gif) return;
      frame.dataset.gif = '1';
      const g = new Image();
      g.decoding = 'async';
      g.alt = p.named ? p.title : '';
      g.onload = () => { g.className = 'card-gif'; frame.append(g); requestAnimationFrame(() => g.classList.add('on')); };
      g.src = gif;
    };
    node.addEventListener('pointerenter', loadGif);
    node.addEventListener('focus', loadGif);
    if (!still) inView(node, loadGif);
  }

  const open = () => (p.video ? openPlayer(p) : openImage(p));
  node.addEventListener('click', open);
  node.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open()));
  return node;
}

const io = typeof window !== 'undefined' && 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { io.unobserve(e.target); e.target._inView?.(); }
}, { rootMargin: '200px' }) : null;
function inView(node, fn) { if (!io) return fn(); node._inView = fn; io.observe(node); }

// Lightbox
let box;
function lightbox() {
  if (box) return box;
  box = el('div', { class: 'lightbox', role: 'dialog', 'aria-modal': 'true', hidden: true, onclick: (e) => e.target === box && closeBox() }, [
    el('button', { class: 'lightbox-close', 'aria-label': 'Close', onclick: () => closeBox() }, 'Close'),
    el('div', { class: 'lightbox-stage' }),
    el('p', { class: 'lightbox-caption' }),
  ]);
  document.body.append(box);
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeBox());
  return box;
}
function show(content, caption, link) {
  const b = lightbox();
  b.querySelector('.lightbox-stage').replaceChildren(content);
  b.querySelector('.lightbox-caption').replaceChildren(caption || '', link ? el('a', { href: link.href, target: '_blank', rel: 'noopener' }, link.label) : '');
  b.hidden = false;
  document.documentElement.classList.add('locked');
  requestAnimationFrame(() => b.classList.add('open'));
}
export function closeBox() {
  if (!box || box.hidden) return;
  box.classList.remove('open');
  box.hidden = true;
  box.querySelector('.lightbox-stage').replaceChildren();
  document.documentElement.classList.remove('locked');
}
export function openPlayer(p) {
  const v = p.video;
  const ratio = v.width && v.height ? v.width / v.height : 16 / 9;
  const media = v.kind === 'video'
    ? el('video', { src: v.src, poster: v.poster, controls: true, autoplay: true, playsinline: true })
    : el('iframe', { src: playerUrl(v), allow: 'autoplay; fullscreen; picture-in-picture', allowfullscreen: true, title: p.title, referrerpolicy: 'strict-origin-when-cross-origin' });
  // Fallback link in case the embed is blocked (privacy settings, ad blockers, bot checks).
  const link = v.kind === 'vimeo' ? { href: `https://vimeo.com/${v.id}`, label: 'Watch on Vimeo ↗' }
    : v.kind === 'youtube' ? { href: `https://www.youtube.com/watch?v=${v.id}`, label: 'Watch on YouTube ↗' } : null;
  show(el('div', { class: 'player', style: `aspect-ratio:${ratio};--r:${ratio}` }, [media]), p.title, link);
}
export function openImage(p) {
  const m = p.preview;
  if (!m) return;
  show(el('img', { src: m.src, alt: p.named ? p.title : 'Photograph by Kinsey', class: 'lightbox-img' }), p.named ? p.title : '');
}
