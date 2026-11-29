// Soft space background: slow drifting dust, optional pastel nebula clouds,
// optional faint constellation lines near the cursor, and a matte pastel glow
// that follows the cursor with easing. Kept low-contrast on purpose: no neon.

export function space(canvas, opts = {}) {
  const o = {
    stars: 220,
    starColors: ['#ece6d6'],
    glow: [242, 226, 160],    // pastel butter yellow
    glowAlpha: 0.16,
    glowRadius: 0.42,         // fraction of the smaller viewport side
    nebula: [],               // [{ color:[r,g,b], alpha, x, y, r }]
    constellation: false,
    drift: 0.012,
    parallax: 14,
    ...opts,
  };
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, dpr = 1, stars = [], t = 0, raf = 0;
  const mouse = { x: innerWidth * 0.62, y: innerHeight * 0.38, tx: innerWidth * 0.62, ty: innerHeight * 0.38, active: false };

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(o.stars * Math.min(1.4, (w * h) / (1440 * 900)));
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      z: Math.random() ** 2.2,                 // depth: most stars small and far
      tw: Math.random() * Math.PI * 2,
      c: o.starColors[(Math.random() * o.starColors.length) | 0],
    }));
  }

  function frame() {
    t += 1;
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;
    ctx.clearRect(0, 0, w, h);
    const px = (mouse.x / w - 0.5) * o.parallax, py = (mouse.y / h - 0.5) * o.parallax;

    for (const n of o.nebula) {
      const nx = n.x * w + Math.sin(t * 0.0009 + n.x * 9) * w * 0.04 - px * 2;
      const ny = n.y * h + Math.cos(t * 0.0007 + n.y * 7) * h * 0.04 - py * 2;
      const r = n.r * Math.max(w, h);
      const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, r);
      g.addColorStop(0, `rgba(${n.color},${n.alpha})`);
      g.addColorStop(1, `rgba(${n.color},0)`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }

    const near = [];
    for (const s of stars) {
      if (!reduce) { s.y -= o.drift * (0.3 + s.z * 2); if (s.y < -2) { s.y = h + 2; s.x = Math.random() * w; } }
      const x = s.x - px * s.z, y = s.y - py * s.z;
      const d = Math.hypot(x - mouse.x, y - mouse.y);
      const lit = Math.max(0, 1 - d / (Math.min(w, h) * 0.35));
      const a = (0.18 + s.z * 0.5) * (0.75 + 0.25 * Math.sin(t * 0.02 + s.tw)) + lit * 0.35;
      ctx.globalAlpha = Math.min(1, a);
      ctx.fillStyle = s.c;
      ctx.beginPath(); ctx.arc(x, y, 0.35 + s.z * 1.25 + lit * 0.5, 0, 7); ctx.fill();
      if (o.constellation && d < 170 && s.z > 0.15) near.push([x, y, d]);
    }
    if (o.constellation && near.length > 1) {
      ctx.lineWidth = 0.6;
      near.sort((a, b) => a[2] - b[2]);
      const pts = near.slice(0, 7);
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const dd = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
        if (dd > 140) continue;
        ctx.globalAlpha = 0.16 * (1 - dd / 140) * (1 - pts[i][2] / 170);
        ctx.strokeStyle = o.starColors[0];
        ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    // The aura: two stacked soft gradients so it reads as matte light, not a hard spot.
    const R = Math.min(w, h) * o.glowRadius * (mouse.active ? 1 : 0.85);
    for (const [k, a] of [[1, o.glowAlpha], [0.38, o.glowAlpha * 0.9]]) {
      const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, R * k);
      g.addColorStop(0, `rgba(${o.glow},${a})`);
      g.addColorStop(0.55, `rgba(${o.glow},${a * 0.35})`);
      g.addColorStop(1, `rgba(${o.glow},0)`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
    document.documentElement.style.setProperty('--mx', `${mouse.x}px`);
    document.documentElement.style.setProperty('--my', `${mouse.y}px`);
    raf = requestAnimationFrame(frame);
  }

  addEventListener('resize', resize);
  addEventListener('pointermove', (e) => { mouse.tx = e.clientX; mouse.ty = e.clientY; mouse.active = true; }, { passive: true });
  document.addEventListener('pointerleave', () => { mouse.active = false; });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); });
  resize();
  raf = requestAnimationFrame(frame);
}
