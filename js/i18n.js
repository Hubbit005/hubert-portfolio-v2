// Dwie wersje językowe (EN domyślnie, PL). Teksty polskie w słowniku: klucz = tekst angielski z HTML.
// Przełącznik EN / PL w lewym górnym rogu. Wybór zapamiętany w localStorage.
import { loadGlyphs, glyphNodes } from './glyphs.js?v=20261218';
import { EMAIL, PHONE } from './contact.js?v=20261218';

const MAIL = `<a href="mailto:${EMAIL}" data-mail="text">`;
const IG = '<a href="https://www.instagram.com/jzf_designe/" target="_blank" rel="noopener">';
const LI = '<a href="https://www.linkedin.com/in/hubert-j%C3%B3zef-skonieczny-50436544a/" target="_blank" rel="noopener">';
const PL = {
  // napisy z glifów (font demo nie ma polskich liter, więc słowa bez ogonków)
  'SELECTED': 'WYBRANE', 'WORKS': 'PRACE', 'SERVICES': 'OFERTA', 'My story': 'O mnie', 'SOCIALS': 'KONTAKT', 'CLOSE': 'ZAMKNIJ',
  // hero
  'A Poland-based web designer building immersive, AI-powered websites <br>for brands that want to be remembered.':
    'Web designer z Polski. Tworzę immersyjne strony z AI <br>dla marek, które chcą zostać zapamiętane.',
  // kontakt: przyciski pod hero, telefon obok przełącznika języka
  'Email me': 'Napisz do mnie', 'Phone': 'Telefon', 'Call': 'Zadzwoń', [`Call ${PHONE}`]: `Zadzwoń: ${PHONE}`,
  // lista prac
  '// WEBSITE + MOTION': '// STRONA + ANIMACJE',
  '// MARKETING + VIDEO': '// MARKETING + WIDEO', '// BARBERSHOP WEBSITE': '// STRONA BARBERSHOPU', '// RENOVATION WEBSITE': '// STRONA FIRMY REMONTOWEJ',
  // usługi
  'WEBSITES': 'STRONY INTERNETOWE', 'Design and code, from the first sketch to launch.': 'Projekt i kod, od pierwszego szkicu do startu.',
  '3D &amp; MOTION WEBSITES': 'STRONY 3D I ANIMACJE', '3D effects, scroll animations and interactive elements.': 'Efekty 3D, animacje na scrollu i interaktywne elementy.',
  'WEBSITE CARE': 'OPIEKA NAD STRONĄ', 'Hosting, domain, backups and small monthly updates.': 'Hosting, domena, kopie zapasowe i drobne zmiany co miesiąc.',
  'SOCIAL MEDIA': 'SOCIAL MEDIA', 'Instagram posts, reels and animated ads.': 'Posty na Instagram, rolki i reklamy z animacją.',
  'BUSINESS CARDS': 'WIZYTÓWKI', 'Print-ready business cards, consistent with the brand.': 'Wizytówki gotowe do druku, spójne z marką.',
  'BROCHURES': 'BROSZURY', 'Brochures and flyers designed for print.': 'Broszury i ulotki zaprojektowane do druku.',
  // o mnie (nagłówek z glifów bez polskich liter)
  'WEB DESIGN, 3D WEBSITES, WEBGL, UI/UX, AI VIDEO, MOTION ADS, 3D MODELS, POSTERS, BUSINESS CARDS':
    'WEB DESIGN, STRONY 3D, WEBGL, UI/UX, WIDEO AI, REKLAMY MOTION, MODELE 3D, PLAKATY, WIZYTOWKI',
  "I'm a <b>web designer</b>. For almost a year I've been <b>designing and building websites for small businesses</b>, including sites with <b>animation and 3D effects</b>. I work as a <b>freelancer</b> and study at the same time.":
    'Jestem <b>web designerem</b>. Od niespełna roku <b>projektuję i buduję strony internetowe dla małych firm</b>, w tym strony z <b>animacją i efektami 3D</b>. Pracuję jako <b>freelancer</b> i równolegle studiuję.',
  'My first projects were for businesses I work with. For <b>Basko Clean</b>, a cleaning company in Szczecin, I designed and built the website and I create their social media content and ads. For the <b>KSK Pretor</b> shooting range I prepared a marketing plan, promotional videos and a 3D model.':
    'Pierwsze realizacje zrobiłem dla firm, z którymi współpracuję. Dla <b>Basko Clean</b>, firmy sprzątającej ze Szczecina, zaprojektowałem i zbudowałem stronę oraz przygotowuję treści do social mediów i reklamy. Dla strzelnicy <b>KSK Pretor</b> przygotowałem plan marketingowy, filmy promocyjne i model 3D.',
  'The other projects in my portfolio are <b>concepts</b>: <b>Casanova</b> (barbershop), <b>POZIOM</b> (interior finishing company) and <b>Noctelle</b> (jewellery brand). I build them to test new solutions before I offer them to clients.':
    'Pozostałe projekty w portfolio to <b>koncepty</b>: <b>Casanova</b> (barbershop), <b>POZIOM</b> (firma wykończeniowa) i <b>Noctelle</b> (marka biżuterii). Robię je, żeby sprawdzać nowe rozwiązania, zanim zaproponuję je klientom.',
  'I work daily in <b>Claude Code, Three.js, WebGL, GSAP, Higgsfield, Figma and Penpot</b>. I keep testing new tools and use the ones that prove themselves in projects.':
    'Na co dzień pracuję w <b>Claude Code, Three.js, WebGL, GSAP, Higgsfield, Figmie i Penpocie</b>. Nowe narzędzia testuję na bieżąco i do projektów biorę te, które się sprawdzają.',
  'What you get: <b>one person from the first sketch to launch</b>. Design, copy, code and deployment, with one point of contact throughout.':
    'Co dostajesz: <b>jedną osobę od pierwszego szkicu do startu strony</b>. Projekt, teksty, kod i wdrożenie, a przez cały projekt jeden kontakt.',
  [`If you'd like to work together, <b>write to me</b> at ${MAIL}${EMAIL}</a> or find me on ${IG}Instagram</a> and ${LI}LinkedIn</a>.`]:
    `Jeśli chcesz współpracować, <b>napisz do mnie</b> na ${MAIL}${EMAIL}</a> albo znajdź mnie na ${IG}Instagramie</a> i ${LI}LinkedInie</a>.`,
  // strony projektów
  'I designed and built the website for an industrial cleaning company from Szczecin, and I keep it up to date. I also created its visual system and a motion-graphic ad for Instagram.':
    'Zaprojektowałem i zbudowałem stronę firmy sprzątania przemysłowego ze Szczecina i dbam o jej aktualność. Stworzyłem też jej system wizualny i animowaną reklamę na Instagram.',
  'A shooting range and event venue in Racław near Gorzów. I worked on its marketing, digital tools and growth in Germany. I made promotional films and graphics.':
    'Strzelnica i miejsce eventów w Racławiu pod Gorzowem. Odpowiadałem za marketing, narzędzia cyfrowe i rozwój na rynku niemieckim. Przygotowałem filmy oraz grafiki promocyjne.',
  'I designed and built a website concept for Casanova Barbershop in Gorzów Wielkopolski. The site takes visitors from the salon\'s atmosphere straight to Booksy booking and works on phone, tablet and desktop.':
    'Zaprojektowałem i zbudowałem koncept strony dla barbershopu Casanova w Gorzowie Wielkopolskim. Strona prowadzi klienta od klimatu salonu do rezerwacji przez Booksy i działa na telefonie, tablecie i komputerze.',
  '// Concept, design, code': '// Koncept, projekt, kod',
  'I designed and built a website concept for POZIOM, a bathroom renovation and finishing company in Gorzów Wielkopolski. The site shows finished bathrooms before and after, explains the process step by step and leads visitors to a quick quote form. It works on phone, tablet and desktop.':
    'Zaprojektowałem i zbudowałem koncept strony dla POZIOM, firmy remontowo-wykończeniowej z Gorzowa Wielkopolskiego. Strona pokazuje gotowe łazienki przed i po, krok po kroku wyjaśnia przebieg prac i prowadzi do krótkiego formularza wyceny. Działa na telefonie, tablecie i komputerze.',
  'POZIOM homepage hero scrolling into the About section': 'Hero strony głównej POZIOM przewijane do sekcji „O firmie”',
  'Before and after slider halfway on a phone': 'Suwak przed i po w połowie, na telefonie',
  'Before and after slider dragged across a renovated bathroom': 'Suwak przed i po przeciągany po wyremontowanej łazience',
  'Typography and colours: Syncopate, Lexend and the level yellow': 'Typografia i kolory: Syncopate, Lexend i żółć poziomicy',
  'Services and the five-step process with a filling level line': 'Usługi i przebieg prac krok po kroku z wypełniającą się linią',
  'Quote form open on a phone': 'Formularz wyceny otwarty na telefonie',
  'CLIENT': 'KLIENT', 'SCOPE': 'ZAKRES', 'STACK': 'NARZĘDZIA',
  '// Basko Clean, B2B industrial cleaning': '// Basko Clean, sprzątanie przemysłowe B2B',
  '// KSK Pretor, shooting range and events': '// KSK Pretor, strzelnica i eventy',
  '// Design, code, video, social media': '// Projekt, kod, wideo, social media',
  '// Strategy, marketing, video, 3D': '// Strategia, marketing, wideo, 3D',
  // opisy obrazów i wideo na stronie Casanovy (alt / aria-label)
  'Casanova Nº1 Barber perfume bottle on the product page': 'Flakon perfum Casanova Nº1 Barber na stronie produktu',
  'Casanova homepage hero scrolling into the salon picker': 'Hero strony głównej Casanovy przewijane do wyboru salonu',
  'Typography: Bodoni Moda and Inter': 'Typografia: Bodoni Moda i Inter',
  'Casanova perfume collection, three bottles on marble plinths': 'Kolekcja perfum Casanova, trzy flakony na marmurowych postumentach',
  'Fragrance notes for Nº1 Barber': 'Nuty zapachowe Nº1 Barber',
  'Gift voucher: haircut plus Nº1': 'Bon podarunkowy: strzyżenie i Nº1',
  'About page: Barbershop headline, salons and the barbers section': 'Strona O nas: nagłówek Barbershop, salony i sekcja barberów',
  'Casanova Nº2 Noir bottle above its plinth': 'Flakon Casanova Nº2 Noir nad postumentem',
  'Reviews page: layout draft with content placeholders next to the final version': 'Podstrona opinii: szkic układu z miejscami na treść obok wersji finalnej',
  'Barber illustrations used on the services page': 'Ilustracje barberów ze strony usług',
  'Salon picker with ratings and opening hours': 'Wybór salonu z ocenami i godzinami otwarcia',
  'Services page with illustrations appearing on hover': 'Strona usług z ilustracjami, które pojawiają się po najechaniu',
  'Casanova colour palette and wordmark': 'Paleta kolorów i logotyp Casanovy',
  'Hairstyle finder in three steps': 'Dobór fryzury w trzech krokach',
  // opisy obrazów i wideo na stronie Basko Clean
  'Basko Clean homepage hero with the free quote form': 'Hero strony głównej Basko Clean z formularzem darmowej wyceny',
  'Basko Clean promo reel': 'Rolka promocyjna Basko Clean',
  'Services carousel': 'Karuzela usług',
  'Basko Clean mascot logo': 'Logo Basko Clean z maskotką',
  'Instagram highlight icons': 'Ikony wyróżnionych relacji na Instagramie',
  'Before and after slider on the website': 'Suwak przed i po na stronie',
  'Instagram post: roof drain before and after': 'Post na Instagramie: odpływ dachowy przed i po',
  'Instagram highlight stories: services, before/after, quote steps': 'Wyróżnione relacje na Instagramie: usługi, przed/po, kroki wyceny',
  'Animated story: what the client gets': 'Animowana relacja: co dostaje klient',
  'Clients section with the foam mountain': 'Sekcja klientów z górą piany',
  'How we work, step by step': 'Jak pracujemy, krok po kroku',
  'Benefits and key numbers': 'Korzyści i najważniejsze liczby',
  'Mobile version, three screens': 'Wersja mobilna, trzy ekrany',
  'Story: quote in 24 hours': 'Relacja: kosztorys w 24 godziny',  // opisy obrazów i wideo na stronie KSK Pretor
  'KSK Pretor promo film for the German market': 'Film promocyjny KSK Pretor na rynek niemiecki',
  'Reel: how to get a firearms licence in five steps': 'Rolka: jak zdobyć pozwolenie na broń w pięciu krokach',
  'Shooting packages, German and Polish versions': 'Pakiety strzeleckie, wersja niemiecka i polska',
  'KSK Pretor logo': 'Logo KSK Pretor',
  'MG42 history carousel': 'Karuzela o historii MG42',
  'Instructor with a participant on the range': 'Instruktor z uczestnikiem na strzelnicy',
  'Instagram post: first time at a shooting range': 'Post na Instagramie: pierwszy raz na strzelnicy',
  'Four Instagram stories': 'Cztery relacje na Instagramie',
  'Vertical logo outro for reels': 'Pionowe zakończenie z logo do rolek',
  'German market entry plan, selected pages': 'Plan wejścia na rynek niemiecki, wybrane strony',
  'Event hall': 'Sala eventowa',
  'Pistol wall': 'Ściana z pistoletami',
  'Group briefing before shooting': 'Odprawa grupy przed strzelaniem',
  'Story: new week, pick your weapon': 'Relacja: nowy tydzień, wybierz broń',
};

