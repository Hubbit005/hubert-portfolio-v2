// Przyciski pod hero: przy najechaniu fala aberracji jak na napisach z glifów (TEXT_FRAG w js/scene.js).
// Kopia przycisku (::before, tekst z data-t) jest rozmyta, z czerwoną podszewką z przodu i niebieską z tyłu.
// Pasmo --x biegnie od lewej do prawej przez tekst i obramowanie, za nim zostaje słabsza aberracja (--rest).
// Po zejściu kursora całość gaśnie (--a). Dotyk: krótka fala po dotknięciu. Ruch: GSAP (wspólny ticker), wygląd: css/main.css.
// prefers-reduced-motion: bez fali (w CSS tylko jaśniejsze obramowanie).
export function initBtnWave() {
  if (!window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  for (const b of document.querySelectorAll('.btn--wave')) {
    const t = b.querySelector('.btn__t');
    const run = (hold) => {
      const w = b.offsetWidth, band = Math.max(24, w * .3);
      b.dataset.t = t.textContent; // aktualny język
      b.style.setProperty('--b', `${band}px`);
      b.style.setProperty('--o', `${t.offsetLeft + b.clientLeft}px`); // lewa krawędź tekstu w osiach przycisku
      gsap.killTweensOf(b);
      gsap.set(b, { '--a': 1 });
      gsap.fromTo(b, { '--x': `${-band}px` }, { '--x': `${w + band}px`, duration: 1, ease: 'power2.out' });
      if (!hold) gsap.to(b, { '--a': 0, duration: .5, delay: .8 });
    };
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && fine.matches) run(true); });
    b.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') gsap.to(b, { '--a': 0, duration: .6 }); });
    b.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') run(false); });
  }
}
