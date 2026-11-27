// A deal finder: the deal list with search and filters, and a page for each
// deal, on hash routes. The deals are in data.js, so the site needs no network
// to show them; each deal links out to its store.
//
//   #/            the list, with search, category / store / discount filters
//                 and sorting
//   #/deal/<id>   one deal, with its cross-store comparison
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CATEGORIES, STORES, deals } from './data.js';
import { deal, grid, missing, percentOff, saving } from './views.js';

const app = document.getElementById('app');

const state = { q: '', category: 'All', store: 'All', minOff: 0, sort: 'discount' };

const SORTS = {
  discount: { label: 'Best discount', fn: (a, b) => percentOff(b) - percentOff(a) || saving(b) - saving(a) },
  saving: { label: 'Biggest saving', fn: (a, b) => saving(b) - saving(a) },
  price: { label: 'Lowest price', fn: (a, b) => a.price - b.price },
  newlow: { label: 'New lows first', fn: (a, b) => (a.verdict === 'new-low' ? 0 : 1) - (b.verdict === 'new-low' ? 0 : 1) || percentOff(b) - percentOff(a) },
};

function filtered() {
  const q = state.q.trim().toLowerCase();
  return deals
    .filter((d) => q === '' || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q))
    .filter((d) => state.category === 'All' || d.category === state.category)
    .filter((d) => state.store === 'All' || d.store === state.store)
    .filter((d) => percentOff(d) >= state.minOff)
    .slice()
    .sort(SORTS[state.sort].fn);
}

function option(value, label, current) {
  return `<option value="${value}"${value === current ? ' selected' : ''}>${label}</option>`;
}

function statsLine(shown) {
  const newLows = deals.filter((d) => d.verdict === 'new-low').length;
  const offs = deals.map(percentOff).sort((a, b) => a - b);
  const median = offs[Math.floor(offs.length / 2)];
  return `<p class="stats">${deals.length} deals checked · ${newLows} new lows · median ${median}% off · showing ${shown.length}</p>`;
}

function list() {
  const shown = filtered();
  return `<h1>Black Friday deals, checked</h1>
<p class="intro">Real Black Friday and Cyber Monday prices, each read from a named source on Nov 27, 2026 — with an honest verdict on whether it is really a deal.</p>
${statsLine(shown)}
<form class="controls" id="controls">
  <label>Search <input id="q" type="search" placeholder="AirPods, TV, LEGO…" value="${state.q.replace(/"/g, '&quot;')}"></label>
  <label>Category <select id="category">${option('All', 'All categories', state.category)}${CATEGORIES.map((c) => option(c, c, state.category)).join('')}</select></label>
  <label>Store <select id="store">${option('All', 'All stores', state.store)}${STORES.map((s) => option(s, s, state.store)).join('')}</select></label>
  <label>Discount <select id="minOff">${option('0', 'Any discount', String(state.minOff))}${option('25', '25% off or more', String(state.minOff))}${option('40', '40% off or more', String(state.minOff))}${option('50', '50% off or more', String(state.minOff))}</select></label>
  <label>Sort <select id="sort">${Object.entries(SORTS).map(([k, v]) => option(k, v.label, state.sort)).join('')}</select></label>
</form>
${grid(shown)}`;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Price Check`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'Price Check — Black Friday deals, checked';
    app.innerHTML = list();
    const form = document.getElementById('controls');
    form.addEventListener('input', () => {
      state.q = document.getElementById('q').value;
      state.category = document.getElementById('category').value;
      state.store = document.getElementById('store').value;
      state.minOff = Number(document.getElementById('minOff').value);
      state.sort = document.getElementById('sort').value;
      const shown = filtered();
      const stats = app.querySelector('.stats');
      if (stats) stats.outerHTML = statsLine(shown);
      const gridEl = app.querySelector('.grid, .empty');
      if (gridEl) gridEl.outerHTML = grid(shown);
    });
    form.addEventListener('submit', (e) => e.preventDefault());
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
