// Kontakt: jedyne miejsce z adresem e-mail i numerem telefonu na stronie.
export const EMAIL = 'kontakt@hubertskonieczny.pl';
export const PHONE = '+48 696 471 878';
const TEL = 'tel:' + PHONE.replaceAll(' ', '');

// Linki z data-mail dostają adres; data-mail="text" także jako tekst linku. Obie funkcje wywołać przed initLang (klucze słownika).
export function fillMail() {
  for (const a of document.querySelectorAll('[data-mail]')) {
    a.href = 'mailto:' + EMAIL;
    if (a.dataset.mail === 'text') a.textContent = EMAIL;
  }
}

// Przyciski e-mail (data-mail: hero, O mnie, kontakt): klik kopiuje adres do schowka zamiast otwierać mailto
// (mailto bez ustawionego programu pocztowego nic nie robi). Komunikat przy przycisku, w regionie aria-live; znika po 2 s.
// Bez JS zostaje zwykły link mailto.
export function initMailCopy() {
  const tip = document.createElement('div');
  tip.className = 'copied';
  tip.setAttribute('role', 'status');
  tip.setAttribute('aria-live', 'polite');
  (document.querySelector('main') ?? document.body).append(tip);
  let timer;
  document.addEventListener('click', async (e) => {
    const a = e.target.closest('[data-mail]');
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    await copy(EMAIL);
    const r = a.getBoundingClientRect(), up = r.bottom > innerHeight - 64; // przy dolnej krawędzi: nad przyciskiem
    tip.textContent = ''; // ten sam tekst drugi raz: czytnik i tak go ogłosi
    tip.classList.toggle('is-up', up);
    tip.style.left = `${r.left + r.width / 2}px`;
    tip.style.top = `${up ? r.top - 10 : r.bottom + 10}px`;
    requestAnimationFrame(() => {
      tip.textContent = document.documentElement.lang === 'pl' ? 'E-mail skopiowany' : 'Email copied';
      tip.classList.add('is-on');
    });
    clearTimeout(timer);
    timer = setTimeout(() => tip.classList.remove('is-on'), 2000);
  });
}

// Schowek: Clipboard API, a bez HTTPS lub bez uprawnień ukryte pole i execCommand('copy').
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return; } catch {}
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.setAttribute('aria-hidden', 'true');
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.append(ta);
  ta.select();
  try { document.execCommand('copy'); } catch {}
  ta.remove();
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
