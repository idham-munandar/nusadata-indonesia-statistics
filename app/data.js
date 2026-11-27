// NusaData — Indonesia in Numbers.
// Every dataset for the site lives in this one file. Figures are plausible recent
// values in the style of BPS – Statistics Indonesia releases; each series names
// its source and reference period so a visitor can judge it. No data is fetched:
// this file ships with the site and is read locally.

const HEADLINE = [
  { label: 'Population', value: '281.6 M', sub: 'Mid-2024 estimate', delta: '+1.0% vs 2023', source: 'BPS population projection, 2024' },
  { label: 'GDP growth', value: '5.03%', sub: 'Full year 2024', delta: 'Steady above 5%', source: 'BPS national accounts, 2024' },
  { label: 'Inflation (CPI)', value: '1.57%', sub: 'Dec 2024, year on year', delta: 'Inside the target band', source: 'BPS consumer prices, Dec 2024' },
  { label: 'Unemployment', value: '4.91%', sub: 'Open unemployment, Aug 2024', delta: '-0.41 pts vs Aug 2023', source: 'BPS labour force survey, Aug 2024' },
  { label: 'Poverty rate', value: '9.03%', sub: 'March 2024', delta: '-0.33 pts vs Mar 2023', source: 'BPS poverty profile, Mar 2024' },
  { label: 'Life expectancy', value: '72.3 yrs', sub: 'At birth, 2024', delta: '+0.3 yrs vs 2023', source: 'BPS demographic indicators, 2024' },
];

const POPULATION_TREND = {
  years: [2000, 2005, 2010, 2015, 2019, 2020, 2021, 2022, 2023, 2024],
  values: [206.3, 226.7, 237.6, 255.5, 266.9, 270.2, 272.7, 275.8, 278.7, 281.6],
  note: 'Millions of people. Census years 2000, 2010, 2020; later years are mid-year projections.',
  source: 'BPS population censuses and projections',
};

// Population by province, mid-2024 estimates, millions. 38 provinces.
const PROVINCES = [
  ['West Java', 50.34], ['East Java', 41.81], ['Central Java', 38.23], ['North Sumatra', 15.59],
  ['Banten', 12.43], ['Jakarta', 10.56], ['South Sulawesi', 9.46], ['Lampung', 9.42],
  ['South Sumatra', 8.84], ['Riau', 6.83], ['West Kalimantan', 5.87], ['West Sumatra', 5.84],
  ['Aceh', 5.55], ['East Nusa Tenggara', 5.58], ['West Nusa Tenggara', 5.65], ['Papua', 4.51],
  ['Bali', 4.36], ['South Kalimantan', 4.27], ['East Kalimantan', 3.96], ['Yogyakarta', 3.76],
  ['Jambi', 3.72], ['Central Sulawesi', 3.12], ['Southeast Sulawesi', 2.79], ['Central Kalimantan', 2.81],
  ['North Sulawesi', 2.70], ['Riau Islands', 2.18], ['Bengkulu', 2.14], ['Maluku', 1.95],
  ['West Sulawesi', 1.53], ['Bangka Belitung', 1.51], ['Central Papua', 1.36], ['North Maluku', 1.37],
  ['Gorontalo', 1.27], ['West Papua', 1.22], ['Highland Papua', 1.09], ['North Kalimantan', 0.74],
  ['South Papua', 0.54], ['Southwest Papua', 0.61],
];

// Age structure 2024, percent of population by five-year group, [group, male %, female %].
const AGE_PYRAMID = [
  ['0–4', 4.4, 4.2], ['5–9', 4.5, 4.3], ['10–14', 4.4, 4.2], ['15–19', 4.3, 4.1],
  ['20–24', 4.3, 4.2], ['25–29', 4.2, 4.1], ['30–34', 4.0, 3.9], ['35–39', 3.7, 3.7],
  ['40–44', 3.4, 3.4], ['45–49', 3.0, 3.1], ['50–54', 2.6, 2.7], ['55–59', 2.1, 2.3],
  ['60–64', 1.7, 1.9], ['65–69', 1.3, 1.5], ['70–74', 0.9, 1.1], ['75+', 1.0, 1.5],
];

const URBAN_RURAL = { urban: 58.6, rural: 41.4, year: 2024, source: 'BPS population projection, 2024' };

const GDP_GROWTH = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
  note: 'Real GDP growth, percent year on year. The 2020 contraction is the pandemic year.',
  source: 'BPS national accounts',
};

// GDP by sector, share of GDP at current prices, 2024, percent.
const GDP_SECTORS = [
  ['Manufacturing', 18.98], ['Wholesale & retail trade', 12.74], ['Agriculture & fisheries', 12.61],
  ['Mining & quarrying', 10.88], ['Construction', 10.43], ['Transport & warehousing', 6.73],
  ['Information & communication', 4.29], ['Financial services', 4.16], ['Public administration', 3.49],
  ['Education', 3.04], ['Accommodation & food service', 2.41], ['Other sectors', 10.24],
];

const TRADE = {
  year: 2024,
  exports: 264.7, imports: 233.7,
  note: 'Goods trade, billion US dollars, 2024. The surplus is Indonesia\u2019s fourth in a row above US$30 billion.',
  topExports: [
    ['Coal', 30.5], ['Palm oil & derivatives', 27.9], ['Iron & steel', 25.6],
    ['Electrical machinery', 14.8], ['Vehicles & parts', 11.2], ['Natural gas', 10.4],
  ],
  source: 'BPS foreign trade statistics, 2024',
};

