// NusaData page renderers: one function per page, each returning the HTML for
// that page from the datasets in data.js and the charts in charts.js. The
// router in main.js picks the renderer and then wires the page's controls.

import {
  AGE_GROUPS, GDP_GROWTH, GDP_SECTORS, HEADLINES, INFLATION, INDICATORS,
  LIVING_ROWS, META, POPULATION_SERIES, POVERTY, PROVINCES, RELEASES,
  TRADE_ROWS, UNEMPLOYMENT,
} from './data.js';
import { barChart, donutChart, hbarChart, lineChart, pyramidChart } from './charts.js';

const fmt = (n) => n.toLocaleString('en-US');

function sourceLine(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function kpiCards() {
  return `<div class="kpis">${HEADLINES.map((h) => `
    <article class="kpi">
      <p class="kpi-label">${h.label}</p>
      <p class="kpi-value">${h.value}</p>
      <p class="kpi-detail">${h.detail}</p>
      <p class="kpi-delta">${h.delta}</p>
    </article>`).join('')}</div>`;
}

export function homePage() {
  const topProvinces = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 6)
    .map((p) => ({ label: p.name, value: Math.round(p.pop / 1000 * 10) / 10 }));
  return `
  <section class="hero">
    <p class="eyebrow">Official statistics, read plainly · Updated ${META.updated}</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">281.6 million people, an economy that grew 5.03% in 2024, inflation at a
    five-year low. NusaData gathers the headline figures of the Republic of Indonesia —
    population, economy, regions and living standards — each with its source and year,
    so you can check any number in seconds.</p>
    <form id="search-form" class="search" role="search">
      <label for="search-input">Find an indicator</label>
      <div class="search-row">
        <input id="search-input" type="search" placeholder="Try “poverty” or “inflation”…" autocomplete="off">
        <button type="submit">Search</button>
      </div>
      <div id="search-results" class="search-results" aria-live="polite"></div>
    </form>
  </section>
  <section aria-labelledby="hl">
    <h2 id="hl">Headline indicators</h2>
    ${kpiCards()}
    ${sourceLine('BPS headline releases, 2024–2025 — see each card for its publication')}
  </section>
  <section class="split">
    <div>
      <h2>Growth held at five percent</h2>
      ${lineChart(GDP_GROWTH, { unit: '%' })}
      ${sourceLine('BPS National Accounts — GDP growth 2015–2024; the 2020 dip is the pandemic contraction of −2.07%')}
    </div>
    <div>
      <h2>Where Indonesians live</h2>
      ${hbarChart(topProvinces, { unit: ' m', max: 52 })}
      <p class="note">Population by province, millions, mid-2024. West Java alone holds
      49.9 million people — more than Spain. All 38 provinces are on the
      <a href="#/regions">Regions page</a>.</p>
      ${sourceLine('BPS Population Projection, mid-2024')}
    </div>
  </section>
  <section class="split">
    <div>
      <h2>Three stories in the data</h2>
      <article class="story"><h3>Poverty falls below nine percent</h3>
      <p>8.57% of Indonesians lived below the poverty line in September 2024 — the lowest
      rate ever recorded — yet 24.06 million people remain poor, and the rate in Highland
      Papua (33.47%) is nearly nine times Bali's (3.80%).</p></article>
      <article class="story"><h3>A young country, ageing fast</h3>
      <p>The median age is about 30. Half the population is under 30, but the 65+ share has
      doubled since 2000 to about 7% — pensions and elder care are the next policy test.</p></article>
      <article class="story"><h3>Prices calm, jobs recovering</h3>
      <p>Inflation ended 2024 at 1.57%, inside Bank Indonesia's target band, while open
      unemployment fell to 4.91% — though about 59% of workers are still informal.</p></article>
    </div>
    <div>
      <h2>Next releases</h2>
      <table class="table"><thead><tr><th>Date</th><th>Release</th><th>Office</th></tr></thead>
      <tbody>${RELEASES.map((r) => `<tr><td>${r.date}</td><td>${r.title}</td><td>${r.office}</td></tr>`).join('')}</tbody></table>
      <p class="note">Release dates follow the official advance calendar. Figures on this
      site are the latest published at the time of the ${META.updated} update.</p>
    </div>
  </section>`;
}

