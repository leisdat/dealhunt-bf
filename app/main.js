// main.js — DealHunt BF entry point: wires the controls to the filters
// and renders the grid. Runs entirely from local files; no network calls.

import { DEALS } from "./deals.js";
import { VERDICTS } from "./verdict.js";
import { applyFilters, sortDeals, categoriesOf, storesOf } from "./filters.js";
import { dealCard, detailHTML, statsHTML } from "./render.js";

const state = { query: "", category: "All", store: "All", minDiscount: 0, verdict: "All", sort: "discount" };

const grid = document.getElementById("grid");
const count = document.getElementById("count");
const detail = document.getElementById("detail");
const detailBody = document.getElementById("detail-body");

function fillSelect(id, values, allLabel) {
  const el = document.getElementById(id);
  el.innerHTML = `<option value="All">${allLabel}</option>` +
    values.map((v) => `<option value="${v}">${v}</option>`).join("");
}
fillSelect("f-category", categoriesOf(DEALS), "All categories");
fillSelect("f-store", storesOf(DEALS), "All stores");
document.getElementById("f-verdict").innerHTML =
  `<option value="All">Any verdict</option>` + VERDICTS.map((v) => `<option value="${v.key}">${v.label}</option>`).join("");
document.getElementById("stats").innerHTML = statsHTML(DEALS);

function render() {
  const shown = sortDeals(applyFilters(DEALS, state), state.sort);
  grid.innerHTML = shown.length
    ? shown.map(dealCard).join("")
    : `<p class="empty">No deals match that combination — try widening the discount or clearing the search.</p>`;
  count.textContent = `Showing ${shown.length} of ${DEALS.length} checked deals`;
  grid.querySelectorAll("[data-detail]").forEach((btn) =>
    btn.addEventListener("click", () => openDetail(btn.getAttribute("data-detail"))));
}

function openDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) return;
  detailBody.innerHTML = detailHTML(deal);
  detail.hidden = false;
  detail.scrollIntoView({ behavior: "smooth", block: "start" });
}
document.getElementById("detail-close").addEventListener("click", () => { detail.hidden = true; });

document.getElementById("f-search").addEventListener("input", (e) => { state.query = e.target.value; render(); });
document.getElementById("f-category").addEventListener("change", (e) => { state.category = e.target.value; render(); });
document.getElementById("f-store").addEventListener("change", (e) => { state.store = e.target.value; render(); });
document.getElementById("f-verdict").addEventListener("change", (e) => { state.verdict = e.target.value; render(); });
document.getElementById("f-discount").addEventListener("input", (e) => {
  state.minDiscount = Number(e.target.value);
  document.getElementById("discount-label").textContent = state.minDiscount + "%+";
  render();
});
document.getElementById("f-sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
document.querySelectorAll("[data-quick]").forEach((chip) =>
  chip.addEventListener("click", () => {
    state.category = chip.getAttribute("data-quick");
    document.getElementById("f-category").value = state.category;
    render();
  }));

render();
