// Placeholders drawn in code, in the exact 16:9 of the photos they stand in for.
// When public/img/hero.webp or paint-macro.webp exist, the real files are used instead.

const W = 1920;
const H = 1080;

/* ---------- Hero: a low coupe in a dark studio, LED strips in the paint ---------- */
function heroSVG() {
  // Body silhouette, side profile. Wheel arches cut at x 600 and 1330.
  const body =
    'M384 742 C374 712 392 688 436 676 L700 626 C780 566 884 512 1012 502 C1142 494 1262 512 1362 566 ' +
    'C1446 604 1514 622 1548 652 C1568 672 1572 716 1556 742 L1446 742 A116 116 0 0 0 1214 742 ' +
    'L716 742 A116 116 0 0 0 484 742 Z';
  const glass =
    'M772 618 C842 566 914 532 1014 524 C1118 518 1214 532 1286 574 C1296 580 1290 590 1278 592 L800 624 C780 626 766 624 772 618 Z';

  const strips = [0, 1, 2, 3, 4].map((i) => {
    const y = 70 + i * 46;
    const inset = 330 - i * 58;
    return `<rect x="${inset}" y="${y}" width="${W - inset * 2}" height="${6 + i * 1.6}" rx="3" />`;
  }).join('');

  const wheel = (cx) => `
    <g transform="translate(${cx} 730)">
      <circle r="96" fill="#060607"/>
      <circle r="70" fill="url(#rim)"/>
      ${[0, 72, 144, 216, 288].map((a) => `<rect x="-5" y="-66" width="10" height="56" rx="4" fill="#101114" transform="rotate(${a})"/>`).join('')}
      <circle r="16" fill="#1b1c20" stroke="#3a3d44" stroke-width="2"/>
      <path d="M-84 -42 A94 94 0 0 1 84 -42" fill="none" stroke="#cfeeff" stroke-opacity="0.35" stroke-width="2"/>
    </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <radialGradient id="room" cx="50%" cy="42%" r="70%">
      <stop offset="0" stop-color="#1a1c20"/><stop offset="0.55" stop-color="#0c0c0e"/><stop offset="1" stop-color="#050506"/>
    </radialGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#121316"/><stop offset="1" stop-color="#050506"/>
    </linearGradient>
    <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a3f47"/><stop offset="0.22" stop-color="#16181c"/>
      <stop offset="0.6" stop-color="#0b0c0e"/><stop offset="1" stop-color="#030304"/>
    </linearGradient>
    <linearGradient id="glassG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0b0d10"/><stop offset="0.45" stop-color="#1e2a33"/><stop offset="0.55" stop-color="#070809"/><stop offset="1" stop-color="#121418"/>
    </linearGradient>
    <radialGradient id="rim" cx="40%" cy="35%" r="75%">
      <stop offset="0" stop-color="#5d6169"/><stop offset="0.6" stop-color="#202226"/><stop offset="1" stop-color="#0c0d0f"/>
    </radialGradient>
    <linearGradient id="streak" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9fd8ff" stop-opacity="0"/><stop offset="0.25" stop-color="#dff4ff" stop-opacity="0.9"/>
      <stop offset="0.6" stop-color="#ffffff"/><stop offset="1" stop-color="#9fd8ff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0.32"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <mask id="reflMask"><rect x="0" y="742" width="${W}" height="400" fill="url(#fade)"/></mask>
    <filter id="glow" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="shadow" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="22"/></filter>
    <clipPath id="bodyClip"><path d="${body}"/></clipPath>
    <g id="car">
      <path d="${body}" fill="url(#paint)"/>
      <g clip-path="url(#bodyClip)">
        <path d="M420 676 C700 636 1100 612 1560 646" fill="none" stroke="url(#streak)" stroke-width="5" filter="url(#soft)"/>
        <path d="M430 700 C760 672 1160 664 1560 690" fill="none" stroke="url(#streak)" stroke-width="2.5" opacity="0.55"/>
        <path d="M720 616 C860 540 1000 520 1180 524" fill="none" stroke="#ffffff" stroke-opacity="0.65" stroke-width="3" filter="url(#soft)"/>
        <path d="M1240 560 C1360 590 1460 616 1550 660" fill="none" stroke="#9fd8ff" stroke-opacity="0.5" stroke-width="3" filter="url(#soft)"/>
        <rect x="380" y="724" width="1200" height="30" fill="#000" opacity="0.6"/>
      </g>
      <path d="${glass}" fill="url(#glassG)"/>
      <path d="M820 610 C900 560 980 540 1080 536" fill="none" stroke="#dff4ff" stroke-opacity="0.4" stroke-width="2"/>
      <rect x="1500" y="664" width="44" height="10" rx="5" fill="#5b1114"/>
      <path d="M392 690 L470 680" stroke="#e8f6ff" stroke-width="5" stroke-linecap="round"/>
      ${wheel(600)}${wheel(1330)}
    </g>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#room)"/>
  <g fill="#bfe6ff" filter="url(#glow)">${strips}</g>
  <g fill="#ffffff">${strips}</g>
  <rect x="60" y="180" width="8" height="620" rx="4" fill="#dff4ff" opacity="0.8"/>
  <rect x="1852" y="180" width="8" height="620" rx="4" fill="#dff4ff" opacity="0.8"/>
  <rect x="40" y="180" width="48" height="620" fill="#9fd8ff" opacity="0.18" filter="url(#glow)"/>
  <rect x="1832" y="180" width="48" height="620" fill="#9fd8ff" opacity="0.18" filter="url(#glow)"/>
  <rect y="742" width="${W}" height="${H - 742}" fill="url(#floor)"/>
  <g opacity="0.22">${[380, 700, 1000, 1300, 1560].map((x) => `<rect x="${x}" y="760" width="4" height="320" fill="#dff4ff" filter="url(#soft)"/>`).join('')}</g>
  <g transform="translate(170 0)">
  <ellipse cx="968" cy="826" rx="640" ry="34" fill="#000" filter="url(#shadow)"/>
  <g mask="url(#reflMask)"><use href="#car" transform="translate(0 1652) scale(1 -1)"/></g>
  <use href="#car"/>
  </g>
</svg>`;
}

