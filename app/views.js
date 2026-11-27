// NusaData views — one render function per page. Each returns the HTML for the
// main panel; interactive controls are wired up in main.js after rendering.

function statCards() {
  return `<div class="cards">${HEADLINE.map(c => `
    <article class="card">
      <p class="card-label">${c.label}</p>
      <p class="card-value">${c.value}</p>
      <p class="card-sub">${c.sub}</p>
      <p class="card-delta">${c.delta}</p>
      <p class="card-source">Source: ${c.source}</p>
    </article>`).join('')}</div>`;
}

function viewOverview() {
  return `
  <section class="hero">
    <h2>Indonesia at a glance</h2>
    <p>The world\u2019s fourth most populous country — 281.6 million people across 38 provinces and
    more than 17,000 islands — growing steadily, urbanising quickly, and lifting its poverty rate
    below 10 percent for the first time. Start here, then dig into population, the economy, and
    work &amp; society.</p>
  </section>
  ${statCards()}
  <div class="grid-2">
    <section class="panel">
      <h3>Population growth, 2000–2024</h3>
      ${lineChart(POPULATION_TREND)}
      <p class="note">${POPULATION_TREND.note}</p>
      <p class="source">Source: ${POPULATION_TREND.source}</p>
    </section>
    <section class="panel">
      <h3>Where people live, ${URBAN_RURAL.year}</h3>
      ${donutChart([['Urban', URBAN_RURAL.urban], ['Rural', URBAN_RURAL.rural]], '58.6% urban')}
      <p class="note">Nearly three in five Indonesians now live in urban areas, up from about half in 2010.</p>
      <p class="source">Source: ${URBAN_RURAL.source}</p>
    </section>
  </div>
  <section class="panel">
    <h3>Explore the numbers</h3>
    <div class="link-cards">
      <a href="#/population"><strong>Population</strong><span>Provinces, age structure, urbanisation</span></a>
      <a href="#/economy"><strong>Economy</strong><span>Growth, sectors, prices and trade</span></a>
      <a href="#/social"><strong>Work &amp; society</strong><span>Jobs, poverty and human development</span></a>
      <a href="#/explorer"><strong>Indicator explorer</strong><span>Search 18 indicators across 2019–2024</span></a>
    </div>
  </section>`;
}

function provinceRows(rows) {
  return rows.map((r, i) => `<tr><td>${i + 1}</td><td>${r[0]}</td><td class="num">${r[1].toFixed(2)}</td>
    <td class="num">${(r[1] / 281.6 * 100).toFixed(1)}%</td></tr>`).join('');
}

function viewPopulation() {
  const top = [...PROVINCES].sort((a, b) => b[1] - a[1]).slice(0, 10);
  return `
  <section class="hero">
    <h2>Population</h2>
    <p>Indonesia\u2019s 281.6 million people are unevenly spread: Java\u2019s three largest provinces alone hold
    130 million, while the six Papuan provinces together hold under 6 million. The median age is about
    30 — a young country, but ageing: the 65+ share has doubled since 2000.</p>
  </section>
  <div class="grid-2">
    <section class="panel">
      <h3>Age structure, 2024</h3>
      ${pyramidChart(AGE_PYRAMID)}
      <p class="note">Share of the population in each five-year age group, percent. The wide base of the
      1990s pyramid has narrowed; the bulge is now in the working ages 20–39.</p>
      <p class="source">Source: BPS population projection, 2024</p>
    </section>
    <section class="panel">
      <h3>Ten largest provinces</h3>
      ${barChart(top.map(r => [r[0], r[1]]), { unit: ' M' })}
      <p class="note">Population in millions, mid-2024. West Java alone has more people than Spain.</p>
      <p class="source">Source: BPS provincial estimates, 2024</p>
    </section>
  </div>
  <section class="panel">
    <h3>Population by province — all 38</h3>
    <p class="note">Click a column heading to sort. Millions of people, mid-2024 estimates.</p>
    <div class="table-scroll">
    <table class="data" id="province-table">
      <thead><tr>
        <th>#</th>
        <th><button class="th-sort" data-sort="name">Province</button></th>
        <th class="num"><button class="th-sort" data-sort="pop">Population (M)</button></th>
        <th class="num">Share</th>
      </tr></thead>
      <tbody>${provinceRows([...PROVINCES].sort((a, b) => b[1] - a[1]))}</tbody>
    </table>
    </div>
    <p class="source">Source: BPS provincial population estimates, 2024. Shares are of the 281.6 M national total.</p>
  </section>`;
}

