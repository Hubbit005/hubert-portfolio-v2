import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
export const isSmall = () => innerWidth < 760;

// Run fn on the GSAP ticker only while el is near the viewport and the tab is visible.
export function whileVisible(el, fn, margin = '100px') {
  let on = false;
  const tick = () => fn();
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) { gsap.ticker.add(tick); on = true; }
    else if (!e.isIntersecting && on) { gsap.ticker.remove(tick); on = false; }
  }, { rootMargin: margin });
  io.observe(el);
  return () => { io.disconnect(); if (on) gsap.ticker.remove(tick); };
}

// Wrap each word of el in .line > span for masked reveals. Keeps text for screen readers.
export function splitWords(el) {
  if (el.dataset.split) return el.querySelectorAll('.line > span');
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = words.map((w) => `<span class="line" aria-hidden="true" style="display:inline-block"><span>${w}</span></span>`).join(' ');
  el.dataset.split = '1';
  return el.querySelectorAll('.line > span');
}
