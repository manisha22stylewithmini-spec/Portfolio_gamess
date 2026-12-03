# Manisha Baroliya — Game Library

A portfolio of creative game and interactive projects, presented as a library of discs.
Each disc is a series: click it to open the project's page, read why I made it, and preview the live build.

## What's inside

- `site/` — the portfolio site (plain HTML, CSS and JavaScript, no build step)
  - `index.html`, `styles.css`, `app.js` — layout, animations, series pages, preview player
  - `discs.js` — the procedural disc artwork
  - `data.js` — all content: project details, "Why I made this", preview links and notes
  - `games/` — the built, playable version of every project
- `Game and portfolio libereey/` — the source code of each project

## Run it locally

```bash
python3 -m http.server 5173 --directory site
```

Then open http://localhost:5173.

## Projects

Alpine Peak · Argon Tennis · Clockwork Sanctum · Koerner Hall · Omni Product Studio ·
Parking Bench Table Top Puzzle · Pelican Campus Quest · Pet Passport Adventure · Pocket World Terrarium

Some AI features (Omni Product Studio, Pet Passport, the AI race in Parking Bench, AI suggestions in
Pocket World, online play in Argon Tennis) need each project's own server and a Gemini API key.
The preview player notes this on each of those projects.

## Branding

Every game carries my brand layer (`site/brand/`): a splash ("Manisha Baroliya presents…"), a logo badge that
links back to the library, my logo as favicon and "<Game> — Manisha Baroliya" page titles.

- `tools/brand_games.py` injects the brand layer into each built game (and sets each badge's corner).
- `tools/rebrand_text.py` swaps third-party product names in visible game copy for my own wording.

Run both again after rebuilding any project.

## Rebuilding a project

From inside a project folder:

```bash
npm install
npx vite build --base ./ --outDir ../../site/games/<slug> --emptyOutDir
```
