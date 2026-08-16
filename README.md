# SOLARA

Leave ordinary behind.

SOLARA is a fictional five-star luxury resort and private villa destination on a
tropical island. This repository holds the foundation of its website: a minimal
luxury navigation and a full-screen cinematic hero.

## Stack

- React 19
- Vite 6
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- Cormorant Garamond (serif) + Inter (sans) from Google Fonts

## Getting started

```bash
npm install
npm run dev      # local development server
npm run build    # production build to dist/
npm run preview  # serve the production build
```

## Structure

```
index.html                  Entry document, fonts, meta
src/
  main.jsx                  React root
  index.css                 Tailwind + SOLARA brand theme tokens
  App.jsx                   Skip link + page composition
  components/
    Navbar.jsx              Transparent-to-ivory navigation, mobile menu
    Hero.jsx                Cinematic full-screen hero
```
