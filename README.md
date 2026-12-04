# Cloudbreak Aviation

Landing page and 404 page for **Cloudbreak Aviation** — a static site (HTML + CSS + vanilla JS) animated with [GSAP 3](https://gsap.com/) and ScrollTrigger (loaded from cdnjs).

## Run locally

Any static server works, for example:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Then open http://localhost:8080 (and http://localhost:8080/404.html for the not-found page).

## Structure

```
index.html            page markup
404.html              self-contained not-found page
css/                  one stylesheet per block (base, mask, loader, header, mobile-menu, hero, services, about, slider, footer)
js/                   one module per feature, classic scripts loaded in order (they share top-level const/let)
assets/images/        jet, wordmark, heart, slider photos, sky plate
assets/images/clouds/ 8 cloud pieces cut out of the original photo for the endless cloud renderer
```

## Animations

| Block | File | What it does |
|---|---|---|
| Preloader | `js/preloader.js` | “Cloudbreak” and “Aviation” come into focus and split apart, revealing the tagline; mobile — a plain blur fade-in |
| Hero sky | `js/clouds.js` | the sky plate never moves; clouds are generated endlessly on a canvas from real photo pieces, born off-screen and drifting along the jet's axis (`ANG = 30`) in depth layers |
| Jet | `js/plane.js` | calm flight: slow banking, rise and fall, a long glide forward and back, slight mouse parallax |
| Hero → Services | `js/stage.js` | ZRK-style stepped mask on scroll: columns grow, cover, rush up and out, then content cascades in |
| Header | `js/header.js` | transparent; white over photos, ink over ivory |
| Mobile menu | `js/mobile-menu.js` | full-screen panel blurring the page; items come into focus one by one |
| Page jumps | `js/nav.js` | nav links cover the screen with the stepped mask, jump, then uncover |
| About heading | `js/about.js` | letters fill from light to ink behind a slanted front, all lines at once (CoMinVi style) |
| Quote slider | `js/slider.js` | deck: both cards shrink, the top one flies off, the one below grows back; auto-advance every 6000 ms, word-by-word quote reveal |
| Footer | `js/footer.js` | wordmark comes into focus from blur when the footer enters the view |

`prefers-reduced-motion` (or GSAP failing to load) switches the page to a static, fully readable version.

## Content to replace before launch

- About section label and copy (`S.01 / About Cloudbreak`, the paragraph under the heading)
- First slider quote (`js/slider.js` → `slides`)
- 404 links point to `/` — adjust if the site lives in a sub-folder