/* ---------- Macro: black metallic paint under an inspection lamp ---------- */
function macroCanvas() {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');

  const base = x.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, '#0b0c0f'); base.addColorStop(0.5, '#050506'); base.addColorStop(1, '#0d0e11');
  x.fillStyle = base; x.fillRect(0, 0, W, H);

  // Curved panel: a broad soft reflection
  const band = x.createLinearGradient(0, H * 0.15, W * 0.3, H * 0.95);
  band.addColorStop(0, 'rgba(255,255,255,0)');
  band.addColorStop(0.46, 'rgba(160,190,210,0.10)');
  band.addColorStop(0.5, 'rgba(220,240,255,0.22)');
  band.addColorStop(0.54, 'rgba(160,190,210,0.10)');
  band.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = band; x.fillRect(0, 0, W, H);

  // The lamp: hot core with falloff
  const lx = W * 0.62, ly = H * 0.42;
  const hot = x.createRadialGradient(lx, ly, 0, lx, ly, 520);
  hot.addColorStop(0, 'rgba(255,255,255,0.95)');
  hot.addColorStop(0.05, 'rgba(235,246,255,0.75)');
  hot.addColorStop(0.18, 'rgba(159,216,255,0.22)');
  hot.addColorStop(0.5, 'rgba(60,80,100,0.08)');
  hot.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = hot; x.fillRect(0, 0, W, H);

  // LED strip reflection, a long bright bar across the panel
  x.save();
  x.translate(W * 0.5, H * 0.78); x.rotate(-0.12);
  const bar = x.createLinearGradient(-W * 0.6, 0, W * 0.6, 0);
  bar.addColorStop(0, 'rgba(159,216,255,0)'); bar.addColorStop(0.3, 'rgba(225,244,255,0.75)');
  bar.addColorStop(0.7, 'rgba(225,244,255,0.75)'); bar.addColorStop(1, 'rgba(159,216,255,0)');
  x.fillStyle = bar; x.fillRect(-W * 0.6, -5, W * 1.2, 10);
  x.globalAlpha = 0.25; x.fillRect(-W * 0.6, -26, W * 1.2, 52);
  x.restore();

  // Metallic flake
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 26000; i++) {
    const px = rnd() * W, py = rnd() * H;
    const d = Math.hypot(px - lx, py - ly);
    const a = 0.05 + Math.max(0, 1 - d / 700) * 0.45 * rnd();
    x.fillStyle = `rgba(${200 + rnd() * 55 | 0},${215 + rnd() * 40 | 0},255,${a.toFixed(3)})`;
    x.fillRect(px, py, 1.2, 1.2);
  }
  return c;
}

const cache = {};

export function heroSrc() {
  if (__HAS_HERO__) return 'img/hero.webp';
  if (!cache.hero) cache.hero = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(heroSVG());
  return cache.hero;
}

// Returns a promise of an HTMLImageElement or canvas for the macro texture.
export function macroSource() {
  if (cache.macro) return cache.macro;
  cache.macro = __HAS_MACRO__
    ? new Promise((res) => { const i = new Image(); i.decoding = 'async'; i.onload = () => res(i); i.onerror = () => res(macroCanvas()); i.src = 'img/paint-macro.webp'; })
    : Promise.resolve(macroCanvas());
  return cache.macro;
}

export const MACRO_LIGHT = { x: 0.62, y: 0.42 }; // where the lamp sits in the macro frame