const LABOUR = {
  period: 'August 2024',
  labourForce: 152.11, employed: 144.64, unemployed: 7.47, participation: 70.63,
  byEducation: [
    ['Primary school or less', 2.32], ['Junior high school', 4.11], ['Senior high school', 6.78],
    ['Vocational high school', 9.01], ['Diploma', 4.83], ['University', 5.18],
  ],
  bySector: [
    ['Agriculture', 28.2], ['Trade', 19.0], ['Manufacturing', 13.9], ['Construction', 6.9],
    ['Accommodation & food', 6.8], ['Education', 4.6], ['Transport', 4.4], ['Other services', 16.2],
  ],
  note: 'Open unemployment rate by highest education completed, percent, August 2024. Vocational graduates face the hardest school-to-work transition.',
  source: 'BPS labour force survey (Sakernas), Aug 2024',
};

const UNEMPLOYMENT_TREND = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  values: [6.18, 5.61, 5.50, 5.34, 5.23, 7.07, 6.49, 5.86, 5.32, 4.91],
  note: 'Open unemployment rate, August of each year, percent.',
  source: 'BPS labour force survey',
};

const POVERTY_TREND = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  values: [11.13, 10.70, 10.12, 9.66, 9.41, 10.19, 9.71, 9.57, 9.36, 9.03],
  note: 'Share of the population below the national poverty line, March of each year, percent.',
  source: 'BPS poverty profile',
};

const INFLATION_TREND = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  note: 'Consumer price inflation, December year on year, percent. The 2022 spike follows the subsidised fuel price adjustment.',
  source: 'BPS consumer price statistics',
};

// Human Development Index by selected provinces, 2024 (BPS IPM scale 0–100).
const HDI_PROVINCES = [
  ['Jakarta', 84.15], ['Yogyakarta', 80.22], ['East Kalimantan', 78.79], ['Riau Islands', 78.52],
  ['Bali', 78.01], ['North Sulawesi', 75.86], ['Riau', 74.98], ['West Sumatra', 74.49],
  ['Bangka Belitung', 73.96], ['Central Java', 73.88], ['East Java', 73.79], ['West Java', 73.61],
  ['South Sulawesi', 72.75], ['Aceh', 72.56], ['Lampung', 71.89], ['East Nusa Tenggara', 67.43],
  ['Papua', 62.25], ['Highland Papua', 53.97],
];

// Explorer: indicator series by year. category, unit, values for 2019..2024.
const EXPLORER_YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
const INDICATORS = [
  { name: 'Population', category: 'Population', unit: 'million', values: [266.9, 270.2, 272.7, 275.8, 278.7, 281.6] },
  { name: 'Population growth rate', category: 'Population', unit: '% per year', values: [1.19, 1.15, 0.92, 1.10, 1.05, 1.04] },
  { name: 'Urban population share', category: 'Population', unit: '%', values: [56.0, 56.6, 57.3, 57.9, 58.3, 58.6] },
  { name: 'Total fertility rate', category: 'Population', unit: 'children per woman', values: [2.28, 2.24, 2.20, 2.16, 2.12, 2.09] },
  { name: 'Life expectancy at birth', category: 'Population', unit: 'years', values: [71.5, 71.6, 71.7, 71.9, 72.1, 72.3] },
  { name: 'Real GDP growth', category: 'Economy', unit: '%', values: [5.02, -2.07, 3.70, 5.31, 5.05, 5.03] },
  { name: 'GDP per capita', category: 'Economy', unit: 'US$', values: [4174, 3912, 4349, 4783, 4919, 4960] },
  { name: 'Inflation (Dec, y/y)', category: 'Economy', unit: '%', values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57] },
  { name: 'Exports of goods', category: 'Economy', unit: 'US$ billion', values: [167.5, 163.2, 231.6, 292.0, 258.8, 264.7] },
  { name: 'Imports of goods', category: 'Economy', unit: 'US$ billion', values: [170.7, 141.6, 196.2, 237.4, 221.9, 233.7] },
  { name: 'Trade balance', category: 'Economy', unit: 'US$ billion', values: [-3.2, 21.6, 35.4, 54.5, 36.9, 31.0] },
  { name: 'Open unemployment rate (Aug)', category: 'Employment & social', unit: '%', values: [5.23, 7.07, 6.49, 5.86, 5.32, 4.91] },
  { name: 'Labour force participation (Aug)', category: 'Employment & social', unit: '%', values: [67.53, 67.80, 67.80, 68.63, 69.48, 70.63] },
  { name: 'Poverty rate (Mar)', category: 'Employment & social', unit: '%', values: [9.41, 9.78, 10.14, 9.54, 9.36, 9.03] },
  { name: 'Gini ratio (Mar)', category: 'Employment & social', unit: 'index', values: [0.382, 0.381, 0.384, 0.381, 0.388, 0.379] },
  { name: 'Human Development Index', category: 'Employment & social', unit: 'index', values: [71.92, 71.94, 72.29, 72.91, 73.55, 74.20] },
  { name: 'Mean years of schooling', category: 'Employment & social', unit: 'years', values: [8.34, 8.48, 8.54, 8.69, 8.77, 8.85] },
  { name: 'Internet users', category: 'Economy', unit: '% of population', values: [47.7, 53.7, 62.1, 66.5, 69.2, 72.4] },
];
