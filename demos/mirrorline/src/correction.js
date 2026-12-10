import { gsap, ScrollTrigger, reduced, finePointer, whileVisible } from './env.js';
import { macroSource, MACRO_LIGHT } from './placeholders.js';

// Cover-fit src into a w×h context; returns the mapping so overlays can line up with the image.
function drawCover(ctx, src, w, h) {
  const sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height;
  const k = Math.max(w / sw, h / sh);
  const dw = sw * k, dh = sh * k, dx = (w - dw) / 2, dy = (h - dh) / 2;
  ctx.drawImage(src, dx, dy, dw, dh);
  return { k, dx, dy, dw, dh };
}

// Swirls, holograms and stray scratches, drawn the way they show up under a point light:
// arcs concentric to the reflection of the lamp.
function drawDefects(ctx, w, h, lx, ly) {
  let s = 11;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const maxR = Math.hypot(w, h) * 0.75;

  ctx.fillStyle = 'rgba(170,180,190,0.07)';
  ctx.fillRect(0, 0, w, h);

  ctx.lineCap = 'round';
  const n = Math.round((w * h) / 520);
  for (let i = 0; i < n; i++) {
    const r = 6 + Math.pow(rnd(), 0.8) * maxR;
    const a0 = rnd() * Math.PI * 2;
    const len = 0.04 + rnd() * 0.22;
    const fall = Math.max(0, 1 - r / (maxR * 0.8));
    const alpha = (0.05 + fall * 0.55) * (0.3 + rnd() * 0.7);
    ctx.strokeStyle = `rgba(228,238,248,${alpha.toFixed(3)})`;
    ctx.lineWidth = 0.5 + rnd() * 0.9;
    ctx.beginPath(); ctx.arc(lx, ly, r, a0, a0 + len); ctx.stroke();
  }

  // Buffer holograms: wide faint iridescent arcs
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14; i++) {
    const cx = lx + (rnd() - 0.5) * w * 0.5, cy = ly + (rnd() - 0.5) * h * 0.5;
    const r = 80 + rnd() * Math.min(w, h) * 0.5;
    const a0 = rnd() * Math.PI * 2, segs = 18, span = 0.6 + rnd() * 0.9;
    ctx.lineWidth = 8 + rnd() * 18;
    for (let k = 0; k < segs; k++) {
      const hue = 170 + ((k / segs) * 200 + i * 40) % 200;
      ctx.strokeStyle = `hsla(${hue},70%,70%,0.045)`;
      ctx.beginPath(); ctx.arc(cx, cy, r, a0 + (span * k) / segs, a0 + (span * (k + 1)) / segs); ctx.stroke();
    }
  }
  ctx.globalCompositeOperation = 'source-over';

  // Stray straight scratches
  for (let i = 0; i < 90; i++) {
    const x = rnd() * w, y = rnd() * h, ang = rnd() * Math.PI, l = 30 + rnd() * 260;
    ctx.strokeStyle = `rgba(235,240,245,${(0.05 + rnd() * 0.16).toFixed(3)})`;
    ctx.lineWidth = 0.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * l, y + Math.sin(ang) * l); ctx.stroke();
  }
}

export async function initCorrection() {
  const root = document.querySelector('.ba');
  if (!root) return;
  const after = root.querySelector('.ba__after');
  const beforeWrap = root.querySelector('.ba__before');
  const beforeIn = root.querySelector('.ba__before-in');
  const before = beforeIn.querySelector('canvas');
  const handle = root.querySelector('.ba__handle');
  const range = root.querySelector('.ba__range');
  const src = await macroSource();

  let W = 0;
  const paint = () => {
    const r = root.getBoundingClientRect();
    W = r.width;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
    for (const c of [after, before]) { c.width = w; c.height = h; }
    const a = after.getContext('2d');
    drawCover(a, src, w, h);
    const b = before.getContext('2d');
    b.filter = 'contrast(0.82) brightness(1.06) blur(0.6px)';
    const m = drawCover(b, src, w, h);
    b.filter = 'none';
    drawDefects(b, w, h, m.dx + m.dw * MACRO_LIGHT.x, m.dy + m.dh * MACRO_LIGHT.y);
  };
  paint();
  let rt;
  new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { paint(); apply(); }, 120); }).observe(root);

  const state = { p: 50, t: 50 };
  const apply = () => {
    const p = state.p;
    beforeWrap.style.transform = `translate3d(${p - 100}%,0,0)`;
    beforeIn.style.transform = `translate3d(${100 - p}%,0,0)`;
    handle.style.transform = `translate3d(${(p / 100) * W}px,0,0)`;
  };
  const step = () => {
    const d = state.t - state.p;
    if (Math.abs(d) < 0.01) return;
    state.p += d * (reduced ? 1 : 0.14);
    apply();
  };
  apply();
  whileVisible(root, step);

  const fromX = (x) => { const r = root.getBoundingClientRect(); return Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)); };
  const set = (v) => { state.t = v; range.value = Math.round(v); };

  if (finePointer) {
    root.addEventListener('pointermove', (e) => set(fromX(e.clientX)));
  } else {
    let drag = false, sx = 0, sy = 0;
    root.addEventListener('touchstart', (e) => { const p = e.touches[0]; sx = p.clientX; sy = p.clientY; drag = null; }, { passive: true });
    root.addEventListener('touchmove', (e) => {
      const p = e.touches[0];
      if (drag === null) drag = Math.abs(p.clientX - sx) > Math.abs(p.clientY - sy);
      if (drag) set(fromX(p.clientX));
    }, { passive: true });
    root.addEventListener('click', (e) => set(fromX(e.clientX)));
  }
  range.addEventListener('input', () => { state.t = +range.value; });

  if (!reduced) {
    ScrollTrigger.create({
      trigger: root, start: 'top 70%', once: true,
      onEnter: () => gsap.fromTo(state, { t: 92 }, { t: 50, duration: 1.8, ease: 'expo.inOut', onStart: () => { state.p = 92; } }),
    });
  }
}
