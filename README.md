# NusaData — Indonesia in numbers

An original national statistics site for Indonesia: a static, offline site
under `app/` (no build step, no network requests) presenting official
statistics with a source and reference year on every figure.

Pages (hash routes): home dashboard with headline indicators and indicator
search · population (series 1971–2024, age pyramid, urban/rural donut) ·
economy (GDP growth, inflation, sector shares, jobs, trade) · regions
(searchable, sortable table of all 38 provinces plus a province picker) ·
living standards (poverty, HDI, everyday-life indicators) · explorer
(build-your-own chart: indicator × style × start year) · about & methods.

Source layout: `app/data.js` holds every dataset, `app/charts.js` the SVG
chart helpers, `app/views.js` one renderer per page, `app/main.js` the
router and control wiring. Run locally with `node serve.ts`, hand in with
`MAKEFUN_OUTPUT_DIR=out node main.ts`.
