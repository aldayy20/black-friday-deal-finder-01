// Search, filter and sort for the deal list. Every filter is pure: it takes
// the deals and a state object and returns a new array, so the list, the
// count and the detail page all read the same truth.

import { deals, discountOf, signalRank } from "./deals.js";

export function emptyState() {
  return { query: "", category: "All", store: "All", minOff: 0, signal: "All", sort: "discount" };
}

// True when the shopper narrowed the list at all, so the view can offer a
// one-tap way back to the full board.
export function hasActiveFilters(state) {
  return (
    state.query.trim() !== "" ||
    state.category !== "All" ||
    state.store !== "All" ||
    state.minOff !== 0 ||
    state.signal !== "All"
  );
}

export function resetState(state) {
  Object.assign(state, emptyState());
}

export function applyFilters(state) {
  const q = state.query.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (q && !(d.title.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountOf(d) < state.minOff) return false;
    if (state.signal !== "All" && d.signal !== state.signal) return false;
    return true;
  });
  switch (state.sort) {
    case "discount":
      out = out.slice().sort((a, b) => discountOf(b) - discountOf(a) || a.price - b.price);
      break;
    case "price-asc":
      out = out.slice().sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      out = out.slice().sort((a, b) => b.price - a.price);
      break;
    case "signal":
      out = out.slice().sort((a, b) => signalRank(a.signal) - signalRank(b.signal) || discountOf(b) - discountOf(a));
      break;
    default:
      break;
  }
  return out;
}

// The same product sold at more than one store, for the "compare" box on a
// detail page: every other deal whose title matches exactly.
export function sameProductAtOtherStores(deal) {
  return deals.filter((d) => d.title === deal.title && d.id !== deal.id);
}

export function stats() {
  const offs = deals.map(discountOf);
  return {
    count: deals.length,
    stores: new Set(deals.map((d) => d.store)).size,
    categories: new Set(deals.map((d) => d.category)).size,
    avgOff: Math.round(offs.reduce((a, b) => a + b, 0) / offs.length),
    bestOff: Math.max(...offs),
    lows: deals.filter((d) => d.signal === "low").length,
  };
}
