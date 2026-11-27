// render.js — turns deal data into the cards, detail view and stats
// the shopper sees. All artwork is inline SVG drawn here (no images load).

import { SOURCES, CHECKED } from "./deals.js";
import { discountPct, verdictFor } from "./verdict.js";
import { money, savings, esc } from "./format.js";

const ART = {
  "TVs": ["#2b3a67", "#7fb2ff", "M14 22h52v30H14z M32 58h16"],
  "Audio": ["#3d2b56", "#c9a7ff", "M22 34a18 14 0 0 1 36 0v12h-8V36a10 8 0 0 0-20 0v10h-8z"],
  "Laptops & PC": ["#173f35", "#7fe0bd", "M20 24h40v26H20z M14 56h52l-4 6H18z"],
  "Gaming": ["#4a2430", "#ff9db1", "M18 36h44l4 14a6 6 0 0 1-10 4l-4-4H28l-4 4a6 6 0 0 1-10-4z M28 40v8 M24 44h8"],
  "Smart Home": ["#40351a", "#ffd97f", "M20 40 40 22l20 18 M26 38v20h28V38 M38 50h4v8h-4z"],
  "Kitchen & Home": ["#173a4a", "#8fd8ff", "M28 20h24v10H28z M24 30h32l-3 30H27z M34 42h12"],
  "Phones & Tablets": ["#263238", "#b0bec5", "M30 16h20v48H30z M38 58h4"],
  "Toys": ["#4a3418", "#ffc46b", "M24 24h14v14H24z M42 24h14v14H42z M24 42h14v14H24z M42 42h14v14H42z"],
};

export function artFor(deal) {
  const [bg, fg, path] = ART[deal.cat] || ART["Toys"];
  return `<svg viewBox="0 0 80 80" role="img" aria-label="${esc(deal.cat)} illustration" class="art">` +
    `<rect width="80" height="80" fill="${bg}"/>` +
    `<path d="${path}" fill="none" stroke="${fg}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

export function dealCard(deal) {
  const v = verdictFor(deal);
  const src = SOURCES[deal.src];
  return `<article class="card" data-id="${deal.id}">
    <div class="card-art">${artFor(deal)}<span class="off">-${discountPct(deal)}%</span></div>
    <div class="card-body">
      <div class="card-top"><span class="store">${esc(deal.store)}</span><span class="verdict ${v.cls}">${v.label}</span></div>
      <h3>${esc(deal.name)}</h3>
      <p class="prices"><span class="now">${money(deal.price)}</span> <span class="was">${money(deal.was)}</span></p>
      <p class="save">You save ${money(savings(deal))} · ${esc(deal.cat)}</p>
      <p class="note">${esc(deal.note)}</p>
      <p class="checked">Price checked ${CHECKED}<br>Read in: ${esc(src.name)}</p>
      <div class="card-actions">
        <a class="btn" href="${src.url}" target="_blank" rel="noopener">See deal at ${esc(deal.store)} ↗</a>
        <button class="btn ghost detail-btn" data-detail="${deal.id}" type="button">Details</button>
      </div>
    </div>
  </article>`;
}

export function detailHTML(deal) {
  const v = verdictFor(deal);
  const src = SOURCES[deal.src];
  return `<div class="detail-art">${artFor(deal)}</div>
    <p><span class="store">${esc(deal.store)}</span> · <span class="verdict ${v.cls}">${v.label}</span></p>
    <h2>${esc(deal.name)}</h2>
    <p class="prices big"><span class="now">${money(deal.price)}</span> <span class="was">${money(deal.was)}</span> <span class="off-inline">-${discountPct(deal)}%</span></p>
    <p class="save">You save ${money(savings(deal))} against the usual price.</p>
    <h3>Is it really a deal?</h3>
    <p>${esc(deal.note)}</p>
    <p>Our rule is the same for every listing: 50%+ off is a Real Deal, 35–49% a Strong Price, 20–34% a Fair Cut, and under 20% is labelled Modest / Routine — no famous brand gets a pass.</p>
    <h3>Where the price was read</h3>
    <p>Source: ${esc(src.name)} — it names ${esc(deal.store)} and the prices above. Checked by our agent on ${CHECKED}.</p>
    <p><a class="btn" href="${src.url}" target="_blank" rel="noopener">Open the deal source for ${esc(deal.store)} ↗</a></p>`;
}

export function statsHTML(deals) {
  const real = deals.filter((d) => verdictFor(d).key === "real").length;
  const best = [...deals].sort((a, b) => discountPct(b) - discountPct(a))[0];
  return `<strong>${deals.length}</strong> deals checked · <strong>${real}</strong> Real Deals (50%+ off) · ` +
    `deepest cut: <strong>${discountPct(best)}% off</strong> ${esc(best.name)} at ${esc(best.store)}`;
}