export function populationPage() {
  const urban = donutChart([
    { label: 'urban', value: 57.9, color: 'var(--teal)' },
    { label: 'rural', value: 42.1, color: 'var(--sand)' },
  ]);
  return `
  <section class="pagehead">
    <p class="eyebrow">Population</p>
    <h1>281.6 million people, half under thirty</h1>
    <p class="lede">Indonesia is the world's fourth most populous country. The 2020 census
    counted 270.20 million people; the mid-2024 projection is 281.60 million, growing at
    0.82% a year and slowing as fertility (2.1 children per woman) reaches replacement level.</p>
  </section>
  <section>
    <h2>Population, 1971–2024</h2>
    ${barChart(POPULATION_SERIES, { unit: ' m' })}
    ${sourceLine('BPS population censuses 1971–2020 and mid-year projections 2015–2024, millions')}
  </section>
  <section class="split">
    <div>
      <h2>Age pyramid, 2024</h2>
      ${pyramidChart(AGE_GROUPS)}
      <p class="note">Share of the population in percent, by five-year age group and sex.
      The wide base of the 1980s has become a bulge of workers: ages 15–64 make up 68.9%
      of the population, the “demographic bonus” window that BPS projects to peak before 2035.</p>
      ${sourceLine('BPS Population Projection 2020–2050')}
    </div>
    <div>
      <h2>City and countryside</h2>
      <div class="donut-wrap">${urban}
        <ul class="legend">
          <li><span class="swatch" style="background:var(--teal)"></span>Urban — 57.9% (163.1 million)</li>
          <li><span class="swatch" style="background:var(--sand)"></span>Rural — 42.1% (118.5 million)</li>
        </ul>
      </div>
      <table class="table"><tbody>
        <tr><th>Density</th><td>148 people per km² nationally; Jakarta 15,907 per km², Highland Papua 27 per km²</td></tr>
        <tr><th>Sex ratio</th><td>102 men per 100 women (2024)</td></tr>
        <tr><th>Households</th><td>About 72 million; average size 3.9 people</td></tr>
        <tr><th>Largest cities</th><td>Jakarta 10.56 m · Surabaya 3.01 m · Bandung 2.59 m · Medan 2.54 m (2024)</td></tr>
      </tbody></table>
      ${sourceLine('BPS Population Projection and Susenas, 2024')}
    </div>
  </section>`;
}

export function economyPage() {
  return `
  <section class="pagehead">
    <p class="eyebrow">Economy</p>
    <h1>A Rp 22,139 trillion economy</h1>
    <p class="lede">Indonesia's GDP reached Rp 22,139 trillion (about US$1,396 billion) in 2024,
    growing 5.03%. Household spending drives 54.5% of output; manufacturing is the largest
    single industry at 18.98% of GDP.</p>
  </section>
  <section class="split">
    <div>
      <h2>GDP growth, 2015–2024</h2>
      ${barChart(GDP_GROWTH, { unit: '%' })}
      ${sourceLine('BPS National Accounts, percent per year')}
    </div>
    <div>
      <h2>Inflation, December year on year</h2>
      ${lineChart(INFLATION, { unit: '%', color: 'var(--rust)' })}
      ${sourceLine('BPS Consumer Price Index; the 2022 spike follows subsidised fuel price rises')}
    </div>
  </section>
  <section>
    <h2>What the economy is made of — GDP by industry, 2024</h2>
    ${hbarChart(GDP_SECTORS, { unit: '%' })}
    ${sourceLine('BPS National Accounts, share of GDP at current prices')}
  </section>
  <section class="split">
    <div>
      <h2>Jobs: unemployment is falling</h2>
      ${lineChart(UNEMPLOYMENT, { unit: '%', color: 'var(--gold-dark)' })}
      <p class="note">The labour force is 152.11 million people (August 2024); 144.64 million
      are employed and 7.47 million unemployed. Agriculture still employs 28.2% of workers,
      trade 18.9% and manufacturing 13.8%.</p>
      ${sourceLine('BPS Sakernas, August rounds 2019–2024')}
    </div>
    <div>
      <h2>Trade and the external position, 2024</h2>
      <table class="table"><tbody>
      ${TRADE_ROWS.map((r) => `<tr><th>${r.item}</th><td><strong>${r.value}</strong><br><span class="note">${r.note}</span></td></tr>`).join('')}
      </tbody></table>
      ${sourceLine('BPS trade statistics and Bank Indonesia, 2024')}
    </div>
  </section>`;
}

