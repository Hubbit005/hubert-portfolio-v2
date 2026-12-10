import { reduced, finePointer, whileVisible, isSmall } from './env.js';

// One droplet sprite, rendered once and scaled per drop.
function makeSprite(S = 128) {
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const x = c.getContext('2d');
  const m = S / 2, r = S * 0.4;
  // contact shadow, offset down
  let g = x.createRadialGradient(m + r * 0.08, m + r * 0.22, r * 0.5, m + r * 0.08, m + r * 0.22, r * 1.15);
  g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.beginPath(); x.arc(m + r * 0.08, m + r * 0.22, r * 1.15, 0, Math.PI * 2); x.fill();
  // body: clear centre, bright refracting rim
  g = x.createRadialGradient(m - r * 0.15, m - r * 0.2, r * 0.1, m, m, r);
  g.addColorStop(0, 'rgba(30,36,44,0.35)'); g.addColorStop(0.7, 'rgba(70,90,110,0.35)');
  g.addColorStop(0.92, 'rgba(190,225,250,0.55)'); g.addColorStop(1, 'rgba(230,245,255,0.15)');
  x.fillStyle = g; x.beginPath(); x.arc(m, m, r, 0, Math.PI * 2); x.fill();
  // caustic: light focused through the drop onto the bottom edge
  g = x.createRadialGradient(m + r * 0.1, m + r * 0.62, 0, m + r * 0.1, m + r * 0.62, r * 0.55);
  g.addColorStop(0, 'rgba(200,236,255,0.85)'); g.addColorStop(1, 'rgba(159,216,255,0)');
  x.fillStyle = g; x.beginPath(); x.ellipse(m + r * 0.1, m + r * 0.6, r * 0.55, r * 0.28, 0, 0, Math.PI * 2); x.fill();
  // specular highlight
  x.fillStyle = 'rgba(255,255,255,0.95)';
  x.beginPath(); x.ellipse(m - r * 0.38, m - r * 0.42, r * 0.2, r * 0.12, -0.6, 0, Math.PI * 2); x.fill();
  x.fillStyle = 'rgba(255,255,255,0.5)';
  x.beginPath(); x.arc(m + r * 0.3, m - r * 0.5, r * 0.06, 0, Math.PI * 2); x.fill();
  return { c, k: S / (2 * r) }; // k: sprite px per unit radius
}

export function initCeramic() {
  const section = document.querySelector('.ceramic');
  const canvas = section?.querySelector('.ceramic__canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const sprite = makeSprite();

  let W = 0, H = 0, dpr = 1;
  const drops = [];
  const ptr = { x: -999, y: -999, px: -999, py: -999, on: false };
  const target = () => Math.round(Math.min(isSmall() ? 55 : 150, (W * H) / (isSmall() ? 5200 : 9000)));
  const SLIDE = 13; // radius above which gravity wins over pinning

  const spawn = (fresh) => {
    const r = Math.random() < 0.82 ? 2.5 + Math.random() * 5 : 7 + Math.random() * 7;
    drops.push({ x: Math.random() * W, y: Math.random() * H * 0.92, vx: 0, vy: 0, r, grow: fresh ? 0 : 1, wob: 0 });
  };

  const resize = () => {
    const r = section.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drops.length = 0;
    for (let i = 0; i < target(); i++) spawn(false);
    draw();
  };

  const step = () => {
    const n = drops.length;
    const pvx = ptr.x - ptr.px, pvy = ptr.y - ptr.py;
    ptr.px = ptr.x; ptr.py = ptr.y;
    const R = isSmall() ? 90 : 130;

    for (let i = 0; i < n; i++) {
      const d = drops[i];
      if (d.grow < 1) d.grow = Math.min(1, d.grow + 0.04);
      if (ptr.on) {
        const dx = d.x - ptr.x, dy = d.y - ptr.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < R + d.r) {
          const f = Math.pow(1 - dist / (R + d.r), 2) * 2.6 / Math.sqrt(d.r);
          d.vx += (dx / dist) * f * 3 + pvx * 0.04;
          d.vy += (dy / dist) * f * 3 + pvy * 0.04;
        }
      }
      if (d.r > SLIDE) {
        d.vy += 0.018 * (d.r - SLIDE + 1);
        d.vx += Math.sin((d.y + d.r * 13) * 0.05) * 0.03;
      }
      const fr = d.r > SLIDE ? 0.94 : 0.86;
      d.vx *= fr; d.vy *= fr;
      d.x += d.vx; d.y += d.vy;
      if (d.x < d.r) { d.x = d.r; d.vx *= -0.3; }
      if (d.x > W - d.r) { d.x = W - d.r; d.vx *= -0.3; }
      if (d.y < d.r) { d.y = d.r; d.vy *= -0.3; }
      d.wob *= 0.9;
    }

    // merge touching drops: volume is conserved (area in 2D)
    for (let i = 0; i < drops.length; i++) {
      const a = drops[i];
      for (let j = i + 1; j < drops.length; j++) {
        const b = drops[j];
        const dx = a.x - b.x, dy = a.y - b.y, rr = (a.r + b.r) * 0.82;
        if (dx * dx + dy * dy < rr * rr) {
          const A = a.r * a.r, B = b.r * b.r, T = A + B;
          a.x = (a.x * A + b.x * B) / T; a.y = (a.y * A + b.y * B) / T;
          a.vx = (a.vx * A + b.vx * B) / T; a.vy = (a.vy * A + b.vy * B) / T;
          a.r = Math.min(Math.sqrt(T), 34); a.wob = 0.35; a.grow = 1;
          drops.splice(j, 1); j--;
        }
      }
    }

    for (let i = drops.length - 1; i >= 0; i--) if (drops[i].y - drops[i].r > H) drops.splice(i, 1);
    if (drops.length < target() && Math.random() < 0.35) spawn(true);
    draw();
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (const d of drops) {
      const sp = Math.hypot(d.vx, d.vy);
      const sy = 1 + Math.min(0.45, sp * 0.05) + d.wob * Math.sin(performance.now() * 0.03);
      const sx = 1 / Math.sqrt(sy);
      const s = d.r * sprite.k * d.grow;
      ctx.drawImage(sprite.c, d.x - s * sx, d.y - s * sy, 2 * s * sx, 2 * s * sy);
    }
  };

  const at = (cx, cy) => { const r = section.getBoundingClientRect(); ptr.x = cx - r.left; ptr.y = cy - r.top; if (!ptr.on) { ptr.px = ptr.x; ptr.py = ptr.y; } ptr.on = true; };
  if (finePointer) {
    section.addEventListener('pointermove', (e) => at(e.clientX, e.clientY));
    section.addEventListener('pointerleave', () => { ptr.on = false; });
  } else {
    section.addEventListener('touchstart', (e) => at(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    section.addEventListener('touchmove', (e) => at(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    section.addEventListener('touchend', () => { ptr.on = false; }, { passive: true });
  }

  resize();
  let t;
  let lastW = W;
  new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => { if (Math.abs(section.clientWidth - lastW) > 2 || !drops.length) { lastW = section.clientWidth; resize(); } }, 150); }).observe(section);
  if (!reduced) whileVisible(section, step);
}
