# Mirrorline Studio · concept site

I designed and built Mirrorline Studio as an immersive one-page site for a fictional premium detailing studio: ceramic coatings, paint protection film and paint correction. The idea is that every section behaves like a tool from the studio itself: an inspection lamp, a before/after correction split, water beading on a coating, film peeling off a panel. The brand, prices, address and all other details are invented.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the build
```

The build uses relative paths (`base: './'`), so `dist/` works from any folder, including a GitHub Pages subpath.

## Sections

| # | Section | What it does |
|---|---|---|
| 1 | Loader | A horizontal LED strip runs across the dark screen, the screen splits open along it, the studio lights flicker on. |
| 2 | Hero | The cursor is an inspection lamp: a round window that shows a brighter, glossier copy of the photo under it. On touch screens a finger lights it. "Paint, perfected." with a mirrored reflection. |
| 3 | Paint correction | Before/after split on a macro of the paint. The "before" side is drawn in code on top of the same image: swirl marks concentric to the lamp's reflection, buffer holograms, stray scratches and haze. |
| 4 | Ceramic | Canvas water simulation. Drops run away from the cursor, merge when they touch (area is conserved), and once heavy enough they slide off the panel. Fewer drops on phones. |
| 5 | PPF | Pinned on scroll. The film peels back from the top corner of the panel, the flap folds over with a lit edge, and the clean paint underneath shows. The film side carries the chips it took. Three benefits come in as it peels. |
| 6 | Packages | Three cards (Gloss 1 900 zł, Ceramic 3 900 zł, Full Shield 9 500 zł). Hover tilts the card in 3D and slides a glare across it. The card button preselects the package in the form. |
| 7 | Process | Four steps on a horizontal track driven by vertical scroll: inspection → correction → protection → handover. |
| 8 | Book an inspection | Form with no backend: it validates and says clearly that nothing was sent. Footer with a fictional address in Gorzów Wlkp., opening hours and "Concept project — fictional brand". |

Across the page: custom cursor (a ring that grows over anything clickable), magnetic buttons, Lenis smooth scroll, words that rise into place, LED-line dividers, a nav that hides on the way down.

## Photos

The page needs two photos. Until they exist it draws its own placeholders in code, in the same 16:9 frame, so it looks finished without them.

Drop the files here and restart `npm run dev` (or run `npm run build` again):

- `public/img/hero.webp`
- `public/img/paint-macro.webp`

Export both as WebP, 2560 × 1440, quality around 80.

### Prompt: hero

> Cinematic photograph of a low, sleek modern sports coupe in profile, parked in a dark, minimal detailing studio at night. Glossy black paint. Rows of long horizontal LED light strips on the ceiling and two vertical LED strips on the walls, cool white light, reflected as long crisp lines along the car's shoulder, roof and doors. Near-black background, soft graphite floor with a faint mirror reflection of the car. Car slightly right of centre with empty dark space on the left for headline text. Low camera at wheel height, 35 mm lens, deep shadows, high contrast, premium automotive advertising look. No logos, no badges, no number plates, no people, no text. 16:9.

### Prompt: paint macro

> Extreme macro photograph of deep black metallic car paint under a single handheld inspection lamp. The lamp shows as a bright round hotspot slightly right of centre and above the middle, with a smooth falloff into black. Fine metallic flake visible around the hotspot, a long cool white LED strip reflected as a thin line across the lower part of the frame. Perfectly smooth, mirror-like clear coat, no scratches, no swirls, no dust. Shallow depth of field, studio lighting, no text, no logos. 16:9.

Keep the lamp hotspot near the same spot (about 62 % across, 42 % down): the "before" swirls are drawn around that point, so they line up with the light.

## Decisions I made along the way

- **No Three.js.** None of the effects needed real 3D. The lamp, the split and the peel are layered images moved with transforms; the water is a 2D canvas. That keeps the bundle small (about 60 kB of JS gzipped, mostly GSAP).
- **Motion budget.** The lamp, the before/after split, the card tilt and glare, and the horizontal track move only with `transform` and `opacity`. The PPF peel is the one exception: the film is cut with `clip-path` and the flap is an SVG polygon, because that is what the effect is. Canvas loops run only while their section is on screen and stop when the tab is hidden.
- **Placeholders are switched at build time.** `vite.config.js` checks whether the photos exist and sets `__HAS_HERO__` / `__HAS_MACRO__`, so a missing file never causes a 404.
- **Fonts.** Panchang and Satoshi load from the Fontshare CDN (their licence is free for commercial use, and Fontshare serves them). JetBrains Mono is bundled from npm.
- **Touch.** On phones the lamp lights where a finger touches the hero and fades after you let go; the before/after split follows a horizontal drag (vertical swipes still scroll) or a tap; drops react to touch. There is no custom cursor and no tilt on touch screens.
- **Reduced motion.** With `prefers-reduced-motion: reduce` there is no loader, no smooth scroll, no pinning (process steps stack vertically, the film sits half-peeled), the water is a still frame and nothing animates on entry. The lamp and the split still follow the pointer, without inertia.
- **Fictional details.** Address "ul. Lakiernicza 7, 66-400 Gorzów Wielkopolski" is invented, the email uses the reserved `.example` domain and the phone number is a dummy.

## Fonts and libraries

| Name | Use | Licence |
|---|---|---|
| [Panchang](https://www.fontshare.com/fonts/panchang) (Indian Type Foundry, via Fontshare) | Headlines | ITF Free Font License, free for personal and commercial use |
| [Satoshi](https://www.fontshare.com/fonts/satoshi) (Indian Type Foundry, via Fontshare) | Body text | ITF Free Font License, free for personal and commercial use |
| [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (via `@fontsource/jetbrains-mono`) | Prices, specs, labels | SIL Open Font License 1.1 |
| [GSAP](https://gsap.com) + ScrollTrigger | Timelines, scroll-linked motion, pinning | GSAP Standard License, free for commercial use |
| [Lenis](https://github.com/darkroomengineering/lenis) | Smooth scroll | MIT |
| [Vite](https://vite.dev) | Dev server and build | MIT |
