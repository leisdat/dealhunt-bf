// render.js — turns deal data into the cards, Top Steals, cross-store
// comparisons, the compare table, the detail view and the hero stat pills.
// All artwork is inline SVG drawn here (no images load, no network calls).

import { SOURCES, CHECKED } from "./deals.js";
import { discountPct, verdictFor } from "./verdict.js";
import { money, savings, esc } from "./format.js";

// Pastel tile per category: soft background, deeper ink stroke — the v1 look.
const ART = {
  "TVs": ["#dbe7ff", "#2b4c8c", "M14 22h52v30H14z M32 58h16"],
  "Audio": ["#ecdefc", "#5b3a8c", "M22 34a18 14 0 0 1 36 0v12h-8V36a10 8 0 0 0-20 0v10h-8z"],
  "Laptops & PC": ["#d3f2e3", "#14604a", "M20 24h40v26H20z M14 56h52l-4 6H18z"],
  "Gaming": ["#ffdbe3", "#a4133c", "M18 36h44l4 14a6 6 0 0 1-10 4l-4-4H28l-4 4a6 6 0 0 1-10-4z M28 40v8 M24 44h8"],
  "Smart Home": ["#fdf0c0", "#8a6d00", "M20 40 40 22l20 18 M26 38v20h28V38 M38 50h4v8h-4z"],
  "Kitchen & Home": ["#d5eefb", "#0f5e7d", "M28 20h24v10H28z M24 30h32l-3 30H27z M34 42h12"],
  "Phones & Tablets": ["#e2e8f0", "#3f5468", "M30 16h20v48H30z M38 58h4"],
  "Toys": ["#ffe3b3", "#9a6206", "M24 24h14v14H24z M42 24h14v14H42z M24 42h14v14H24z M42 42h14v14H42z"],
};

export function artFor(deal) {
  const [bg, fg, path] = ART[deal.cat] || ART["Toys"];
  return `<svg viewBox="0 0 80 80" role="img" aria-label="${esc(deal.cat)} illustration" class="art">` +
    `<rect width="80" height="80" fill="${bg}"/>` +
    `<path d="${path}" fill="none" stroke="${fg}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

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
  const src = SOURCES[deal.src];
  return `<article class="card" data-id="${deal.id}">
    <div class="card-art">${artFor(deal)}<span class="off">-${discountPct(deal)}%</span></div>
    <div class="card-body">
      <div class="card-top"><span class="store">${esc(deal.store)}</span><span class="verdict ${v.cls}">${v.label}</span></div>
      <h3>${esc(deal.name)}</h3>
      <p class="prices"><span class="now">${money(deal.price)}</span> <span class="was">${money(deal.was)}</span></p>
      <p class="save">You save ${money(savings(deal))} · ${esc(deal.cat)}</p>
      ${compareLine(deal, groups)}
      <p class="note">${esc(deal.note)}</p>
      <p class="checked">Price checked ${CHECKED}<br>Read in: ${esc(src.name)}</p>
      <div class="card-actions">
        <a class="btn" href="${src.url}" target="_blank" rel="noopener">See deal at ${esc(deal.store)} ↗</a>
        <button class="btn ghost detail-btn" data-detail="${deal.id}" type="button">Details</button>
        <button class="btn ghost tray-btn" data-tray="${deal.id}" type="button" aria-pressed="${inTray}">${inTray ? "✓ Tray" : "+ Compare"}</button>
      </div>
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
      <span class="verdict ${verdictFor(d).cls}">−${discountPct(d)}%</span>
    </button></li>`).join("");
}

export function statsHTML(deals) {
  const real = deals.filter((d) => verdictFor(d).key === "real").length;
  const stores = new Set(deals.map((d) => d.store)).size;
  const avg = Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / deals.length);
  const total = deals.reduce((s, d) => s + savings(d), 0);
  const best = [...deals].sort((a, b) => discountPct(b) - discountPct(a))[0];
  const pill = (inner) => `<span class="pill">${inner}</span>`;
  return pill(`<strong>${deals.length}</strong> deals checked`) +
    pill(`<strong>${real}</strong> Real Deals (50%+ off)`) +
    pill(`<strong>${stores}</strong> stores compared`) +
    pill(`average <strong>${avg}% off</strong>`) +
    pill(`<strong>${money(total)}</strong> total savings`) +
    pill(`deepest cut: <strong>${discountPct(best)}% off</strong> ${esc(best.name)}`);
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
  return `<div class="detail-art">${artFor(deal)}</div>
    <p><span class="store">${esc(deal.store)}</span> · <span class="verdict ${v.cls}">${v.label}</span></p>
    <h2>${esc(deal.name)}</h2>
    <p class="prices big"><span class="now">${money(deal.price)}</span> <span class="was">${money(deal.was)}</span> <span class="off-inline">-${discountPct(deal)}%</span></p>
    <p class="save">You save ${money(savings(deal))} against the usual price.</p>
    <h3>Is it really a deal?</h3>
    <p>${esc(deal.note)}</p>
    <p>Our rule is the same for every listing: 50%+ off is a Real Deal, 35–49% a Strong Price, 20–34% a Fair Cut, and under 20% is labelled Modest / Routine — no famous brand gets a pass.</p>
    ${versus}
    <h3>Where the price was read</h3>
    <p>Source: ${esc(src.name)} — it names ${esc(deal.store)} and the prices above. Checked by our agent on ${CHECKED}.</p>
    <p><a class="btn" href="${src.url}" target="_blank" rel="noopener">Open the deal source for ${esc(deal.store)} ↗</a></p>`;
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
        ${row("Sale price", (d) => `<strong>${money(d.price)}</strong>${d.price === best ? ' <span class="verdict v-real">Lowest</span>' : ""}`)}
        ${row("Usual price", (d) => `<s>${money(d.was)}</s>`)}
        ${row("Discount", (d) => `−${discountPct(d)}%`)}
        ${row("You save", (d) => money(savings(d)))}
        ${row("Verdict", (d) => verdictFor(d).label)}
        ${row("Category", (d) => esc(d.cat))}
        ${row("Checked", () => CHECKED)}
        ${row("Open", (d) => `<button type="button" class="btn ghost" data-detail="${d.id}">Details</button>`)}
      </tbody>
    </table>`;
}
