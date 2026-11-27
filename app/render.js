// render.js — turns deal data into the cards, Top Steals, cross-store
// comparisons, the compare table, the detail view and the hero stats.
// All artwork is inline SVG drawn here (no images load, no network calls).

import { SOURCES, CHECKED } from "./deals.js";
import { discountPct, verdictFor } from "./verdict.js";
import { money, savings, esc } from "./format.js";

const ART = {
  "TVs": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M9 21h6"/></svg>`,
  "Audio": `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>`,
  "Laptops & PC": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="10" rx="1.5"/><path d="M3 19h18l-2-3H5z"/></svg>`,
  "Gaming": `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8h10a5 5 0 0 1 5 5c0 1.9-1.4 3-3 3-1 0-1.7-.6-2.3-1.3H7.3C6.7 15.4 6 16 5 16c-1.6 0-3-1.1-3-3a5 5 0 0 1 5-5Z"/><path d="M8 11v3M6.5 12.5h3M16.8 11.2h.01M18.6 13.6h.01"/></svg>`,
  "Smart Home": `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/></svg>`,
  "Kitchen & Home": `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v7M10 3v7M8 10v11M8 3v4M18 3c-2 0-3.2 2.4-3.2 5 0 1.9 1.2 3.4 3.2 3.4V21"/></svg>`,
  "Phones & Tablets": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18.5h2"/></svg>`,
  "Toys": `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z"/></svg>`,
};
const artFor = (cat) => ART[cat] || ART["Toys"];

// Products sold by more than one store, grouped and price-sorted. The
// comparison lines on cards and in the detail view are computed from this —
// never typed by hand, so they cannot drift from the data.
export function crossStoreGroups(deals) {
  const byName = new Map();
  for (const d of deals) {
    if (!byName.has(d.name)) byName.set(d.name, []);
    byName.get(d.name).push(d);
  }
  const groups = new Map();
  for (const [name, list] of byName) {
    if (list.length > 1) groups.set(name, [...list].sort((a, b) => a.price - b.price));
  }
  return groups;
}

function compareLine(deal, groups) {
  const g = groups.get(deal.name);
  if (!g) return "";
  const cheapest = g[0];
  if (deal.id === cheapest.id) {
    const dearest = g[g.length - 1];
    return dearest.price > deal.price
      ? `<p class="vs"><strong>Cheapest here</strong> — ${money(dearest.price - deal.price)} less than at ${esc(dearest.store)}</p>`
      : `<p class="vs"><strong>Same price</strong> at ${g.filter((o) => o.id !== deal.id).map((o) => esc(o.store)).join(", ")}</p>`;
  }
  return `<p class="vs">Also at ${esc(cheapest.store)}: <strong>${money(cheapest.price)}</strong> — save ${money(deal.price - cheapest.price)} there</p>`;
}

export function dealCard(deal, groups, inTray) {
  const v = verdictFor(deal);
  return `<article class="card">
    <div class="art">${artFor(deal.cat)}</div>
    <div class="card-main">
      <p class="badges"><span class="badge ${v.cls}">${v.label}</span><span class="pct">−${discountPct(deal)}%</span></p>
      <h3>${esc(deal.name)}</h3>
      <p class="store">${esc(deal.store)} · ${esc(deal.cat)}</p>
      <p class="price"><strong>${money(deal.price)}</strong> <s>${money(deal.was)}</s> <span class="save">You save ${money(savings(deal))}</span></p>
      ${compareLine(deal, groups)}
      <p class="actions">
        <button type="button" class="btn" data-detail="${deal.id}">Details</button>
        <button type="button" class="btn ghost" data-tray="${deal.id}" aria-pressed="${inTray}">${inTray ? "✓ In tray" : "+ Compare"}</button>
      </p>
      <p class="meta">Checked ${CHECKED} · Read in ${esc(SOURCES[deal.src].name)}</p>
    </div>
  </article>`;
}

export function topStealsHTML(deals) {
  const top = [...deals]
    .sort((a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a))
    .slice(0, 10);
  return top.map((d, i) => `<li>
    <button type="button" class="steal" data-detail="${d.id}">
      <span class="rank">${i + 1}</span>
      <span class="steal-main"><span class="steal-name">${esc(d.name)}</span>
      <span class="steal-sub">${esc(d.store)} · you save ${money(savings(d))}</span></span>
      <span class="steal-price"><strong>${money(d.price)}</strong> <s>${money(d.was)}</s></span>
      <span class="badge ${verdictFor(d).cls}">−${discountPct(d)}%</span>
    </button></li>`).join("");
}

