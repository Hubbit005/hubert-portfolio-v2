# Zadanie 20: nagłówek My Story, adres e-mail, projekt POZIOM

Repo `Hubbit005/hubert-portfolio-v2`, nowa gałąź od `main` (PR nr 27 jest scalony). Obowiązuje `CLAUDE.md`: Ponytail, Graphify, wersja `?v=RRRRMMDD`, zrzuty Playwrightem 1440×900 i 390×844, konsola bez błędów. Ten tekst zapisz jako `prompts/20-mystory-poziom-mail.md` i zrób z niego pierwszy commit. Jeden punkt = jeden commit, na końcu pull request do `main`.

## 1. Nagłówek My Story (błąd)

Stan: na ekranie 1920×1080 (Chrome) lista specjalizacji w `.story__title` (10 pozycji z glifów, `--gh: 46`) zajmuje 6 wierszy. Wiersze nachodzą na siebie (`.story__title .g svg { margin-bottom: ... * -.1 }`), a dwa górne wiersze wychodzą ponad ekran w czasie postoju sekcji (przewijanie wysokiej sekcji w `js/main.js`).

Cel: przy wejściu w sekcję widać cały nagłówek i pierwszy akapit. Wiersze się nie dotykają. Treść, font i efekt rozszczepienia koloru bez zmian.
- Zmniejsz `--gh`, tak żeby nagłówek miał najwyżej 4 wiersze na 1440 i 1920 px (orientacyjnie 30–34).
- Odstęp między wierszami dodatni: co najmniej 0,15 wysokości glifu.
- Sprawdź, czy przewijanie w czasie postoju zaczyna się od górnej krawędzi nagłówka, a nie od środka sekcji.
- Telefon 390 px: popraw tylko, jeśli ma ten sam problem.
- Kontrola: zrzuty 1440×900, 1920×1080 i 390×844 w momencie wejścia w sekcję.

## 2. Adres e-mail

W `js/contact.js` ustaw `EMAIL = 'kontakt@hubertskonieczny.pl'`. Grepem upewnij się, że stary adres gmail nie występuje nigdzie: `index.html`, `js/i18n.js`, `404.html`, `work/*.html`, meta.

## 3. Projekt POZIOM

Nowa podstrona `work/poziom.html` zbudowana tak samo jak `work/casanova.html`: panel z tytułem z glifów, opis, CLIENT i SCOPE, taśma kart (te same klasy `card--w/--p/--n/--s`, `srcset`, plakaty wideo, `data-src`, `loading="lazy"`). Wersja PL w `js/i18n.js`.

**Źródło materiałów:** publiczne repo `Hubbit005/poziom-demo` (Vite + React). Sklonuj je poza repo portfolio, `npm ci`, `npm run build`, `npm run preview`, i nagraj materiał Playwrightem. Do repo portfolio trafiają tylko skompresowane pliki w `assets/img/poziom/` i `assets/video/poziom/`, w tych samych rozmiarach i formatach co Casanova (sm, 1x, 2x; wideo w wersji desktop i lżejszej mobile, z plakatem).

**Karty (6–7), kolejność:**
1. Hero: wideo przewijania od hero do sekcji „O nas” (szerokie).
2. Hero na telefonie 390×844 (pionowe).
3. Porównanie przed/po (`BeforeAfter`): krótkie wideo przeciągania suwaka (szerokie).
4. Typografia i kolory demo (wąska karta statyczna, jak `03-typografia` w Casanovie).
5. Proces i timelapse (`Process`, `TimelapseGuide`): wideo przewijania (szerokie).
6. Formularz wyceny (`QuoteDrawer`) otwarty na telefonie (pionowe).
7. Stopka z kontaktem albo pasek mobilny (opcjonalnie).
Wideo: 6–10 s, bez kursora, 60 kl./s przy nagrywaniu, płynne przewijanie (Lenis w demo zostaje włączony).

**Teksty (EN, PL w i18n):**
- Tytuł: `POZIOM` w jednym wierszu z glifów.
- Opis: „I designed and built a website concept for POZIOM, a bathroom renovation and finishing company in Gorzów Wielkopolski. The site shows finished bathrooms before and after, explains the process step by step and leads visitors to a quick quote form. It works on phone, tablet and desktop.”
- CLIENT: `// POZIOM, Gorzów Wlkp.` SCOPE: `// Concept, design, code`.
- Bez telefonu, adresu i nazwiska właściciela. Bez liczb i wyników.

**Lista prac na stronie głównej:** dodaj pozycję `POZIOM // RENOVATION WEBSITE` jako czwartą (po Casanovie), z `data-img` z karty hero. Sprawdź, jak `data-face` mapuje się na ściany kryształu, i nadaj kolejną wolną wartość. Link „CLOSE” na podstronie wraca do `../index.html?w=poziom#works`. Dopisz podstronę do `sitemap.xml`.

**Kontrola:** zrzuty podstrony 1440×900 i 390×844, Lighthouse mobile strony głównej przed i po (wynik nie może spaść), konsola bez błędów, reduced motion w kodzie.

## Raport na koniec (po polsku, krótko)
Co zrobione, link do PR, wynik Lighthouse przed i po, czego nie udało się zrobić.
