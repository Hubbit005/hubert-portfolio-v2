import { gsap, ScrollTrigger, reduced, finePointer, whileVisible } from './env.js';
import { heroSrc } from './placeholders.js';

// Inspection lamp: a round window that follows the pointer (or a finger) and shows
// a brighter, glossier copy of the same frame. Moved with transforms only.
export function initHero() {
  const hero = document.querySelector('.hero');
  const base = hero.querySelector('.hero__img--base');
  const lamp = hero.querySelector('.lamp');
  const lampImg = hero.querySelector('.lamp__img');
  const hint = hero.querySelector('.hero__hint');
  const src = heroSrc();
  base.src = src;
  lampImg.src = src;
  if (!finePointer && hint) hint.textContent = hint.dataset.hintTouch;

  let W = 0, H = 0, L = 0;
  const size = () => {
    W = hero.clientWidth; H = hero.clientHeight;
    L = Math.round(Math.min(Math.max(W, H) * (W < 760 ? 0.62 : 0.4), 640));
    lamp.style.setProperty('--lamp', L + 'px');
    lampImg.style.width = W + 'px';
    lampImg.style.height = H + 'px';
  };
  size();
  addEventListener('resize', size);

  const pos = { x: W * 0.5, y: H * 0.55 };
  const target = { ...pos };
  let shown = 0;
  const lerp = reduced ? 1 : 0.16;

  const render = () => {
    pos.x += (target.x - pos.x) * lerp;
    pos.y += (target.y - pos.y) * lerp;
    lamp.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    lampImg.style.transform = `translate3d(${L / 2 - pos.x}px, ${L / 2 - pos.y}px, 0)`;
  };
  render();
  whileVisible(hero, render, '0px');

  const show = (v, d = 0.5) => { shown = v; gsap.to(lamp, { opacity: v, duration: d, ease: 'power2.out', overwrite: 'auto' }); };
  const setFrom = (cx, cy) => { const r = hero.getBoundingClientRect(); target.x = cx - r.left; target.y = cy - r.top; };

  if (finePointer) {
    hero.addEventListener('pointermove', (e) => { setFrom(e.clientX, e.clientY); if (!shown) show(1); });
    hero.addEventListener('pointerleave', () => show(0.0, 0.8));
  } else {
    let t;
    const touch = (e) => { const p = e.touches[0]; if (!p) return; setFrom(p.clientX, p.clientY); clearTimeout(t); if (!shown) show(1, 0.25); };
    hero.addEventListener('touchstart', touch, { passive: true });
    hero.addEventListener('touchmove', touch, { passive: true });
    hero.addEventListener('touchend', () => { t = setTimeout(() => show(0, 1), 900); }, { passive: true });
  }

  // A slow sweep right after the lights come on, so the effect is seen before anyone moves.
  const intro = () => {
    if (reduced) { show(1, 0); return; }
    target.x = pos.x = W * 0.18; target.y = pos.y = H * 0.6;
    show(1, 0.6);
    gsap.to(target, { x: W * 0.7, y: H * 0.5, duration: 2.4, ease: 'power2.inOut', onComplete: () => { if (!finePointer) setTimeout(() => show(0, 1.2), 600); } });
  };

  if (!reduced) {
    gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
      .to('.hero__stage', { yPercent: 14, scale: 1.06, ease: 'none' }, 0)
      .to('.hero__copy', { yPercent: -18, opacity: 0, ease: 'none' }, 0);
  }

  return { intro, ready: base.decode ? base.decode().catch(() => {}) : Promise.resolve() };
}