export function statsHTML(deals) {
  const real = deals.filter((d) => verdictFor(d).key === "real").length;
  const avg = Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / deals.length);
  const total = deals.reduce((s, d) => s + savings(d), 0);
  const stores = new Set(deals.map((d) => d.store)).size;
  const compared = [...crossStoreGroups(deals).values()].reduce((s, g) => s + g.length, 0);
  return `<dl class="stat-grid">
    <div><dt>Deals checked</dt><dd>${deals.length}</dd></div>
    <div><dt>Real Deals ≥50% off</dt><dd>${real}</dd></div>
    <div><dt>Average discount</dt><dd>${avg}%</dd></div>
    <div><dt>Total savings on board</dt><dd>${money(total)}</dd></div>
    <div><dt>Stores tracked</dt><dd>${stores}</dd></div>
    <div><dt>Listings compared cross-store</dt><dd>${compared}</dd></div>
  </dl>`;
}

export function detailHTML(deal, groups) {
  const v = verdictFor(deal);
  const src = SOURCES[deal.src];
  const g = groups.get(deal.name);
  let versus = "";
  if (g) {
    const rows = g.map((o) => `<tr${o.id === deal.id ? ' class="here"' : ""}>
      <td>${esc(o.store)}</td><td><strong>${money(o.price)}</strong></td><td><s>${money(o.was)}</s></td>
      <td>−${discountPct(o)}%</td><td>${o.id === g[0].id ? "Cheapest" : "+" + money(o.price - g[0].price)}</td></tr>`).join("");
    versus = `<h3>Same product at other stores</h3>
      <table class="vs-table">
        <caption class="sr">Price comparison for ${esc(deal.name)}</caption>
        <thead><tr><th scope="col">Store</th><th scope="col">Sale</th><th scope="col">Was</th><th scope="col">Off</th><th scope="col">Vs cheapest</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
  }
  return `<div class="art big">${artFor(deal.cat)}</div>
    <p class="badges"><span class="badge ${v.cls}">${v.label}</span><span class="pct">−${discountPct(deal)}% off</span></p>
    <h2>${esc(deal.name)}</h2>
    <p class="store">${esc(deal.store)} · ${esc(deal.cat)}</p>
    <p class="price big"><strong>${money(deal.price)}</strong> <s>${money(deal.was)}</s> <span class="save">You save ${money(savings(deal))}</span></p>
    <p class="note">${esc(deal.note)}</p>
    ${versus}
    <dl class="facts">
      <div><dt>Price checked</dt><dd>${CHECKED}</dd></div>
      <div><dt>Read in</dt><dd>${esc(src.name)}</dd></div>
    </dl>
    <p><a class="deal-link" href="${src.url}" target="_blank" rel="noopener">See the deal coverage at ${esc(src.name)} →</a></p>
    <p class="fineprint">Prices move fast on Black Friday. If the store shows a different price now, the store is right — this page records what the named source published when we checked.</p>`;
}

export function compareTableHTML(picked) {
  if (picked.length < 2) return "";
  const best = Math.min(...picked.map((d) => d.price));
  const head = picked.map((d) => `<th scope="col">${esc(d.name)}<br><span class="th-store">${esc(d.store)}</span></th>`).join("");
  const row = (label, fn) => `<tr><th scope="row">${label}</th>${picked.map((d) => `<td>${fn(d)}</td>`).join("")}</tr>`;
  return `<h2>Your comparison</h2>
    <table class="vs-table compare">
      <thead><tr><th scope="col"><span class="sr">Measure</span></th>${head}</tr></thead>
      <tbody>
        ${row("Sale price", (d) => `<strong>${money(d.price)}</strong>${d.price === best ? ' <span class="badge v-real">Lowest</span>' : ""}`)}
        ${row("Usual price", (d) => `<s>${money(d.was)}</s>`)}
        ${row("Discount", (d) => `−${discountPct(d)}%`)}
        ${row("You save", (d) => money(savings(d)))}
        ${row("Verdict", (d) => verdictFor(d).label)}
        ${row("Category", (d) => esc(d.cat))}
        ${row("Checked", () => CHECKED)}
        ${row("Open", (d) => `<button type="button" class="btn" data-detail="${d.id}">Details</button>`)}
      </tbody>
    </table>`;
}
