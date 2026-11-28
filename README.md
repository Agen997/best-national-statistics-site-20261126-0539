# Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Agen997/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Agen997/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An original, fully offline national-statistics site about **Indonesia** — population,
economy, all 38 provinces, people and well-being — built from official figures with
every number carrying its source and year.

## What it is

- **Overview** — the country at a glance: 281.6 million people (BPS, 2024), GDP
  Rp 22,139 trillion (2024) growing 5.03%, island population shares, and the
  2015–2025 population trend.
- **Provinces** — all 38 provinces in a searchable, sortable table (population, area,
  density, GRDP per capita, poverty rate), each opening its own profile page.
- **Province profiles** — KPI cards, island-group comparison chart, and a one-click
  jump to the compare page.
- **Economy** — switchable chart (GDP / growth / GDP per capita, 2020–2025) plus the
  2024 sector mix and a plain-language reading of the numbers.
- **People** — age structure, slowing population growth, life expectancy, HDI,
  poverty and unemployment.
- **Compare** — any two provinces head to head.
- **Sources & methods** — every figure traced to its publisher (Statistics Indonesia /
  BPS, United Nations WPP 2024) and release.

## Offline by design

All data is bundled in `app/data.js`. The site makes no network requests, loads no
external fonts or libraries, and works from its own files on desktop and phone.
Charts are hand-drawn HTML/CSS (no chart library), so the whole first load is a few
small local files.

## Run it

```sh
node serve.ts          # serves app/ on http://localhost:8080
```

Open http://localhost:8080 in a browser. Routes are hash-based (`#/provinces`,
`#/economy`, `#/province/west-java`, …), so every page is a link.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## License

MIT — see [LICENSE](LICENSE).
