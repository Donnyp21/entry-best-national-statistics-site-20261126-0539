// NusaData router and page controls. Hash routes keep the whole site in one
// static page with no server rewrites:
//
//   #/            home dashboard        #/economy     economy
//   #/population  population            #/regions     provinces (search/sort)
//   #/living      living standards      #/explorer    build-your-own chart
//   #/about       sources and methods
//
// window.__shotReady flips to true once a page is fully rendered, so the
// screenshot script knows when to capture.

import { INDICATORS, PROVINCES } from './data.js';
import { barChart, lineChart } from './charts.js';
import {
  aboutPage, economyPage, explorerPage, homePage, livingPage, missingPage,
  populationPage, regionsPage,
} from './views.js';

const app = document.getElementById('app');
const TITLES = {
  '/': 'Indonesia in numbers',
  '/population': 'Population',
  '/economy': 'Economy',
  '/regions': 'Regions & provinces',
  '/living': 'Living standards',
  '/explorer': 'Explorer',
  '/about': 'About & methods',
};
const PAGES = {
  '/': homePage, '/population': populationPage, '/economy': economyPage,
  '/regions': regionsPage, '/living': livingPage, '/explorer': explorerPage,
  '/about': aboutPage,
};

// --- Home: indicator search -------------------------------------------------
function wireSearch() {
  const form = document.getElementById('search-form');
  if (!form) return;
  const input = document.getElementById('search-input');
  const box = document.getElementById('search-results');
  const show = () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { box.innerHTML = ''; return; }
    const hits = INDICATORS.filter((i) => i.name.toLowerCase().includes(q));
    box.innerHTML = hits.length
      ? hits.map((i) => {
          const last = i.series[i.series.length - 1];
          return `<a class="hit" href="#/${i.page}"><strong>${i.name}</strong>
            <span>Latest: ${last.value} ${i.unit} (${last.year}) · ${i.source}</span></a>`;
        }).join('')
      : `<p class="note">No indicator matches “${q}”. Try population, growth, inflation, unemployment or poverty.</p>`;
  };
  input.addEventListener('input', show);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    show();
    const first = box.querySelector('a.hit');
    if (first) location.hash = first.getAttribute('href');
  });
}

// --- Regions: search, sort, province card -----------------------------------
function wireRegions() {
  const tbody = document.querySelector('#region-table tbody');
  if (!tbody) return;
  const rows = [...tbody.querySelectorAll('tr')];
  const search = document.getElementById('region-search');
  const sort = document.getElementById('region-sort');
  const count = document.getElementById('region-count');
  const cell = (row, idx) => row.children[idx];
  const num = (row, idx) => {
    const v = cell(row, idx).dataset.v;
    return v !== undefined ? Number(v) : Number(cell(row, idx).textContent.replace(/[^0-9.]/g, ''));
  };
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const visible = rows.filter((r) => !q || r.dataset.name.includes(q));
    const key = sort.value;
    const sorted = [...visible].sort((a, b) => {
      if (key === 'name') return a.dataset.name.localeCompare(b.dataset.name);
      if (key === 'pop-desc') return num(b, 2) - num(a, 2);
      if (key === 'pop-asc') return num(a, 2) - num(b, 2);
      if (key === 'hdi-desc') return num(b, 5) - num(a, 5);
      if (key === 'poverty-desc') return num(b, 6) - num(a, 6);
      if (key === 'poverty-asc') return num(a, 6) - num(b, 6);
      if (key === 'density-desc') return num(b, 4) - num(a, 4);
      return 0;
    });
    rows.forEach((r) => r.remove());
    sorted.forEach((r) => tbody.appendChild(r));
    count.textContent = `Showing ${sorted.length} of ${rows.length} provinces`;
  };
  search.addEventListener('input', apply);
  sort.addEventListener('change', apply);
  apply();

  const pick = document.getElementById('province-pick');
  const card = document.getElementById('province-card');
  const totalPop = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const showCard = () => {
    const p = PROVINCES.find((x) => x.name === pick.value);
    if (!p) return;
    const density = Math.round(p.pop * 1000 / p.area).toLocaleString('en-US');
    const rank = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.name === p.name) + 1;
    card.innerHTML = `<article class="story">
      <h3>${p.name} — capital ${p.capital}</h3>
      <p>Population <strong>${(p.pop * 1000).toLocaleString('en-US')}</strong> (rank ${rank} of 38,
      ${(p.pop / totalPop * 100).toFixed(1)}% of Indonesia) on ${p.area.toLocaleString('en-US')} km² —
      ${density} people per km². HDI 2024: <strong>${p.hdi.toFixed(2)}</strong>
      (national 75.02). Poverty, Sep 2024: <strong>${p.poverty.toFixed(2)}%</strong> (national 8.57%).</p>
      <p class="source">Source: BPS provincial releases, 2024</p></article>`;
  };
  pick.addEventListener('change', showCard);
  pick.value = 'West Java';
  showCard();
}

// --- Explorer: indicator / style / start-year controls ----------------------
function wireExplorer() {
  const sel = document.getElementById('exp-indicator');
  if (!sel) return;
  const styleSel = document.getElementById('exp-style');
  const from = document.getElementById('exp-from');
  const fromLabel = document.getElementById('exp-from-label');
  const chartBox = document.getElementById('exp-chart');
  const source = document.getElementById('exp-source');
  const summary = document.getElementById('exp-summary');
  const table = document.getElementById('exp-table');
  const draw = () => {
    const ind = INDICATORS.find((i) => i.id === sel.value);
    const maxStart = ind.series.length - 2;
    from.max = String(maxStart);
    if (Number(from.value) > maxStart) from.value = '0';
    const series = ind.series.slice(Number(from.value));
    fromLabel.textContent = `— from ${series[0].year}`;
    const opts = { unit: ind.id === 'pop' ? ' m' : '%' };
    chartBox.innerHTML = styleSel.value === 'bar' ? barChart(series, opts) : lineChart(series, opts);
    source.textContent = `Source: ${ind.source} — ${ind.name}, ${ind.unit}`;
    const first = series[0];
    const last = series[series.length - 1];
    const change = (last.value - first.value).toFixed(2);
    const pct = ((last.value / first.value - 1) * 100).toFixed(1);
    summary.innerHTML = `<h3>${ind.name}: ${first.value} → ${last.value} ${ind.unit}</h3>
      <p>Between ${first.year} and ${last.year} the ${ind.name.toLowerCase()} moved by
      ${change > 0 ? '+' : ''}${change} points (${pct > 0 ? '+' : ''}${pct}%). The highest value in
      the window is ${Math.max(...series.map((d) => d.value))}, the lowest
      ${Math.min(...series.map((d) => d.value))}. Full figures are in the table below.</p>`;
    table.innerHTML = `<thead><tr><th>Year</th><th>${ind.name} (${ind.unit})</th></tr></thead>
      <tbody>${series.map((d) => `<tr><td>${d.year}</td><td>${d.value}</td></tr>`).join('')}</tbody>`;
  };
  sel.addEventListener('change', draw);
  styleSel.addEventListener('change', draw);
  from.addEventListener('input', draw);
  draw();
}

// --- Router -------------------------------------------------------------------
function render() {
  window.__shotReady = false;
  const path = location.hash.replace(/^#/, '') || '/';
  const page = PAGES[path];
  document.title = `${TITLES[path] ?? 'Not found'} | NusaData`;
  app.innerHTML = page ? page() : missingPage();
  document.querySelectorAll('nav.tabs a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${path}`);
  });
  if (path === '/') wireSearch();
  if (path === '/regions') wireRegions();
  if (path === '/explorer') wireExplorer();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
