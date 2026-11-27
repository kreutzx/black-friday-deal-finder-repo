// HTML for the deal finder pages. Every value is escaped before it goes
// into the page, and every number shown (discount, saving, verdict) is
// computed from the deal's two checked prices.

import { checkedLabel, escapeHtml, percentOff, savings, usd, usdWhole } from "./format.js";
import { verdictExplainer, verdictFor } from "./verdict.js";

export function dealCard(deal) {
  const pct = percentOff(deal);
  const verdict = verdictFor(deal);
  return `<article class="card">
  <div class="card-top"><span class="tag">${escapeHtml(deal.category)}</span><span class="store">${escapeHtml(deal.store)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(deal.id)}">${escapeHtml(deal.title)}</a></h3>
  <p class="prices"><span class="now">${usd(deal.price)}</span> <s class="was">${usd(deal.was)}</s> <span class="pct">−${pct}%</span></p>
  <p class="save">You save ${usd(savings(deal))}</p>
  <p><span class="verdict verdict-${verdict.tier}">${verdict.label}</span></p>
  <p class="checked">Checked ${checkedLabel(deal.checked)} · ${escapeHtml(deal.source)}</p>
  <p class="actions"><a class="btn" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} ↗</a> <a class="details" href="#/deal/${encodeURIComponent(deal.id)}">Details</a></p>
</article>`;
}

export function dealRows(dealList) {
  if (dealList.length === 0) {
    return '<p class="empty">No deal matches those filters. Clear the search or widen the discount range.</p>';
  }
  return `<div class="grid">${dealList.map(dealCard).join("")}</div>`;
}

export function filterBar(state, counts) {
  const categoryOptions = counts.categories
    .map(
      (c) =>
        `<option value="${escapeHtml(c)}"${state.category === c ? " selected" : ""}>${escapeHtml(c)} (${counts.byCategory[c]})</option>`,
    )
    .join("");
  const storeOptions = counts.stores
    .map(
      (s) =>
        `<option value="${escapeHtml(s)}"${state.store === s ? " selected" : ""}>${escapeHtml(s)} (${counts.byStore[s]})</option>`,
    )
    .join("");
  const minOff = state.minOff;
  return `<section class="filters" aria-label="Search and filter deals">
  <label class="search-label">Search <input id="q" type="search" placeholder="Try “AirPods”, “LEGO”, “TV”…" value="${escapeHtml(state.q)}"></label>
  <label>Category <select id="category"><option value="">All categories</option>${categoryOptions}</select></label>
  <label>Store <select id="store"><option value="">All stores</option>${storeOptions}</select></label>
  <label>Discount <select id="minoff">
    <option value="0"${minOff === 0 ? " selected" : ""}>Any discount</option>
    <option value="25"${minOff === 25 ? " selected" : ""}>25% off or more</option>
    <option value="40"${minOff === 40 ? " selected" : ""}>40% off or more</option>
    <option value="50"${minOff === 50 ? " selected" : ""}>50% off or more</option>
  </select></label>
  <label>Sort <select id="sort">
    <option value="discount"${state.sort === "discount" ? " selected" : ""}>Biggest discount</option>
    <option value="saving"${state.sort === "saving" ? " selected" : ""}>Biggest saving</option>
    <option value="price"${state.sort === "price" ? " selected" : ""}>Lowest price</option>
    <option value="name"${state.sort === "name" ? " selected" : ""}>Name A–Z</option>
  </select></label>
</section>`;
}

export function boardPage(state, counts, shown, total) {
  return `<h1>Black Friday deals, checked by hand</h1>
<p class="lede">Every price below was read on <strong>27 Nov 2026</strong> in a deals source that names the store — no invented prices, no stale sales. The verdict on each deal comes from the discount alone, and the evidence is printed on the card.</p>
${filterBar(state, counts)}
<p class="result-line" id="result-line">Showing <strong>${shown.length}</strong> of <strong>${total}</strong> deals · total savings across the board: <strong>${usdWhole(counts.totalSavings)}</strong></p>
${dealRows(shown)}`;
}

export function dealPage(deal, sameProduct) {
  const pct = percentOff(deal);
  const verdict = verdictFor(deal);
  const compare =
    sameProduct.length > 0
      ? `<section class="compare"><h2>Same product, other stores</h2><ul>${sameProduct
          .map(
            (other) =>
              `<li><strong>${escapeHtml(other.store)}</strong> — ${usd(other.price)} (${percentOff(other)}% off, usually ${usd(other.was)}) — <a href="#/deal/${encodeURIComponent(other.id)}">see it</a></li>`,
          )
          .join("")}</ul></section>`
      : "";
  const condition = deal.condition
    ? `<dt>Condition</dt><dd>${escapeHtml(deal.condition)}</dd>`
    : "";
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escapeHtml(deal.title)}</h1>
<p class="detail-prices"><span class="now big">${usd(deal.price)}</span> <s class="was big">${usd(deal.was)}</s> <span class="pct big">−${pct}%</span></p>
<p><span class="verdict verdict-${verdict.tier}">${verdict.label}</span> <span class="save">You save ${usd(savings(deal))}</span></p>
<p class="explainer">${escapeHtml(verdictExplainer(deal))}</p>
<dl class="facts">
  <dt>Store</dt><dd>${escapeHtml(deal.store)}</dd>
  <dt>Category</dt><dd>${escapeHtml(deal.category)}</dd>
  <dt>Sale price</dt><dd>${usd(deal.price)}</dd>
  <dt>Usual price</dt><dd>${usd(deal.was)}</dd>
  <dt>Discount</dt><dd>${pct}% off — ${usd(savings(deal))} saved</dd>
  <dt>Price checked</dt><dd>${checkedLabel(deal.checked)}</dd>
  <dt>Read in</dt><dd>${escapeHtml(deal.source)}</dd>
  <dt>Evidence</dt><dd>${escapeHtml(deal.note)}</dd>
  ${condition}
</dl>
<p><a class="btn" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View it at ${escapeHtml(deal.store)} ↗</a></p>
${compare}
<p class="method-note">Prices change fast on Black Friday — check the price in your cart before you pay. This page lists the price we read at the time above, and where we read it.</p>`;
}

export function missingPage() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
