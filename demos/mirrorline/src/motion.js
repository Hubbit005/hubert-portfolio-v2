import { gsap, ScrollTrigger, reduced, splitWords } from './env.js';

// Shared section entrances: headings rise word by word, LED rules draw across, cards and blocks lift in.
export function initMotion() {
  if (reduced) return;

  document.querySelectorAll('.reveal').forEach((h) => {
    if (h.closest('.hero')) return;
    const words = splitWords(h);
    gsap.from(words, { yPercent: 115, duration: 1.1, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
  });

  document.querySelectorAll('.lede:not(.hero__lede), .specs, .form, .book .lede').forEach((el) => {
    gsap.from(el, { y: 32, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  document.querySelectorAll('.led-rule').forEach((el) => {
    gsap.from(el, { scaleX: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 45%', scrub: true } });
  });

  gsap.from('.card', { y: 80, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.cards', start: 'top 85%' } });
  gsap.from('.ba', { scale: 0.92, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.ba', start: 'top 92%' } });
  gsap.from('.footer__word', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer__word', start: 'top 98%' } });

  // Nav: hide on the way down, return on the way up
  const nav = document.querySelector('.nav');
  ScrollTrigger.create({
    start: 'top -120', end: 'max',
    onUpdate: (self) => gsap.to(nav, { yPercent: self.direction === 1 ? -110 : 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' }),
  });
}
