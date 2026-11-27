// verdict.js — the honest "is it really a deal?" signal.
// The verdict is computed from the discount depth alone, the same rule for
// every deal, so a shopper can trust that a weak cut is labelled weak even
// when the product is famous. The per-deal note in deals.js gives the evidence.

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct >= 50) return { key: "real", label: "Real Deal", cls: "v-real" };
  if (pct >= 35) return { key: "strong", label: "Strong Price", cls: "v-strong" };
  if (pct >= 20) return { key: "fair", label: "Fair Cut", cls: "v-fair" };
  return { key: "modest", label: "Modest / Routine", cls: "v-modest" };
}

export const VERDICTS = [
  { key: "real", label: "Real Deal (50%+ off)" },
  { key: "strong", label: "Strong Price (35–49%)" },
  { key: "fair", label: "Fair Cut (20–34%)" },
  { key: "modest", label: "Modest / Routine (<20%)" },
];
