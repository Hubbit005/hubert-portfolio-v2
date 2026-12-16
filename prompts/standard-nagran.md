# Standard nagrań materiałów do podstron projektów

Obowiązuje od zadania 20 (POZIOM) dla każdego kolejnego projektu, także Noctelle (zadanie 21).
Wzorcowy skrypt nagrywania: deterministyczny, klatka po klatce (opis poniżej). Surowe klatki trzymaj poza repo.

## 1. Kadr = proporcje karty

- Nagrywaj w viewporcie o dokładnie tych samych proporcjach co karta, na której materiał trafi na stronę.
  - `card--w` (szeroka, 1850×1040): viewport **1480×832, DPR 1,25** (wynik 1850×1040 bez skalowania) albo 1850×1040, DPR 1.
  - `card--p` (pionowa, 1350×2080) i `card--n` (wąska, 1040×2080): zrzuty statyczne w podanym rozmiarze docelowym.
- Na karcie widać całą stronę od krawędzi do krawędzi, razem z nawigacją, logo i przyciskami. Nic nie może być ucięte.
- Karty z nagraniem całej strony mają klasę `card--static`: bez parallaxu i bez `object-fit: cover`, który przycina treść.

## 2. Ruch bez drgań: nagrywanie deterministyczne

- Nigdy nie nagrywaj ekranu w czasie rzeczywistym (`recordVideo`, screencast). Tylko klatka po klatce, potem złożenie wideo.
- Czas wirtualny: `page.clock.install()` przed wejściem na stronę. Każda klatka to `clock.runFor(1000 / 60)`.
- Animacje CSS: `Animation.setPlaybackRate(0)` przez CDP, potem w każdej klatce `Animation.seekAnimations` na czas wirtualny. Wideo osadzone w stronie: pauza i ręczne przesuwanie `currentTime` o długość klatki.
- Przewijanie: Lenis nie dostaje kółka. Strona przewijana `window.scrollTo` o wyliczoną pozycję na klatkę (Lenis tylko się synchronizuje).
- Krzywa przewijania: ease-in-out (np. `0,5 − cos(π·t)/2`), prędkość zero na początku i na końcu, bez szarpnięć. Na początku i końcu krótki postój (0,5–1 s).
- Interakcje (np. suwak przed/po): ruch myszy wyliczany na klatkę tą samą krzywą. Kursor nie trafia na klatki.
- Złożenie: `ffmpeg -framerate 60`, H.264 High, `yuv420p`, `+faststart`, bez dźwięku. Długość 6–10 s.
- Kontrola przed użyciem: dla każdej klatki zapisz `scrollY` i pozycję kilku elementów. Pozycje muszą zmieniać się monotonicznie (bez cofania), bez skoków między klatkami. Obejrzyj początek, środek i koniec.

## 3. Zrzuty z telefonu

- Viewport 390×844, DPR 3, `isMobile`, `hasTouch`.
- Cały ekran wypełniony treścią, bez pustych pasów u dołu: wybieraj miejsca w środku strony (porównanie przed/po, proces, „O nas”), a nie ekran, na którym panel kończy się nad dolną krawędzią.
- Ten sam warunek dotyczy otwartych paneli i formularzy.
- Na kartę `card--p`: ekran telefonu z zaokrąglonymi rogami, wyśrodkowany na jednolitym tle w kolorze z palety projektu.

## 4. Treść na nagraniach

- Bez numeru telefonu, adresu i nazwiska właściciela. Elementy, które je pokazują (np. pasek „Zadzwoń”), ukryj na czas nagrania albo wybierz inny kadr.
- Bez danych osobowych i bez treści, których nie ma w demo.

## 5. Pliki w repo

- Tylko skompresowane wersje w `assets/img/<projekt>/` i `assets/video/<projekt>/`.
- Wideo: `NN-nazwa-1850.mp4` (desktop) i `NN-nazwa-960.mp4` (telefon), plakat `NN-nazwa-poster.webp` (1850) i `-poster-sm.webp` (960).
- Obrazy: `-2x`, `-1x`, `-sm` w szerokościach jak w Casanovie i POZIOM.
- Po podmianie pliku o tej samej nazwie dopisz `?v=RRRRMMDD` do adresów obrazów w HTML.
