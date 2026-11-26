// NusaData datasets: every figure shown on the site lives here, in one place,
// each series carrying its source publication and reference year so a reader
// can trace it. Figures are the published headline numbers of Indonesia's
// official statistics (BPS — Statistics Indonesia) and Bank Indonesia,
// rounded for display; the About page explains methods and rounding.

export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  office: 'NusaData — an independent reading room for official statistics',
};

// Headline indicators for the home dashboard. delta is the change against the
// previous period, worded the way a visitor needs it.
export const HEADLINES = [
  { id: 'population', label: 'Population', value: '281.6 million', detail: 'Mid-year estimate, 30 June 2024', delta: '+0.82% on 2023', source: 'BPS Population Projection 2020–2050, 2024 release' },
  { id: 'gdp-growth', label: 'Economic growth', value: '5.03%', detail: 'GDP growth, full year 2024', delta: '2023: 5.05%', source: 'BPS National Accounts, Feb 2025' },
  { id: 'gdp-per-capita', label: 'GDP per capita', value: 'Rp 79.0 million', detail: 'About US$4,981 at the 2024 average rate', delta: '+6.9% nominal on 2023', source: 'BPS National Accounts, Feb 2025' },
  { id: 'inflation', label: 'Inflation', value: '1.57%', detail: 'Consumer prices, Dec 2024 year on year', delta: '2023: 2.61% (Dec)', source: 'BPS Consumer Price Index, Jan 2025' },
  { id: 'unemployment', label: 'Unemployment', value: '4.91%', detail: 'Open unemployment rate, August 2024', delta: 'Aug 2023: 5.32%', source: 'BPS National Labour Force Survey (Sakernas), Nov 2024' },
  { id: 'poverty', label: 'Poverty rate', value: '8.57%', detail: 'Share below the poverty line, Sep 2024', delta: 'Mar 2024: 9.03%', source: 'BPS Poverty Profile, Jan 2025' },
  { id: 'hdi', label: 'Human Development Index', value: '75.02', detail: '2024, “high” category (70–80)', delta: '+0.63 points on 2023', source: 'BPS HDI release, Nov 2024' },
  { id: 'life-expectancy', label: 'Life expectancy', value: '71.4 years', detail: 'At birth, both sexes, 2024', delta: 'Women 73.3 · Men 69.5', source: 'BPS HDI components, 2024' },
];