function viewEconomy() {
  return `
  <section class="hero">
    <h2>Economy</h2>
    <p>Southeast Asia\u2019s largest economy has grown at about 5 percent a year for a decade, interrupted
    only by the pandemic. Manufacturing is the biggest single sector, inflation is back inside the
    central bank\u2019s target band, and the trade surplus has run for more than four straight years.</p>
  </section>
  <div class="grid-2">
    <section class="panel">
      <h3>Real GDP growth, 2015–2024</h3>
      ${lineChart(GDP_GROWTH, { color: '#3f6fb5' })}
      <p class="note">${GDP_GROWTH.note}</p>
      <p class="source">Source: ${GDP_GROWTH.source}</p>
    </section>
    <section class="panel">
      <h3>Inflation, 2015–2024</h3>
      ${lineChart(INFLATION_TREND, { color: '#c4544a' })}
      <p class="note">${INFLATION_TREND.note}</p>
      <p class="source">Source: ${INFLATION_TREND.source}</p>
    </section>
  </div>
  <div class="grid-2">
    <section class="panel">
      <h3>GDP by sector, 2024</h3>
      ${barChart(GDP_SECTORS, { unit: '%' })}
      <p class="note">Share of GDP at current prices, percent. Services together now outweigh
      agriculture, mining and manufacturing combined.</p>
      <p class="source">Source: BPS national accounts, 2024</p>
    </section>
    <section class="panel">
      <h3>Trade in goods, ${TRADE.year}</h3>
      <div class="trade-figures">
        <div><p class="card-label">Exports</p><p class="card-value">US$${TRADE.exports} B</p></div>
        <div><p class="card-label">Imports</p><p class="card-value">US$${TRADE.imports} B</p></div>
        <div><p class="card-label">Surplus</p><p class="card-value">US$${(TRADE.exports - TRADE.imports).toFixed(1)} B</p></div>
      </div>
      <h4>Top export products, US$ billion</h4>
      ${barChart(TRADE.topExports, { unit: ' B' })}
      <p class="note">${TRADE.note}</p>
      <p class="source">Source: ${TRADE.source}</p>
    </section>
  </div>`;
}

