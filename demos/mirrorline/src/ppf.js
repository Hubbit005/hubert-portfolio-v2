import { gsap, reduced } from './env.js';
import { heroSrc } from './placeholders.js';

// Stone chips and swirl marks on the film's surface: the damage the film took instead of the paint.
function wearTexture(w = 900, h = 900) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  let s = 3;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 90; i++) {
    const px = rnd() * w, py = rnd() * h, r = 1 + rnd() * 3.5;
    x.fillStyle = `rgba(240,245,250,${0.25 + rnd() * 0.45})`;
    x.beginPath();
    for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2, rr = r * (0.6 + rnd() * 0.7); x.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); }
    x.fill();
    x.fillStyle = 'rgba(0,0,0,0.5)'; x.beginPath(); x.arc(px + 0.4, py + 0.4, r * 0.35, 0, 7); x.fill();
  }
  x.lineCap = 'round';
  for (let i = 0; i < 40; i++) {
    const px = rnd() * w, py = rnd() * h, a = rnd() * Math.PI, l = 20 + rnd() * 120;
    x.strokeStyle = `rgba(235,242,250,${0.06 + rnd() * 0.14})`; x.lineWidth = 0.7;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
  }
  return c.toDataURL('image/png');
}

// Clip polygon pts to the half-plane f(p) >= 0 (Sutherland–Hodgman, one edge).
function clip(pts, f) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const fa = f(a), fb = f(b);
    if (fa >= 0) out.push(a);
    if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return out;
}

export function initPPF() {
  const section = document.querySelector('.ppf');
  if (!section) return;
  const panel = section.querySelector('.ppf__panel');
  const film = section.querySelector('.ppf__film');
  const svg = section.querySelector('.ppf__flap');
  const body = svg.querySelector('.ppf__flap-body');
  const shadow = svg.querySelector('.ppf__flap-shadow');
  const edge = svg.querySelector('.ppf__edge');
  const grad = svg.querySelector('#flapG');
  const items = section.querySelectorAll('.ppf__list li');
  const src = heroSrc();
  section.querySelectorAll('img').forEach((i) => { i.src = src; });
  section.querySelector('.ppf__wear').style.backgroundImage = `url(${wearTexture()})`;

  let W = 1, H = 1;
  const measure = () => { W = panel.clientWidth; H = panel.clientHeight; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); };
  measure();
  addEventListener('resize', () => { measure(); render(last); });

  let last = 0;
  // p in 0..1: the fold travels from the top-right corner to past the bottom-left one.
  const render = (p) => {
    last = p;
    const s = p * (W + H) * 1.02;
    const u = (q) => (W - q[0]) + q[1];
    const box = [[0, 0], [W, 0], [W, H], [0, H]];
    const keep = clip(box, (q) => u(q) - s);
    // Only a band next to the fold is still attached and curling; the rest has rolled away.
    const curl = Math.min(W, H) * 0.24;
    const gone = clip(clip(box, (q) => s - u(q)), (q) => u(q) - (s - curl));
    film.style.clipPath = keep.length ? `polygon(${keep.map((q) => `${q[0].toFixed(1)}px ${q[1].toFixed(1)}px`).join(',')})` : 'polygon(0 0,0 0,0 0)';
    const flap = gone.map((q) => { const d = u(q) - s; return [q[0] + d, q[1] - d]; });
    const pts = flap.map((q) => q.map((n) => n.toFixed(1)).join(',')).join(' ');
    body.setAttribute('points', pts);
    shadow.setAttribute('points', pts);
    const onLine = gone.filter((q) => Math.abs(u(q) - s) < 0.5);
    svg.style.opacity = p > 0.985 ? 0 : 1;
    if (onLine.length >= 2) {
      const [a, b] = onLine;
      edge.setAttribute('x1', a[0]); edge.setAttribute('y1', a[1]); edge.setAttribute('x2', b[0]); edge.setAttribute('y2', b[1]);
      const fx = (a[0] + b[0]) / 2, fy = (a[1] + b[1]) / 2, L = Math.min(s, curl) * 0.71;
      grad.setAttribute('x1', fx); grad.setAttribute('y1', fy); grad.setAttribute('x2', fx - L); grad.setAttribute('y2', fy + L);
      edge.style.opacity = 1;
    } else edge.style.opacity = 0;
  };

  if (reduced) { render(0.42); return; }

  render(0);
  gsap.set(items, { opacity: 0.18, x: 24 });
  const tl = gsap.timeline({
    scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + innerHeight * 1.6, pin: '.ppf__pin', scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true },
  });
  const peel = { p: 0 };
  tl.to(peel, { p: 1, ease: 'power1.inOut', duration: 1, onUpdate: () => render(peel.p) }, 0);
  items.forEach((li, i) => tl.to(li, { opacity: 1, x: 0, duration: 0.18, ease: 'power2.out' }, 0.12 + i * 0.25));
  tl.to({}, { duration: 0.15 });
}
