// Kontakt: jedyne miejsce z adresem e-mail i numerem telefonu na stronie.
export const EMAIL = 'hubert.austria2025@gmail.com';
export const PHONE = '+48 696 471 878';
const TEL = 'tel:' + PHONE.replaceAll(' ', '');

// Linki z data-mail dostają adres; data-mail="text" także jako tekst linku. Obie funkcje wywołać przed initLang (klucze słownika).
export function fillMail() {
  for (const a of document.querySelectorAll('[data-mail]')) {
    a.href = 'mailto:' + EMAIL;
    if (a.dataset.mail === 'text') a.textContent = EMAIL;
  }
}

// Ikona telefonu obok przełącznika języka. Desktop: okienko z numerem (popover: zamyka klik obok i Esc).
// Dotyk i reszta: od razu tel:.
export function initPhone() {
  const wrap = document.createElement('div');
  wrap.className = 'phone';
  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h-2a1.6 1.6 0 0 0-1.6 1.8 16.6 16.6 0 0 0 15.7 15.7 1.6 1.6 0 0 0 1.8-1.6v-2a1.6 1.6 0 0 0-1.2-1.5l-3-.8a1.6 1.6 0 0 0-1.6.5l-1.1 1.3a12.5 12.5 0 0 1-5-5l1.3-1.1a1.6 1.6 0 0 0 .5-1.6l-.8-3a1.6 1.6 0 0 0-1.5-1.2z"/></svg>';
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    wrap.innerHTML = `<button type="button" class="phone__btn" popovertarget="phone-pop" aria-label="Phone" data-i18n-label>${icon}</button>
      <div class="phone__pop" id="phone-pop" popover><span class="phone__num">${PHONE}</span><a class="btn phone__call" href="${TEL}">Call</a></div>`;
    const btn = wrap.firstElementChild, pop = wrap.lastElementChild;
    pop.addEventListener('beforetoggle', (e) => {
      if (e.newState !== 'open') return;
      const r = btn.getBoundingClientRect();
      pop.style.left = `${r.left}px`;
      pop.style.top = `${r.bottom + 8}px`;
    });
  } else wrap.innerHTML = `<a class="phone__btn" href="${TEL}" aria-label="Call ${PHONE}" data-i18n-label>${icon}</a>`;
  // wspólny pasek z przełącznikiem języka (initLang wstawia go na początek paska)
  const bar = document.createElement('div');
  bar.className = 'topbar';
  bar.append(wrap);
  document.body.append(bar);
}