function viewSocial() {
  return `
  <section class="hero">
    <h2>Work &amp; society</h2>
    <p>Of 152.1 million people in the labour force in August 2024, 144.6 million were working and the
    unemployment rate fell to 4.91 percent — its lowest in over a decade. Poverty keeps trending down,
    and the Human Development Index reached 74.20 in 2024, though it ranges from 84 in Jakarta to 54
    in Highland Papua.</p>
  </section>
  <div class="cards">
    <article class="card"><p class="card-label">Labour force</p><p class="card-value">${LABOUR.labourForce} M</p><p class="card-sub">${LABOUR.period}</p><p class="card-source">Source: ${LABOUR.source}</p></article>
    <article class="card"><p class="card-label">Employed</p><p class="card-value">${LABOUR.employed} M</p><p class="card-sub">Participation ${LABOUR.participation}%</p><p class="card-source">Source: ${LABOUR.source}</p></article>
    <article class="card"><p class="card-label">Unemployed</p><p class="card-value">${LABOUR.unemployed} M</p><p class="card-sub">Rate 4.91%</p><p class="card-source">Source: ${LABOUR.source}</p></article>
  </div>
  <div class="grid-2">
    <section class="panel">
      <h3>Unemployment rate, 2015–2024</h3>
      ${lineChart(UNEMPLOYMENT_TREND, { color: '#e8a33d' })}
      <p class="note">${UNEMPLOYMENT_TREND.note}</p>
      <p class="source">Source: ${UNEMPLOYMENT_TREND.source}</p>
    </section>
    <section class="panel">
      <h3>Poverty rate, 2015–2024</h3>
      ${lineChart(POVERTY_TREND, { color: '#7a5fb0' })}
      <p class="note">${POVERTY_TREND.note}</p>
      <p class="source">Source: ${POVERTY_TREND.source}</p>
    </section>
  </div>
  <div class="grid-2">
    <section class="panel">
      <h3>Unemployment by education, Aug 2024</h3>
      ${barChart(LABOUR.byEducation, { unit: '%' })}
      <p class="note">${LABOUR.note}</p>
      <p class="source">Source: ${LABOUR.source}</p>
    </section>
    <section class="panel">
      <h3>Human Development Index by province, 2024</h3>
      ${barChart(HDI_PROVINCES, { unit: '', max: 100 })}
      <p class="note">BPS Human Development Index (IPM), 0–100. Jakarta, Yogyakarta and East Kalimantan
      lead; the Papuan provinces trail by a wide margin — the country\u2019s sharpest development gap.</p>
      <p class="source">Source: BPS human development statistics, 2024</p>
    </section>
  </div>
  <section class="panel">
    <h3>Where people work</h3>
    ${donutChart(LABOUR.bySector.slice(0, 7).concat([['All other', 16.2]]), '144.6 M jobs')}
    <p class="note">Employment by sector, share of all jobs, August 2024. Agriculture remains the largest
    employer even as its share shrinks every year.</p>
    <p class="source">Source: ${LABOUR.source}</p>
  </section>`;
}

function explorerRows(list) {
  if (!list.length) return `<tr><td colspan="9" class="empty">No indicator matches your search. Try a different word or category.</td></tr>`;
  return list.map(ind => `<tr class="ind-row" data-name="${ind.name}" tabindex="0">
    <td><strong>${ind.name}</strong><br><span class="ind-cat">${ind.category} · ${ind.unit}</span></td>
    ${ind.values.map(v => `<td class="num">${v}</td>`).join('')}
  </tr>`).join('');
}

function viewExplorer() {
  return `
  <section class="hero">
    <h2>Indicator explorer</h2>
    <p>Search and filter ${INDICATORS.length} headline indicators over 2019–2024. Click any row to chart it.</p>
  </section>
  <section class="panel">
    <div class="controls">
      <label>Search <input type="search" id="explorer-search" placeholder="e.g. poverty, GDP, fertility"></label>
      <label>Category
        <select id="explorer-category">
          <option value="">All categories</option>
          <option>Population</option>
          <option>Economy</option>
          <option>Employment &amp; social</option>
        </select>
      </label>
      <p class="note" id="explorer-count"></p>
    </div>
    <div class="table-scroll">
    <table class="data" id="explorer-table">
      <thead><tr><th>Indicator</th>${EXPLORER_YEARS.map(y => `<th class="num">${y}</th>`).join('')}</tr></thead>
      <tbody>${explorerRows(INDICATORS)}</tbody>
    </table>
    </div>
    <div id="explorer-chart"></div>
    <p class="source">Source: compiled from BPS – Statistics Indonesia releases, 2019–2024. Poverty and Gini are March figures; unemployment and participation are August figures.</p>
  </section>`;
}

const VIEWS = {
  '/': { title: 'Overview', render: viewOverview },
  '/population': { title: 'Population', render: viewPopulation },
  '/economy': { title: 'Economy', render: viewEconomy },
  '/social': { title: 'Work & society', render: viewSocial },
  '/explorer': { title: 'Indicator explorer', render: viewExplorer },
};
