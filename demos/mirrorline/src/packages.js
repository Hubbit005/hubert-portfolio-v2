import { gsap, reduced, finePointer } from './env.js';

// 3D tilt with a glare that slides across the card, following the pointer.
export function initPackages() {
  document.querySelectorAll('[data-package]').forEach((a) => a.addEventListener('click', () => {
    const sel = document.querySelector('#f-service');
    if (sel) sel.value = a.dataset.package;
  }));
  if (!finePointer || reduced) return;

  document.querySelectorAll('[data-tilt]').forEach((card) => {
    const inner = card.querySelector('.card__in');
    const glare = card.querySelector('.card__glare');
    gsap.set(inner, { transformPerspective: 900 });
    const rx = gsap.quickTo(inner, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const ry = gsap.quickTo(inner, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    const gx = gsap.quickTo(glare, 'xPercent', { duration: 0.5, ease: 'power3.out' });
    const gy = gsap.quickTo(glare, 'yPercent', { duration: 0.5, ease: 'power3.out' });

    card.addEventListener('pointerenter', () => gsap.to(glare, { opacity: 1, duration: 0.4 }));
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      rx(-y * 10); ry(x * 12);
      gx(x * 50); gy(y * 50);
    });
    card.addEventListener('pointerleave', () => {
      rx(0); ry(0); gx(0); gy(0);
      gsap.to(glare, { opacity: 0, duration: 0.5 });
    });
  });
}
