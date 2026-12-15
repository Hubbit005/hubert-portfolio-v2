# Zadanie 19: domena hubertskonieczny.pl i przyciski kontaktu

Data: 15.12.2026. Zadanie małe: tylko zmiany w treści i znacznikach. Bez nowych bibliotek, bez zmian w animacjach, bez testów Lighthouse. Na koniec jedno sprawdzenie Playwrightem (1440×900 i 390×844, EN i PL) i konsola bez błędów.

Model i wysiłek: Sonnet 5.5, effort Medium.

## Kontekst

Strona przechodzi z `https://hubbit005.github.io/hubert-portfolio-v2/` na własną domenę **`https://hubertskonieczny.pl/`** (strona w katalogu głównym domeny). Hubert ustawia domenę w GitHub Pages sam, w Settings → Pages. **Nie dodawaj pliku `CNAME`**: GitHub utworzy go sam po ustawieniu domeny w panelu.

Nowy adres e-mail do kontaktu: **`kontakt@hubertskonieczny.pl`**. Stary Gmail (`hubert.austria2025@gmail.com`) ma zniknąć ze strony w całości.

LinkedIn zostaje bez zmian: `https://www.linkedin.com/in/hubert-j%C3%B3zef-skonieczny-50436544a/`.

## 1. Adres e-mail

- `index.html`: każdy `mailto:` i każdy widoczny tekst z Gmailem zamień na `kontakt@hubertskonieczny.pl`.
- `js/i18n.js`: stała `MAIL` oraz klucz i wartość tłumaczenia akapitu „If you want to work together…”. Klucz EN musi dalej pasować 1:1 do tekstu w `index.html`, inaczej tłumaczenie PL przestanie działać.
- `mailto:` dostaje temat: `?subject=Strona%20internetowa` (ten sam w EN i PL).
- Sprawdź `grep -rn "austria2025" .` poza `prompts/` i `docs/`. Wynik ma być pusty.

## 2. Przyciski kontaktu w sekcji My Story

Pod ostatnim akapitem sekcji `#story` dodaj dwa przyciski obok siebie:

| EN | PL | Cel |
|---|---|---|
| Email me | Napisz do mnie | `mailto:kontakt@hubertskonieczny.pl?subject=Strona%20internetowa` |
| LinkedIn | LinkedIn | profil LinkedIn, `target="_blank" rel="noopener"` |

Wygląd: mega-minimalistyczny, zgodny z resztą strony. Tekst w kolorze beżu `#ECE6DC`, cienka obwódka, bez wypełnienia, zaokrąglenie jak przy innych elementach strony. Najechanie: delikatne podświetlenie w kolorach kryształu (tokeny `--light-*`), tylko `opacity`/`transform`/`box-shadow`. Kolory tylko z `css/tokens.css`. Cel kliknięcia min. 44 px, widoczny focus z klawiatury. Na telefonie przyciski mogą przejść jeden pod drugi. Bez numeracji i ikon.

Tekst przycisków przez `js/i18n.js` jak reszta tekstów PL.

Sekcja Socials (`#socials`) zostaje jak jest: LINKEDIN, INSTAGRAM, MAIL (MAIL z nowym adresem).

## 3. Adresy strony

Zamień `https://hubbit005.github.io/hubert-portfolio-v2/` na `https://hubertskonieczny.pl/` w:

- `index.html` i wszystkich `work/*.html`: `link rel="canonical"`, `og:url`, `og:image`.
- `sitemap.xml` (daty `lastmod` ustaw na 2026-12-15) i `robots.txt`.
- `404.html`: `<base href="/hubert-portfolio-v2/">` zamień na `<base href="/">`.

Sprawdź `grep -rn "hubbit005.github.io\|/hubert-portfolio-v2/" .` poza `prompts/`, `docs/` i `CLAUDE.md`. Wynik ma być pusty.

Ścieżki do plików w stronie (CSS, JS, obrazy) są względne i działają w katalogu głównym domeny. Nie zmieniaj ich.

## 4. CLAUDE.md

W `CLAUDE.md` zmień linię „Adres:” na `https://hubertskonieczny.pl/ (wcześniej hubbit005.github.io/hubert-portfolio-v2)`.

## Zakończenie

Podbij `?v=` na `20261215`. Jeden commit po polsku: „Domena hubertskonieczny.pl i przyciski kontaktu”. Push i pull request do `main`.

**Hubert scala PR dopiero po ustawieniu domeny w Settings → Pages.** Napisz to w opisie PR.
