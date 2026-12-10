import { gsap, reduced } from './env.js';

// Vertical scroll drives a horizontal track; each step's LED bar fills as it crosses the centre.
export function initProcess() {
  const section = document.querySelector('.process');
  if (!section) return;
  if (reduced) { section.classList.add('is-static'); return; }

  const track = section.querySelector('.process__track');
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  const move = gsap.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + dist(), pin: '.process__pin', scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
  });

  section.querySelectorAll('.step').forEach((step) => {
    gsap.to(step.querySelector('.step__bar span'), {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: step, containerAnimation: move, start: 'left 85%', end: 'right 55%', scrub: true },
    });
    gsap.from(step.querySelector('.step__name'), {
      xPercent: 18, opacity: 0, ease: 'power2.out',
      scrollTrigger: { trigger: step, containerAnimation: move, start: 'left 95%', end: 'left 55%', scrub: true },
    });
  });
}
