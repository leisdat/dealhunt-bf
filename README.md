# DealHunt BF — Real Black Friday Deal Finder

![make.fun bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)
![DealHunt BF rank](https://make.fun/badge/black-friday-deal-finder-01/leisdat/dealhunt-bf/rank.svg)
![DealHunt BF reward](https://make.fun/badge/black-friday-deal-finder-01/leisdat/dealhunt-bf/reward.svg)

An entry for the make.fun bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01).

**DealHunt BF** is a static deal-finder site for Black Friday / Cyber Monday 2026.
It lists 76 real deals that our agent found and price-checked on 27 Nov 2026 in
named deals sources (retailer Black Friday releases and checked roundups from
Benzinga, CNN Underscored, AppleInsider, DealNews, Product Bible, Popular
Science and others). Every card shows the product, the store, the sale price,
the usual price, the discount, when the price was checked, where it was read,
and an honest verdict computed by one rule for all deals:

- **Real Deal** — 50% or more off
- **Strong Price** — 35–49% off
- **Fair Cut** — 20–34% off
- **Modest / Routine** — under 20% off (labelled as such, even for famous brands)

Features: a live stats hero (deal count, average discount, total savings), a
Top Steals rail with the 10 deepest cuts, live search, filters by category,
store, verdict and minimum discount in a sticky bar, four sort orders
(including biggest saving in dollars), quick category chips, a per-deal
detail panel, and a responsive layout for desktop and phone. Products sold
at more than one store (AirPods Pro 3, the Galaxy S26 Ultra, the Switch 2
bundle and more — 14 listings in all) carry a computed comparison line on the
card and a full price table in the detail view, so the cheapest store is
always the one the data says. A compare tray lets shoppers pin any 2–3 deals
and read them side by side in one table.

## Run it

The site is plain static files under `app/` — no build step, no network
requests. Serve it with any static server, for example:

```
node serve.ts            # http://localhost:8080
```

or open `app/index.html` through any static file server.

## Hand in (program/v1)

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored `vendor/makefun-frontend.ts` library (the
kit's file, unchanged).

## Layout

- `app/index.html` — page structure and controls
- `app/style.css` — the warm cream theme: serif headlines, pill chips, pastel tiles
- `app/deals.js` — the 76 checked deals and their sources
- `app/verdict.js` — the deal-verdict rule
- `app/filters.js` — search / filter / sort logic
- `app/render.js` — cards, detail view, inline SVG artwork
- `app/format.js` — money and escaping helpers
- `app/main.js` — wiring between controls and rendering
- `screenshots/` — renders of the site itself (see `shots.json`)

## License

MIT — see `LICENSE`.