const SEL = '.hero__sub, .btn__t, .phone__call, .works__list span, .services__list b, .services__list span, .story__text p, .panel__desc, .panel__meta dt, .panel__meta dd, [data-glyph]';
const store = { get: () => { try { return localStorage.getItem('lang'); } catch { return null; } }, set: (v) => { try { localStorage.setItem('lang', v); } catch {} } };
let lang = store.get() || 'en';

function apply(base) {
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll(SEL)) {
    if (el.dataset.en === undefined) el.dataset.en = el.hasAttribute('data-glyph') ? el.textContent.trim() : el.innerHTML.trim();
    const t = lang === 'pl' ? PL[el.dataset.en] ?? el.dataset.en : el.dataset.en;
    if (el.dataset.cur === t) continue; // bez zmiany (np. imię w hero, które żyje też w scenie WebGL)
    el.dataset.cur = t;
    if (el.hasAttribute('data-glyph')) {
      if (el.querySelector('svg')) loadGlyphs(base).then((f) => el.replaceChildren(...glyphNodes(f, t.toUpperCase(), el)));
      else el.textContent = t;
    } else el.innerHTML = t;
  }
  // opisy obrazów i wideo w panelach: ten sam słownik, tekst angielski zapamiętany w data-en
  for (const el of document.querySelectorAll('.card img, .card video[aria-label]')) {
    const a = el.tagName === 'IMG' ? 'alt' : 'aria-label';
    el.dataset.en ??= el.getAttribute(a);
    el.setAttribute(a, lang === 'pl' ? PL[el.dataset.en] ?? el.dataset.en : el.dataset.en);
  }
  for (const el of document.querySelectorAll('[data-i18n-label]')) {
    el.dataset.enLabel ??= el.getAttribute('aria-label');
    el.setAttribute('aria-label', lang === 'pl' ? PL[el.dataset.enLabel] ?? el.dataset.enLabel : el.dataset.enLabel);
  }
  for (const b of document.querySelectorAll('.lang button')) b.setAttribute('aria-pressed', b.dataset.l === lang);
}

// Wywołać przed renderGlyphs: ustawia teksty i dokłada przełącznik.
export function initLang(base = '') {
  const nav = document.createElement('nav'); // punkt orientacyjny: przełącznik nie wisi poza regionami (axe: region)
  nav.className = 'lang';
  nav.setAttribute('aria-label', 'Language');
  nav.innerHTML = '<button type="button" data-l="en">EN</button><span aria-hidden="true">/</span><button type="button" data-l="pl">PL</button>';
  nav.addEventListener('click', (e) => {
    const l = e.target.closest('button')?.dataset.l;
    if (!l || l === lang) return;
    lang = l; store.set(l); apply(base);
  });
  const bar = document.querySelector('.topbar'); // strona główna: pasek z telefonem (js/contact.js)
  bar ? bar.prepend(nav) : document.body.append(nav);
  apply(base);
}
