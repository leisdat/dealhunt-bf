// main.js — DealHunt BF entry point: wires the controls to the filters,
// renders the grid, the Top Steals rail, the detail panel and the compare
// tray. Runs entirely from local files; no network calls.

import { DEALS } from "./deals.js";
import { VERDICTS } from "./verdict.js";
import { applyFilters, sortDeals, categoriesOf, storesOf } from "./filters.js";
import { dealCard, detailHTML, statsHTML, topStealsHTML, compareTableHTML, crossStoreGroups } from "./render.js";

const state = { query: "", category: "All", store: "All", minDiscount: 0, verdict: "All", sort: "discount" };
const tray = new Set();
const groups = crossStoreGroups(DEALS);

const grid = document.getElementById("grid");
const count = document.getElementById("count");
const detail = document.getElementById("detail");
const detailBody = document.getElementById("detail-body");
const trayEl = document.getElementById("tray");
const trayItems = document.getElementById("tray-items");
const compareBox = document.getElementById("compare-box");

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
document.getElementById("steals").innerHTML = topStealsHTML(DEALS);

function wireButtons(root) {
  root.querySelectorAll("[data-detail]").forEach((btn) =>
    btn.addEventListener("click", () => openDetail(btn.getAttribute("data-detail"))));
  root.querySelectorAll("[data-tray]").forEach((btn) =>
    btn.addEventListener("click", () => toggleTray(btn.getAttribute("data-tray"))));
}

function render() {
  const shown = sortDeals(applyFilters(DEALS, state), state.sort);
  grid.innerHTML = shown.length
    ? shown.map((d) => dealCard(d, groups, tray.has(d.id))).join("")
    : `<p class="empty">No deals match that combination — try widening the discount or clearing the search.</p>`;
  count.textContent = `Showing ${shown.length} of ${DEALS.length} checked deals`;
  wireButtons(grid);
}

function openDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) return;
  detailBody.innerHTML = detailHTML(deal, groups);
  detail.hidden = false;
  detail.scrollIntoView({ behavior: "smooth", block: "start" });
}
document.getElementById("detail-close").addEventListener("click", () => { detail.hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") detail.hidden = true; });

function toggleTray(id) {
  if (tray.has(id)) tray.delete(id);
  else {
    if (tray.size >= 3) { trayEl.classList.add("shake"); setTimeout(() => trayEl.classList.remove("shake"), 350); return; }
    tray.add(id);
  }
  renderTray();
  render();
}

function renderTray() {
  const picked = [...tray].map((id) => DEALS.find((d) => d.id === id)).filter(Boolean);
  trayEl.hidden = picked.length === 0;
  trayItems.innerHTML = picked.map((d) =>
    `<span class="tray-chip">${d.name} — ${d.store} <button type="button" data-untray="${d.id}" aria-label="Remove ${d.name} from compare tray">✕</button></span>`).join("");
  trayItems.querySelectorAll("[data-untray]").forEach((btn) =>
    btn.addEventListener("click", () => toggleTray(btn.getAttribute("data-untray"))));
  document.getElementById("tray-compare").disabled = picked.length < 2;
  document.getElementById("tray-count").textContent = `${picked.length} of 3 picked`;
  if (picked.length < 2) compareBox.hidden = true;
}
document.getElementById("tray-clear").addEventListener("click", () => { tray.clear(); renderTray(); render(); });
document.getElementById("tray-compare").addEventListener("click", () => {
  const picked = [...tray].map((id) => DEALS.find((d) => d.id === id)).filter(Boolean);
  compareBox.innerHTML = compareTableHTML(picked);
  compareBox.hidden = false;
  wireButtons(compareBox);
  compareBox.scrollIntoView({ behavior: "smooth", block: "start" });
});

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

wireButtons(document.getElementById("steals-wrap"));
render();
