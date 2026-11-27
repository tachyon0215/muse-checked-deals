// HTML for each view, built from the deal data. Every value is escaped first.
import { deals } from './data.js';
import { dealScore, percentOff, saving, verdict } from './verdict.js';

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

export const categories = () => [...new Set(deals.map((d) => d.category))].sort();
export const stores = () => [...new Set(deals.map((d) => d.store))].sort();

// Other listings of the same product (same title, different store).
export const alternatives = (d) => deals.filter((x) => x.title === d.title && x.id !== d.id);

export function card(d) {
  const v = verdict(d);
  const alts = alternatives(d);
  const altLine = alts.length
    ? `<p class="alt">Also at ${alts.map((a) => `${escape(a.store)} ${usd(a.price)}`).join(' · ')}</p>`
    : '';
  return `<article class="card v-${v.key}">
  <div class="card-top"><span class="badge badge-${v.key}">${v.label}</span><span class="score" title="Deal score">${dealScore(d)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off · save ${usd(saving(d))}</span></p>
  ${altLine}
  <p class="checked">Checked ${day(d.checked)}</p>
  <p class="actions"><a class="buy" href="${escape(d.url)}" rel="noopener">See it at ${escape(d.store)}</a> <a href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

export function listView() {
  const top = [...deals].sort((a, b) => dealScore(b) - dealScore(a)).slice(0, 3);
  return `<section class="hero">
  <h1>Real Black Friday deals, checked by hand</h1>
  <p>${deals.length} listings from ${stores().length} stores, every price read in a named source on Black Friday, Nov 27, 2026 — with the usual price, the store link, when it was checked, and an honest verdict on whether it is really a deal.</p>
</section>
<section class="top"><h2>Top three right now</h2><div class="grid">${top.map(card).join('')}</div></section>
<section class="controls" aria-label="Search and filters">
  <label>Search <input id="q" type="search" placeholder="headphones, LEGO, Dyson…"></label>
  <label>Category <select id="cat"><option value="">All categories</option>${categories().map((c) => `<option>${escape(c)}</option>`).join('')}</select></label>
  <label>Store <select id="store"><option value="">All stores</option>${stores().map((s) => `<option>${escape(s)}</option>`).join('')}</select></label>
  <label>Discount <select id="disc"><option value="0">Any discount</option><option value="25">25% off or more</option><option value="40">40% off or more</option><option value="50">50% off or more</option></select></label>
  <label>Verdict <select id="verd"><option value="">Any verdict</option><option value="real">Real deals only</option><option value="good">Good price or better</option></select></label>
  <label>Sort <select id="sort"><option value="score">Best deal first</option><option value="pct">Biggest % off</option><option value="save">Biggest $ saving</option><option value="low">Lowest price</option></select></label>
</section>
<p id="count" class="count" role="status"></p>
<section id="results" class="grid"></section>
<section class="how"><h2>How the verdict works</h2>
<p>Each verdict is computed from the two prices on its card: <strong>Real deal</strong> needs at least 40% off and at least $40 saved; <strong>Good price</strong> is 30% off or more; <strong>Routine sale</strong> is 18–29% off; anything smaller is <strong>Barely a deal</strong>. Where a source warned that a list price had been raised this year, the card says so — judge those by the cash price, not the percentage.</p></section>`;
}

export function dealView(d) {
  const v = verdict(d);
  const alts = alternatives(d);
  const altBlock = alts.length
    ? `<h2>Same product, other stores</h2><ul class="alts">${alts.map((a) => `<li><a href="#/deal/${encodeURIComponent(a.id)}">${escape(a.store)} — ${usd(a.price)}</a> (${percentOff(a)}% off, checked ${day(a.checked)})</li>`).join('')}</ul>`
    : '';
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail v-${v.key}">
  <div class="card-top"><span class="badge badge-${v.key}">${v.label}</span><span class="score">${dealScore(d)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="verdict-hint">${escape(v.hint)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd><strong>${usd(d.price)}</strong></dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off — you save ${usd(saving(d))}</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
    <dt>Good to know</dt><dd>${escape(d.note)}</dd>
  </dl>
  <p><a class="buy big" href="${escape(d.url)}" rel="noopener">See it at ${escape(d.store)}</a></p>
  ${altBlock}
</article>`;
}

export function missingView() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
