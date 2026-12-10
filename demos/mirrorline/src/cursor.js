import { gsap, finePointer } from './env.js';

const HOVER = 'a, button, select, label, input, textarea, [data-cursor]';

export function initCursor() {
  if (!finePointer) return;
  const el = document.querySelector('.cursor');
  const ring = el.querySelector('.cursor__ring');
  const dot = el.querySelector('.cursor__dot');
  document.documentElement.classList.add('has-cursor');

  const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });
  const dx = gsap.quickTo(dot, 'x', { duration: 0.08 });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
  gsap.set([ring, dot], { x: -100, y: -100 });

  addEventListener('pointermove', (e) => { rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); }, { passive: true });
  document.addEventListener('pointerleave', () => el.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => el.classList.remove('is-hidden'));

  let hovering = false;
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest(HOVER);
    const lamp = !!e.target.closest('.hero') && !t;
    el.classList.toggle('is-lamp', lamp);
    if (!!t === hovering) return;
    hovering = !!t;
    el.classList.toggle('is-hover', hovering);
    gsap.to(ring, { scale: hovering ? 1.9 : lamp ? 0.6 : 1, duration: 0.4, ease: 'power3.out' });
  });
  document.addEventListener('pointerdown', () => gsap.to(ring, { scale: '*=0.85', duration: 0.15, yoyo: true, repeat: 1 }));
}

export function initMagnetic() {
  if (!finePointer) return;
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    const inner = btn.firstElementChild;
    const bx = gsap.quickTo(btn, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.5)' });
    const by = gsap.quickTo(btn, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.5)' });
    const ix = inner && gsap.quickTo(inner, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.5)' });
    const iy = inner && gsap.quickTo(inner, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.5)' });
    const strength = +(btn.dataset.magnetic || 0.35);
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      bx(x * strength); by(y * strength);
      if (inner) { ix(x * strength * 0.5); iy(y * strength * 0.5); }
    });
    btn.addEventListener('pointerleave', () => {
      bx(0); by(0);
      if (inner) { ix(0); iy(0); }
    });
  });
}