export function regionsPage() {
  const totalPop = PROVINCES.reduce((s, p) => s + p.pop, 0);
  return `
  <section class="pagehead">
    <p class="eyebrow">Regions</p>
    <h1>38 provinces, one republic</h1>
    <p class="lede">Six provinces on Java hold 56% of the population on 7% of the land.
    Use the controls to search and sort the full provincial table — population is the
    mid-2024 BPS projection, HDI is the 2024 index, poverty is September 2024.</p>
  </section>
  <section>
    <div class="controls">
      <label>Search provinces <input id="region-search" type="search" placeholder="e.g. Papua, Java, Bali…"></label>
      <label>Sort by
        <select id="region-sort">
          <option value="pop-desc">Population, largest first</option>
          <option value="pop-asc">Population, smallest first</option>
          <option value="name">Name A–Z</option>
          <option value="hdi-desc">HDI, highest first</option>
          <option value="poverty-desc">Poverty, highest first</option>
          <option value="poverty-asc">Poverty, lowest first</option>
          <option value="density-desc">Density, highest first</option>
        </select>
      </label>
      <p class="note" id="region-count" aria-live="polite"></p>
    </div>
    <div class="table-scroll">
    <table class="table" id="region-table">
      <thead><tr><th>Province</th><th>Capital</th><th>Population</th><th>Share</th><th>Density /km²</th><th>HDI 2024</th><th>Poverty %</th></tr></thead>
      <tbody>${PROVINCES.map((p) => `
        <tr data-name="${p.name.toLowerCase()}">
          <td><strong>${p.name}</strong></td><td>${p.capital}</td>
          <td data-v="${p.pop}">${fmt(p.pop * 1000)}</td>
          <td>${(p.pop / totalPop * 100).toFixed(1)}%</td>
          <td data-v="${Math.round(p.pop * 1000 / p.area)}">${fmt(Math.round(p.pop * 1000 / p.area))}</td>
          <td data-v="${p.hdi}">${p.hdi.toFixed(2)}</td>
          <td data-v="${p.poverty}">${p.poverty.toFixed(2)}</td>
        </tr>`).join('')}
      </tbody>
    </table>
    </div>
    ${sourceLine('BPS provincial releases 2024–2025; density computed from BPS area figures')}
  </section>
  <section>
    <h2>Pick a province</h2>
    <div class="controls">
      <label>Province
        <select id="province-pick">${PROVINCES.map((p) => `<option value="${p.name}">${p.name}</option>`).join('')}</select>
      </label>
    </div>
    <div id="province-card" aria-live="polite"></div>
  </section>`;
}

export function livingPage() {
  const hdiTop = [...PROVINCES].sort((a, b) => b.hdi - a.hdi).slice(0, 5)
    .map((p) => ({ label: p.name, value: p.hdi }));
  const hdiBottom = [...PROVINCES].sort((a, b) => a.hdi - b.hdi).slice(0, 5)
    .map((p) => ({ label: p.name, value: p.hdi, color: 'var(--rust)' }));
  return `
  <section class="pagehead">
    <p class="eyebrow">Living standards</p>
    <h1>Healthier, better schooled — unevenly</h1>
    <p class="lede">Life expectancy has reached 71.4 years and expected schooling 13.2 years,
    lifting the national HDI to 75.02. The gaps are regional: Jakarta's HDI of 84.15 is
    “very high”, while Highland Papua's 55.36 remains in the “medium” band.</p>
  </section>
  <section class="split">
    <div>
      <h2>Poverty rate, 2019–2024</h2>
      ${lineChart(POVERTY, { unit: '%', color: 'var(--rust)' })}
      <p class="note">The pandemic pushed poverty back above 10% in 2020; by September 2024
      it fell to 8.57%, or 24.06 million people. Urban poverty is 6.66%, rural 11.34%.</p>
      ${sourceLine('BPS Poverty Profile, March/September rounds')}
    </div>
    <div>
      <h2>HDI: highest and lowest provinces, 2024</h2>
      ${hbarChart([...hdiTop, ...hdiBottom], { unit: '', max: 100 })}
      ${sourceLine('BPS Human Development Index by province, 2024')}
    </div>
  </section>
  <section>
    <h2>Everyday life in figures</h2>
    <table class="table"><tbody>
    ${LIVING_ROWS.map((r) => `<tr><th>${r.item}</th><td><strong>${r.value}</strong><br><span class="note">${r.note}</span></td></tr>`).join('')}
    </tbody></table>
    ${sourceLine('BPS Susenas and HDI components 2024; health items as noted')}
  </section>`;
}

