# NusaData — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/idham-munandar/nusadata-indonesia-statistics/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/idham-munandar/nusadata-indonesia-statistics/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An original, fully offline national statistics site for **Indonesia**, built as plain
static files with no build step and no network requests. Open `app/index.html` in any
browser — on a desktop or a phone — and explore the numbers.

## What is inside

- **Overview** — six headline indicators (population, GDP growth, inflation, unemployment,
  poverty, life expectancy) as stat cards, a population growth chart for 2000–2024, and an
  urban/rural split donut.
- **Population** — an age-structure pyramid for 2024, the ten largest provinces as a bar
  chart, and a sortable table of all 38 provinces.
- **Economy** — real GDP growth and inflation trend charts, GDP by sector, and 2024 goods
  trade with top export products.
- **Work & society** — labour force headline figures, unemployment and poverty trends,
  unemployment by education, employment by sector, and the Human Development Index by province.
- **Indicator explorer** — search and filter 18 indicators across 2019–2024; click any row
  to chart it.

Every figure is labelled with its source and reference period (BPS – Statistics Indonesia
style releases). All charts are hand-drawn inline SVG generated from the data files that
ship with the site — no chart library, no fonts, no images, nothing fetched.

## Layout

- `main.ts` — the handover program: copies `app/` and `screenshots/` to the output
  directory and writes `dossier.json` with the vendored make.fun library.
- `app/` — the site itself: `index.html` (shell and navigation), `style.css` (design),
  `data.js` (every dataset), `charts.js` (SVG chart builders), `views.js` (one renderer
  per page), `main.js` (hash router and control wiring).
- `screenshots/` — real renders of the site: overview, population and economy on a
  desktop viewport, plus the overview on a phone.
- `serve.ts` — a tiny local static server for development (`node serve.ts`).

Licensed under the MIT License (see `LICENSE`).
