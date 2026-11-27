// NusaData app — hash router and control wiring. Rendering lives in views.js,
// data in data.js, charts in charts.js; this file only connects them.

const mainEl = document.getElementById('main');
const pageTitle = document.getElementById('page-title');

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return VIEWS[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  const view = VIEWS[route];
  document.title = `NusaData — ${view.title}`;
  pageTitle.textContent = view.title;
  mainEl.innerHTML = view.render();
  document.querySelectorAll('.nav a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route);
  });
  if (route === '/population') wireProvinceTable();
  if (route === '/explorer') wireExplorer();
  window.scrollTo(0, 0);
}

function wireProvinceTable() {
  const table = document.getElementById('province-table');
  let sortKey = 'pop', ascending = false;
  table.querySelectorAll('.th-sort').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (key === sortKey) ascending = !ascending; else { sortKey = key; ascending = key === 'name'; }
      const rows = [...PROVINCES].sort((a, b) => {
        const cmp = key === 'name' ? a[0].localeCompare(b[0]) : a[1] - b[1];
        return ascending ? cmp : -cmp;
      });
      table.querySelector('tbody').innerHTML = provinceRows(rows);
    });
  });
}

function wireExplorer() {
  const search = document.getElementById('explorer-search');
  const category = document.getElementById('explorer-category');
  const tbody = document.querySelector('#explorer-table tbody');
  const count = document.getElementById('explorer-count');
  const chartBox = document.getElementById('explorer-chart');

  function apply() {
    const q = search.value.trim().toLowerCase();
    const cat = category.value;
    const list = INDICATORS.filter(ind =>
      (!q || ind.name.toLowerCase().includes(q)) && (!cat || ind.category === cat));
    tbody.innerHTML = explorerRows(list);
    count.textContent = `${list.length} of ${INDICATORS.length} indicators shown`;
    wireRows();
  }

  function wireRows() {
    tbody.querySelectorAll('.ind-row').forEach(row => {
      const open = () => {
        const ind = INDICATORS.find(i => i.name === row.dataset.name);
        if (!ind) return;
        chartBox.innerHTML = `<h3>${ind.name} (${ind.unit})</h3>` +
          lineChart({ years: EXPLORER_YEARS, values: ind.values }, { color: '#0e7a6d' }) +
          `<p class="note">Values for 2019–2024. Source: BPS – Statistics Indonesia.</p>`;
        chartBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      row.addEventListener('click', open);
      row.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
    });
  }

  search.addEventListener('input', apply);
  category.addEventListener('change', apply);
  apply();
}

window.addEventListener('hashchange', render);
render();
