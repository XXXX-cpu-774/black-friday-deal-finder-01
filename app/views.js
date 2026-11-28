// HTML for each page, built from the deal data. Every value is escaped before
// it goes into the page. A deal card shows the product, store, sale price,
// usual price, discount, verdict chip with its evidence, check time and source,
// and the link to the store. The detail page adds the cross-store comparison
// and the full "how we checked" note.

import { VERDICTS } from './data.js';

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saving = (d) => d.was - d.price;
export const day = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

export function verdictChip(d) {
  const v = VERDICTS[d.verdict];
  return `<span class="verdict verdict-${d.verdict}" title="${escape(v.note)}">${escape(v.label)}</span>`;
}

export function card(d) {
  return `<article class="card">
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="meta"><span class="store">${escape(d.store)}</span> · <span class="cat">${escape(d.category)}</span></p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saving(d))}</p>
  <p>${verdictChip(d)}</p>
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="checked">Checked ${day(d.checked)} · ${escape(d.source)}</p>
  <p><a class="buy" href="${escape(d.url)}" rel="noopener" target="_blank">Find it at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function grid(deals) {
  if (deals.length === 0) return '<p class="empty">No deal matches. Try clearing a filter.</p>';
  return `<div class="grid">${deals.map(card).join('')}</div>`;
}

export function compareTable(d) {
  if (!d.compare || d.compare.length === 0) return '';
  const rows = [{ store: d.store, price: d.price }, ...d.compare]
    .slice()
    .sort((a, b) => a.price - b.price)
    .map(
      (c, i) =>
        `<tr${i === 0 ? ' class="best"' : ''}><td>${escape(c.store)}</td><td>${usd(c.price)}</td><td>${i === 0 ? 'Lowest' : `+${usd(c.price - d.price)}`}</td></tr>`,
    )
    .join('');
  return `<h2>Same product, other stores</h2>
<table class="compare"><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>${rows}</tbody></table>
<p class="note">Other-store prices come from the same round of checks; the link above goes to the store with the lowest price we found.</p>`;
}

export function deal(d) {
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
<h1>${escape(d.title)}</h1>
<p class="meta"><span class="store">${escape(d.store)}</span> · <span class="cat">${escape(d.category)}</span></p>
<p class="price big">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
<p class="save">You save ${usd(saving(d))}</p>
<p>${verdictChip(d)}</p>
<p class="evidence">${escape(d.evidence)}</p>
<p><a class="buy" href="${escape(d.url)}" rel="noopener" target="_blank">Find it at ${escape(d.store)} ↗</a></p>
<dl>
  <dt>Checked</dt><dd>${day(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
  <dt>Verdict</dt><dd>${escape(VERDICTS[d.verdict].label)} — ${escape(VERDICTS[d.verdict].note)}</dd>
</dl>
${compareTable(d)}
<p class="note">Prices move fast on Black Friday weekend. The price above is the one the named source reported at the check time; always confirm the final price at the store before you pay.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