export function explorerPage() {
  return `
  <section class="pagehead">
    <p class="eyebrow">Explorer</p>
    <h1>Build your own chart</h1>
    <p class="lede">Choose an indicator, a chart style and a start year. The chart, the data
    table and the summary underneath all update together — every number comes from the
    same sourced series used across this site.</p>
  </section>
  <section>
    <div class="controls">
      <label>Indicator
        <select id="exp-indicator">${INDICATORS.map((i) => `<option value="${i.id}">${i.name}</option>`).join('')}</select>
      </label>
      <label>Chart style
        <select id="exp-style">
          <option value="line">Line</option>
          <option value="bar">Bars</option>
        </select>
      </label>
      <label>From year <span id="exp-from-label"></span>
        <input id="exp-from" type="range" min="0" max="8" step="1" value="0">
      </label>
    </div>
    <div id="exp-chart"></div>
    <p class="source" id="exp-source"></p>
    <div id="exp-summary" class="story"></div>
    <div class="table-scroll"><table class="table" id="exp-table"></table></div>
  </section>`;
}

export function aboutPage() {
  return `
  <section class="pagehead">
    <p class="eyebrow">About & methods</p>
    <h1>Where these numbers come from</h1>
    <p class="lede">${META.office}. NusaData republishes and explains official statistics;
    it does not produce its own estimates. When a figure here disagrees with a source
    publication, the publication is right and this page should be corrected.</p>
  </section>
  <section class="split">
    <div>
      <h2>Principal sources</h2>
      <table class="table"><tbody>
        <tr><th>BPS — Statistics Indonesia</th><td>Population censuses and projections, national accounts, CPI, Sakernas labour survey, Susenas household survey, poverty and HDI releases.</td></tr>
        <tr><th>Bank Indonesia</th><td>Exchange rates, foreign reserves, balance of payments.</td></tr>
        <tr><th>Ministry of Health</th><td>National nutrition survey (stunting).</td></tr>
        <tr><th>BPJS Kesehatan</th><td>National health insurance (JKN) membership.</td></tr>
      </tbody></table>
      <h2>How to cite a figure</h2>
      <p class="note">Give the indicator, the reference period and the publishing office —
      for example: “Open unemployment 4.91%, August 2024 (BPS Sakernas)”. Every chart on
      this site carries that information in its source line.</p>
    </div>
    <div>
      <h2>Methods in brief</h2>
      <table class="table"><tbody>
        <tr><th>Population</th><td>Decennial census (last: Sep 2020) carried forward with births, deaths and migration in the BPS projection.</td></tr>
        <tr><th>GDP growth</th><td>Change in real GDP at constant 2010 prices, production approach, 17 industries.</td></tr>
        <tr><th>Inflation</th><td>Change in the consumer price index across 150 cities, Dec on Dec unless stated.</td></tr>
        <tr><th>Poverty</th><td>Share of people whose monthly spending falls below a food + non-food poverty line, from Susenas consumption data.</td></tr>
        <tr><th>HDI</th><td>UNDP method: health, education and living-standard indices combined geometrically; 70–80 is “high”, 80+ “very high”.</td></tr>
      </tbody></table>
      <h2>Rounding</h2>
      <p class="note">Figures are rounded for display (population to 0.1 million, rates to two
      decimals). Totals may not sum exactly because of rounding. Province HDI and poverty
      values are the published 2024 figures; small revisions appear in later BPS releases.</p>
    </div>
  </section>`;
}

export function missingPage() {
  return `<section class="pagehead"><h1>Page not found</h1>
  <p class="lede">That address does not match a NusaData page. Try the
  <a href="#/">home page</a> or the <a href="#/explorer">Explorer</a>.</p></section>`;
}
