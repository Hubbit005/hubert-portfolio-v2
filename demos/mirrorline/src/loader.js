import { gsap, reduced } from './env.js';

// An LED strip runs across the dark, the studio splits open along it, the lights flicker on.
export function runLoader({ ready, onReveal, lenis }) {
  const root = document.querySelector('.loader');
  const titleLines = document.querySelectorAll('.hero__title .line > span');
  const fade = document.querySelectorAll('.hero__meta, .hero__mirror, .hero__foot, .nav');

  if (reduced) { root.remove(); onReveal(); return; }

  lenis?.stop();
  gsap.set(titleLines, { yPercent: 110 });
  gsap.set(fade, { opacity: 0 });
  gsap.set('.hero__stage', { opacity: 0, scale: 1.08 });

  const pct = root.querySelector('.loader__pct');
  const counter = { v: 0 };
  const fontsReady = Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1800))]);
  const gate = Promise.all([ready, fontsReady]);

  const tl = gsap.timeline();
  tl.to(counter, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { pct.textContent = String(Math.round(counter.v)).padStart(2, '0'); } }, 0)
    .to('.loader__spark', { x: '110vw', duration: 1.15, ease: 'power2.inOut' }, 0.05)
    .to('.loader__core', { scaleX: 1, duration: 1.15, ease: 'power2.inOut' }, 0.05)
    .to('.loader__glow', { opacity: 1, duration: 0.6 }, 0.6)
    .addPause('+=0', () => gate.then(() => tl.resume()));

  tl.to('.loader__label', { opacity: 0, duration: 0.3 })
    .to('.loader__half--top', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '<0.1')
    .to('.loader__half--bottom', { yPercent: 100, duration: 1.1, ease: 'expo.inOut' }, '<')
    .to('.loader__line', { scaleY: 0, opacity: 0, duration: 0.5, ease: 'power2.in' }, '<0.35')
    // Fluorescent-tube flicker as the studio lights come on
    .to('.hero__stage', { keyframes: { opacity: [0, 0.7, 0.15, 0.85, 0.4, 1], easeEach: 'none' }, duration: 0.7 }, '<-0.25')
    .to('.hero__stage', { scale: 1, duration: 1.8, ease: 'expo.out' }, '<')
    .add(() => onReveal(), '<0.3')
    .to(titleLines, { yPercent: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out' }, '<0.1')
    .to(fade, { opacity: 1, duration: 0.9, stagger: 0.08, ease: 'power2.out' }, '<0.35')
    .add(() => { root.remove(); lenis?.start(); });
}
