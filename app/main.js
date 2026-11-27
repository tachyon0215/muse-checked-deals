// Checked Deals: a Black Friday / Cyber Monday deal finder. All deals live in
// data.js, so the site works fully offline; each deal links out to its store.
//
//   #/            the finder: search, category / store / discount filters, sort
//   #/deal/<id>   one deal, with its source, check time and same-product prices
//
// window.__shotReady is false while a page renders and true once it is shown.
import { deals } from './data.js';
import { card, dealView, listView, missingView } from './views.js';
import { dealScore, percentOff, saving, verdict } from './verdict.js';

const app = document.getElementById('app');
const SORTERS = {
  score: (a, b) => dealScore(b) - dealScore(a),
  pct: (a, b) => percentOff(b) - percentOff(a),
  save: (a, b) => saving(b) - saving(a),
  low: (a, b) => a.price - b.price,
};

function applyFilters() {
  const q = document.getElementById('q').value.trim().toLowerCase();
  const cat = document.getElementById('cat').value;
  const store = document.getElementById('store').value;
  const disc = Number(document.getElementById('disc').value);
  const verd = document.getElementById('verd').value;
  const sort = document.getElementById('sort').value;
  const shown = deals
    .filter((d) => (q === '' || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)))
    .filter((d) => cat === '' || d.category === cat)
    .filter((d) => store === '' || d.store === store)
    .filter((d) => percentOff(d) >= disc)
    .filter((d) => verd === '' || verdict(d).key === verd || (verd === 'good' && verdict(d).key === 'real'))
    .sort(SORTERS[sort]);
  document.getElementById('count').textContent = shown.length === deals.length
    ? `Showing all ${shown.length} listings.`
    : `Showing ${shown.length} of ${deals.length} listings.`;
  document.getElementById('results').innerHTML = shown.length
    ? shown.map(card).join('')
    : '<p class="none">No deal matches those filters. Try widening the discount or clearing the search.</p>';
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Checked Deals`;
    app.innerHTML = found ? dealView(found) : missingView();
  } else {
    document.title = 'Checked Deals — real Black Friday deals, verified Nov 27, 2026';
    app.innerHTML = listView();
    for (const id of ['q', 'cat', 'store', 'disc', 'verd', 'sort']) {
      document.getElementById(id).addEventListener('input', applyFilters);
      document.getElementById(id).addEventListener('change', applyFilters);
    }
    applyFilters();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
