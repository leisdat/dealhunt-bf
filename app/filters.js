// filters.js — pure search / filter / sort logic for the deal list.
// Kept separate from rendering so the rules are easy to check:
// a deal shows only when it matches the search text AND the chosen
// category AND store AND minimum discount AND verdict (when set).

import { discountPct, verdictFor } from "./verdict.js";

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.name + " " + d.store + " " + d.cat).toLowerCase().includes(q)) return false;
    if (state.category !== "All" && d.cat !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (state.verdict !== "All" && verdictFor(d).key !== state.verdict) return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a),
    savings: (a, b) => (b.was - b.price) - (a.was - a.price),
    priceLow: (a, b) => a.price - b.price,
    priceHigh: (a, b) => b.price - a.price,
  }[sort] || ((a, b) => discountPct(b) - discountPct(a));
  return [...deals].sort(by);
}

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.cat))];
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}
