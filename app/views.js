// Rendering for the list and the detail page. All markup is built from the
// deal data in deals.js — nothing is fetched, nothing is hard-coded twice.

import { CHECKED_LABEL, deals, discountOf, signalLabel, CATEGORIES, STORES } from "./deals.js";
import { applyFilters, hasActiveFilters, sameProductAtOtherStores, stats } from "./filters.js";

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function signalBadge(deal) {
  return `<span class="signal ${deal.signal}">${signalLabel(deal.signal)}</span>`;
}

function cardHtml(deal) {
  const off = discountOf(deal);
  return `<li class="card">
    <h3><a href="#/deal/${deal.id}">${escapeHtml(deal.title)}</a></h3>
    <div class="meta"><span class="chip store">${escapeHtml(deal.store)}</span><span class="chip">${escapeHtml(deal.category)}</span></div>
    <div class="prices"><span class="now">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="off">-${off}%</span></div>
    ${signalBadge(deal)}
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    <p class="checked">Checked ${CHECKED_LABEL} · Source: ${escapeHtml(deal.source)}</p>
    <div class="actions">
      <a class="btn" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)}</a>
      <a class="btn ghost" href="#/deal/${deal.id}">Details</a>
    </div>
  </li>`;
}

function optionList(values, current, allLabel) {
  const opts = [`<option value="All"${current === "All" ? " selected" : ""}>${allLabel}</option>`];
  for (const v of values) {
    opts.push(`<option value="${escapeHtml(v)}"${current === v ? " selected" : ""}>${escapeHtml(v)}</option>`);
  }
  return opts.join("");
}

export function listHtml(state) {
  const shown = applyFilters(state);
  const s = stats();
  const controls = `<section class="controls" aria-label="Search and filters">
    <div class="field search"><label for="q">Search deals</label><input id="q" type="search" placeholder="Try &quot;AirPods&quot; or &quot;TV&quot;" value="${escapeHtml(state.query)}"></div>
    <div class="field"><label for="cat">Category</label><select id="cat">${optionList(CATEGORIES, state.category, "All categories")}</select></div>
    <div class="field"><label for="store">Store</label><select id="store">${optionList(STORES, state.store, "All stores")}</select></div>
    <div class="field"><label for="minoff">Min. discount</label><select id="minoff">
      <option value="0"${state.minOff === 0 ? " selected" : ""}>Any discount</option>
      <option value="30"${state.minOff === 30 ? " selected" : ""}>30% off or more</option>
      <option value="50"${state.minOff === 50 ? " selected" : ""}>50% off or more</option>
    </select></div>
    <div class="field"><label for="sig">Verdict</label><select id="sig">
      <option value="All"${state.signal === "All" ? " selected" : ""}>Every verdict</option>
      <option value="low"${state.signal === "low" ? " selected" : ""}>All-time lows only</option>
      <option value="strong"${state.signal === "strong" ? " selected" : ""}>Strong prices only</option>
    </select></div>
    <div class="field"><label for="sort">Sort by</label><select id="sort">
      <option value="discount"${state.sort === "discount" ? " selected" : ""}>Biggest discount</option>
      <option value="signal"${state.sort === "signal" ? " selected" : ""}>Best verdict first</option>
      <option value="price-asc"${state.sort === "price-asc" ? " selected" : ""}>Lowest price</option>
      <option value="price-desc"${state.sort === "price-desc" ? " selected" : ""}>Highest price</option>
    </select></div>
  </section>`;
  const statsHtml = `<section class="stats" aria-label="Finder summary">
    <div class="stat"><b>${s.count}</b><span>deals checked</span></div>
    <div class="stat"><b>${s.stores}</b><span>stores</span></div>
    <div class="stat"><b>${s.categories}</b><span>categories</span></div>
    <div class="stat"><b>${s.avgOff}%</b><span>average discount</span></div>
    <div class="stat"><b>${s.bestOff}%</b><span>biggest discount</span></div>
    <div class="stat"><b>${s.lows}</b><span>all-time lows</span></div>
  </section>`;
  const count = `<p class="count">Showing <strong>${shown.length}</strong> of ${deals.length} deals · prices checked ${CHECKED_LABEL}${hasActiveFilters(state) ? ` · <button class="linklike" id="clear-filters" type="button">Clear all filters</button>` : ""}</p>`;
  const body = shown.length
    ? `<ul class="deals">${shown.map(cardHtml).join("")}</ul>`
    : `<div class="empty"><p><strong>No deals match.</strong></p><p>Loosen a filter or clear the search box.</p></div>`;
  return statsHtml + controls + count + body;
}

export function detailHtml(deal) {
  const off = discountOf(deal);
  const others = sameProductAtOtherStores(deal);
  const compare = others.length
    ? `<section class="compare"><h3>Same product at other stores</h3><ul>${others
        .map((o) => `<li><strong>${escapeHtml(o.store)}</strong> — ${money(o.price)} (was ${money(o.was)}, -${discountOf(o)}%)</li>`)
        .join("")}</ul><p>${others.every((o) => o.price === deal.price)
          ? "Same price everywhere this year — buy from the store whose shipping or returns suit you."
          : "Prices differ between stores — the cheapest one is marked by its discount above."}</p></section>`
    : "";
  return `<article class="detail">
    <a class="back" href="#/">&larr; All deals</a>
    <h2>${escapeHtml(deal.title)}</h2>
    <div class="meta"><span class="chip store">${escapeHtml(deal.store)}</span><span class="chip">${escapeHtml(deal.category)}</span></div>
    <div class="prices"><span class="now">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="off">-${off}% · save ${money(deal.was - deal.price)}</span></div>
    ${signalBadge(deal)}
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    <dl>
      <dt>Store</dt><dd>${escapeHtml(deal.store)}</dd>
      <dt>Category</dt><dd>${escapeHtml(deal.category)}</dd>
      <dt>Sale price</dt><dd>${money(deal.price)}</dd>
      <dt>Usual price</dt><dd>${money(deal.was)}</dd>
      <dt>Discount</dt><dd>-${off}% (save ${money(deal.was - deal.price)})</dd>
      <dt>Price checked</dt><dd>${CHECKED_LABEL}</dd>
      <dt>Source</dt><dd>${escapeHtml(deal.source)}</dd>
    </dl>
    <div class="actions">
      <a class="btn" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)}</a>
      <a class="btn ghost" href="#/">Back to all deals</a>
    </div>
    ${compare}
  </article>`;
}

export function missingHtml() {
  return `<div class="empty"><p><strong>That deal is not here.</strong></p><p><a href="#/">Back to all deals</a></p></div>`;
}
