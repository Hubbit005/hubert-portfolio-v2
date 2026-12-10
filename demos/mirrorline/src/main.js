import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './styles.css';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, reduced, fitHeadings } from './env.js';
import { initCursor, initMagnetic } from './cursor.js';
import { initHero } from './hero.js';
import { runLoader } from './loader.js';
import { initCorrection } from './correction.js';
import { initCeramic } from './ceramic.js';
import { initPPF } from './ppf.js';
import { initPackages } from './packages.js';
import { initProcess } from './process.js';
import { initBook } from './book.js';
import { initMotion } from './motion.js';

history.scrollRestoration = 'manual';
scrollTo(0, 0);

let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// In-page links go through Lenis so the jump glides instead of cutting.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  const el = id.length > 1 ? document.querySelector(id) : document.body;
  if (!el) return;
  e.preventDefault();
  if (lenis) lenis.scrollTo(el, { duration: 1.6 });
  else el.scrollIntoView();
  if (id !== '#top') el.setAttribute('tabindex', '-1'), el.focus({ preventScroll: true });
});

fitHeadings();
initCursor();
initMagnetic();
const hero = initHero();

initCorrection();
initCeramic();
initPPF();
initPackages();
initProcess();
initBook();
initMotion();

runLoader({ ready: hero.ready, lenis, onReveal: hero.intro });

addEventListener('load', () => ScrollTrigger.refresh());