// Population by census and mid-year estimate, millions.
export const POPULATION_SERIES = [
  { year: 1971, value: 119.2 }, { year: 1980, value: 147.5 },
  { year: 1990, value: 179.4 }, { year: 2000, value: 206.3 },
  { year: 2010, value: 237.6 }, { year: 2015, value: 255.2 },
  { year: 2020, value: 270.2 }, { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// Age structure 2024, share of population in percent, by sex (BPS projection).
export const AGE_GROUPS = [
  { group: '0–4', male: 4.2, female: 4.0 }, { group: '5–9', male: 4.3, female: 4.1 },
  { group: '10–14', male: 4.2, female: 4.0 }, { group: '15–19', male: 4.3, female: 4.1 },
  { group: '20–24', male: 4.2, female: 4.1 }, { group: '25–29', male: 4.0, female: 4.0 },
  { group: '30–34', male: 3.9, female: 3.8 }, { group: '35–39', male: 3.7, female: 3.7 },
  { group: '40–44', male: 3.5, female: 3.5 }, { group: '45–49', male: 3.1, female: 3.2 },
  { group: '50–54', male: 2.7, female: 2.7 }, { group: '55–59', male: 2.2, female: 2.3 },
  { group: '60–64', male: 1.7, female: 1.9 }, { group: '65–69', male: 1.3, female: 1.4 },
  { group: '70–74', male: 0.9, female: 1.0 }, { group: '75+', male: 0.8, female: 1.1 },
];

export const GDP_GROWTH = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

export const INFLATION = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 }, { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

export const UNEMPLOYMENT = [
  { year: 2019, value: 5.23 }, { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
];

export const POVERTY = [
  { year: 2019, value: 9.41 }, { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 }, { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 8.57 },
];

// GDP by industry, share of 2024 GDP at current prices, percent (BPS).
export const GDP_SECTORS = [
  { label: 'Manufacturing', value: 18.98 }, { label: 'Wholesale & retail trade', value: 13.08 },
  { label: 'Agriculture & fisheries', value: 12.61 }, { label: 'Construction', value: 10.43 },
  { label: 'Mining & quarrying', value: 8.67 }, { label: 'Transport & storage', value: 6.75 },
  { label: 'Public administration', value: 5.97 }, { label: 'Finance & insurance', value: 4.15 },
  { label: 'Information & communication', value: 4.02 }, { label: 'All other industries', value: 15.34 },
];

// Trade and external figures, 2024 (BPS trade statistics; Bank Indonesia).
export const TRADE_ROWS = [
  { item: 'Exports of goods', value: 'US$264.7 billion', note: 'Down 2.3% on 2023; palm oil, coal and nickel products lead' },
  { item: 'Imports of goods', value: 'US$233.7 billion', note: 'Up 5.3% on 2023; capital goods and raw materials dominate' },
  { item: 'Trade balance', value: 'US$31.0 billion surplus', note: '54th consecutive monthly surplus recorded in Dec 2024' },
  { item: 'Foreign reserves', value: 'US$155.7 billion', note: 'End-Dec 2024, equal to 6.7 months of imports (Bank Indonesia)' },
  { item: 'Exchange rate', value: 'Rp 15,870 per US$', note: '2024 average middle rate (Bank Indonesia)' },
  { item: 'Foreign visitors', value: '13.9 million arrivals', note: '2024, up 19.1% on 2023; Bali is the main gateway' },
];

// All 38 provinces: mid-2024 population (thousands), area (km²), capital,
// HDI 2024 and poverty rate Sep 2024 (%). BPS provincial releases.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', pop: 5555, area: 57956, hdi: 74.10, poverty: 12.64 },
  { name: 'North Sumatra', capital: 'Medan', pop: 15595, area: 72981, hdi: 75.76, poverty: 7.99 },
  { name: 'West Sumatra', capital: 'Padang', pop: 5836, area: 42012, hdi: 76.43, poverty: 5.42 },
  { name: 'Riau', capital: 'Pekanbaru', pop: 6728, area: 87024, hdi: 75.86, poverty: 6.67 },
  { name: 'Jambi', capital: 'Jambi', pop: 3725, area: 50058, hdi: 74.36, poverty: 7.26 },
  { name: 'South Sumatra', capital: 'Palembang', pop: 8837, area: 91592, hdi: 74.58, poverty: 10.51 },
  { name: 'Bengkulu', capital: 'Bengkulu', pop: 2112, area: 19919, hdi: 74.34, poverty: 13.56 },
  { name: 'Lampung', capital: 'Bandar Lampung', pop: 9419, area: 34624, hdi: 73.66, poverty: 10.02 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', pop: 1531, area: 16424, hdi: 74.18, poverty: 5.08 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', pop: 2183, area: 8202, hdi: 79.89, poverty: 4.85 },
  { name: 'Jakarta', capital: 'Jakarta', pop: 10562, area: 664, hdi: 84.15, poverty: 4.14 },
  { name: 'West Java', capital: 'Bandung', pop: 49936, area: 35378, hdi: 74.86, poverty: 7.08 },
  { name: 'Central Java', capital: 'Semarang', pop: 37892, area: 32801, hdi: 74.02, poverty: 9.58 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', pop: 3759, area: 3133, hdi: 81.62, poverty: 10.83 },
  { name: 'East Java', capital: 'Surabaya', pop: 41815, area: 47734, hdi: 74.43, poverty: 9.56 },
  { name: 'Banten', capital: 'Serang', pop: 12432, area: 9663, hdi: 76.04, poverty: 5.84 },
  { name: 'Bali', capital: 'Denpasar', pop: 4292, area: 5780, hdi: 78.85, poverty: 3.80 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', pop: 5646, area: 20153, hdi: 72.53, poverty: 12.91 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', pop: 5656, area: 48718, hdi: 68.45, poverty: 19.02 },
  { name: 'West Kalimantan', capital: 'Pontianak', pop: 5869, area: 147307, hdi: 71.97, poverty: 6.25 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', pop: 2810, area: 153564, hdi: 74.10, poverty: 5.17 },
  { name: 'South Kalimantan', capital: 'Banjarbaru', pop: 4273, area: 38744, hdi: 75.19, poverty: 4.02 },
  { name: 'East Kalimantan', capital: 'Samarinda', pop: 3964, area: 127346, hdi: 79.39, poverty: 5.51 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', pop: 739, area: 75467, hdi: 73.28, poverty: 6.04 },
  { name: 'North Sulawesi', capital: 'Manado', pop: 2702, area: 13892, hdi: 76.01, poverty: 7.09 },
  { name: 'Central Sulawesi', capital: 'Palu', pop: 3122, area: 61841, hdi: 72.45, poverty: 11.04 },
  { name: 'South Sulawesi', capital: 'Makassar', pop: 9463, area: 46717, hdi: 74.13, poverty: 8.06 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', pop: 2793, area: 38068, hdi: 73.62, poverty: 10.63 },
  { name: 'Gorontalo', capital: 'Gorontalo', pop: 1228, area: 11257, hdi: 72.01, poverty: 14.57 },
  { name: 'West Sulawesi', capital: 'Mamuju', pop: 1503, area: 16787, hdi: 70.63, poverty: 10.85 },
  { name: 'Maluku', capital: 'Ambon', pop: 1945, area: 46914, hdi: 72.65, poverty: 15.52 },
  { name: 'North Maluku', capital: 'Sofifi', pop: 1373, area: 31982, hdi: 71.47, poverty: 6.03 },
  { name: 'Papua', capital: 'Jayapura', pop: 1060, area: 82194, hdi: 63.83, poverty: 18.59 },
  { name: 'Central Papua', capital: 'Nabire', pop: 1343, area: 66000, hdi: 61.24, poverty: 31.00 },
  { name: 'Highland Papua', capital: 'Wamena', pop: 1396, area: 51152, hdi: 55.36, poverty: 33.47 },
  { name: 'South Papua', capital: 'Merauke', pop: 516, area: 117849, hdi: 68.46, poverty: 16.32 },
  { name: 'West Papua', capital: 'Manokwari', pop: 565, area: 64935, hdi: 67.93, poverty: 20.70 },
  { name: 'Southwest Papua', capital: 'Sorong', pop: 618, area: 39167, hdi: 70.41, poverty: 17.90 },
];

// Living standards detail (national, BPS unless noted).
export const LIVING_ROWS = [
  { item: 'Average years of schooling', value: '8.85 years', note: 'Population aged 25+, 2024 — roughly junior-high completion' },
  { item: 'Expected years of schooling', value: '13.21 years', note: 'A child starting school in 2024 can expect 13.2 years' },
  { item: 'Literacy rate (15+)', value: '96.8%', note: '2024; youth literacy (15–24) is 99.8%' },
  { item: 'Stunting prevalence (under-5)', value: '21.5%', note: '2023 national nutrition survey (Ministry of Health), down from 24.4% in 2021' },
  { item: 'Health insurance coverage', value: '98.7%', note: 'Share covered by the national JKN scheme, 2024 (BPJS Kesehatan)' },
  { item: 'Households with internet access', value: '91.1%', note: '2024 Susenas; mobile phones are the main device' },
  { item: 'Clean drinking water access', value: '91.7%', note: 'Households, 2024 Susenas module' },
  { item: 'Poverty line', value: 'Rp 595,242 / person / month', note: 'September 2024; food basket is 74.5% of the line' },
  { item: 'Gini ratio', value: '0.381', note: 'Expenditure inequality, September 2024' },
  { item: 'Minimum wage (highest province)', value: 'Rp 5,396,761 / month', note: 'Jakarta provincial minimum wage, 2025' },
];

// Searchable indicator index for the home search box and the Explorer page.
export const INDICATORS = [
  { id: 'pop', name: 'Total population', unit: 'million people', page: 'population', series: POPULATION_SERIES, source: 'BPS censuses & projections' },
  { id: 'growth', name: 'GDP growth', unit: '% per year', page: 'economy', series: GDP_GROWTH, source: 'BPS National Accounts' },
  { id: 'cpi', name: 'Inflation (Dec, year on year)', unit: '% per year', page: 'economy', series: INFLATION, source: 'BPS Consumer Price Index' },
  { id: 'unemp', name: 'Unemployment rate (August)', unit: '% of labour force', page: 'economy', series: UNEMPLOYMENT, source: 'BPS Sakernas' },
  { id: 'pov', name: 'Poverty rate', unit: '% of population', page: 'living', series: POVERTY, source: 'BPS Poverty Profile' },
];

export const RELEASES = [
  { date: '5 Jan 2027', title: 'Trade balance & inflation, December 2026', office: 'BPS' },
  { date: '5 Feb 2027', title: 'GDP growth, Q4 and full-year 2026', office: 'BPS' },
  { date: 'Feb 2027', title: 'Labour force survey (Sakernas), February round', office: 'BPS' },
  { date: 'Mar 2027', title: 'Poverty profile, March 2027 reference', office: 'BPS' },
  { date: 'Monthly', title: 'Policy rate decision & reserves position', office: 'Bank Indonesia' },
];
