// DealHunt BF — deal data.
// Every deal below was found and price-checked by our agent on 27 Nov 2026 (JST)
// in the named deals source, which names the store and the price it read there.
// "was" is the usual/list price that same source printed next to the sale price.
// No product, store, price or link appears here that a source did not show.

export const CHECKED = "27 Nov 2026, 19:00 JST";

export const SOURCES = {
  benzinga: { name: "Benzinga via TradingView", url: "https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/" },
  bee: { name: "BeeBulletin Black Friday 2026 guide", url: "https://beebulletin.com/black-friday-sale-dates-by-store/" },
  providence: { name: "Providence Journal (retailer releases)", url: "https://www.providencejournal.com/story/shopping/2026/11/18/these-retailers-are-starting-their-black-friday-sales-early-this-year-walmart-target-amazon-best-buy/92823098007/" },
  appleinsider: { name: "AppleInsider OLED TV deals", url: "https://appleinsider.com/articles/26/11/21/black-friday-oled-tv-deals-start-at-699-with-up-to-1400-off-lg-sony-samsung" },
  dealnews: { name: "DealNews Best Buy TV deals", url: "https://www.dealnews.com/c159/Electronics/TVs/s560/Best-Buy/" },
  macrumors: { name: "MacRumors Best Buy Black Friday", url: "https://www.macrumors.com/2026/11/06/best-buy-reveals-black-friday-2/" },
  cnn: { name: "CNN Underscored headphone deals", url: "https://www.cnn.com/cnn-underscored/deals/black-friday-headphone-earbud-deals-2026-11-27?cid=external-feeds_iluminar_meta" },
  productbible: { name: "Product Bible headphones guide", url: "https://productbible.com/blog/headphones-black-friday-deals-2026" },
  shift: { name: "2nd Shift gaming deals", url: "https://www.2ndshift.gg/black-friday-gaming-deals/" },
  homestuff: { name: "Home Stuff Reviews top deals", url: "https://homestuffreviews.com/best-appliances/black-friday-deals-2026/" },
  buyvia: { name: "BuyVia Amazon home & kitchen live list", url: "https://www.buyvia.com/deals/black-friday-2026-amazon-home-kitchen-toys-pets/" },
  popsci: { name: "Popular Science Amazon deals", url: "https://www.popsci.com/gear/amazon-black-friday-deals-2026/" },
  houston: { name: "Houston News Network Black Friday ads", url: "https://houstonnewsnetwork.com/black-friday-2026-ads-see-the-ads-and-best-deals-from-amazon-costco-home-depot-walmart-target-and-more" },
};

// verdict thresholds live in verdict.js; "note" is the human evidence for the signal.
export const DEALS = [
  { id: "tcl-65-fire", name: "TCL 65\" 4K UHD HDR Smart TV (Fire TV, 2026)", store: "Best Buy", cat: "TVs", price: 229.99, was: 469.99, src: "bee", note: "Best Buy's own Black Friday release price, $240 off — the cheapest 65\" name-brand TV this week." },
  { id: "hisense-65-roku", name: "Hisense 65\" H5R1 4K Roku TV", store: "Walmart", cat: "TVs", price: 228, was: 398, src: "benzinga", note: "Walmart doorbuster at $228; undercuts the Best Buy TCL by $2 for the same screen size." },
  { id: "lg-b6e-55", name: "LG 55\" B6E OLED 4K TV", store: "Best Buy", cat: "TVs", price: 699.99, was: 1399.99, src: "appleinsider", note: "Entry OLED at half price; AppleInsider flags it as the start of the real OLED deals." },
  { id: "lg-c6-65", name: "LG 65\" C6 OLED 4K TV", store: "Amazon", cat: "TVs", price: 1399.99, was: 2699.99, src: "appleinsider", note: "$1,300 off the flagship OLED; same price at Best Buy, so no store games here." },
  { id: "samsung-s90h-65", name: "Samsung 65\" S90H OLED 4K TV", store: "Best Buy", cat: "TVs", price: 1399.99, was: 2699.99, src: "appleinsider", note: "Glare-free OLED $97 under its October Prime Day price — a genuine new low." },
  { id: "samsung-s84h-65", name: "Samsung 65\" S84H OLED 4K TV", store: "Best Buy", cat: "TVs", price: 999.99, was: 2099.99, src: "dealnews", note: "DealNews staff pick: $1,100 off a 65\" OLED, the lowest OLED price per inch in the sale." },

  { id: "airpods-pro3-amazon", name: "Apple AirPods Pro 3", store: "Amazon", cat: "Audio", price: 149, was: 249, src: "cnn", note: "CNN Underscored calls $149 its lowest-ever price. The headline earbud deal of 2026." },
  { id: "airpods-pro3-target", name: "Apple AirPods Pro 3", store: "Target", cat: "Audio", price: 149.99, was: 249.99, src: "benzinga", note: "Same buds, 99 cents more than Amazon — handy if Amazon sells out; price-match candidate." },
  { id: "sony-xm5", name: "Sony WH-1000XM5 Wireless Noise Cancelling", store: "Best Buy", cat: "Audio", price: 169, was: 398, src: "providence", note: "Best Buy release: $229 off the XM5. Deeper cut than the newer XM6 gets anywhere." },
  { id: "sony-xm6", name: "Sony WH-1000XM6 Wireless Noise Cancelling", store: "Amazon", cat: "Audio", price: 348, was: 459.99, src: "cnn", note: "New all-time low for the flagship, but only 24% off — strong product, fair (not amazing) deal." },
  { id: "bose-qc-target", name: "Bose QuietComfort Headphones", store: "Target", cat: "Audio", price: 169.99, was: 359.99, src: "benzinga", note: "Over half off at Target; Product Bible confirms $169 is the 1st-gen QC's floor price." },
  { id: "beats-studio-walmart", name: "Beats Studio Pro Headphones", store: "Walmart", cat: "Audio", price: 99, was: 299, src: "benzinga", note: "Two-thirds off at Walmart — $40 under Amazon's $139.95 for the same headphones." },
  { id: "beats-solo4", name: "Beats Solo 4 Headphones", store: "Target", cat: "Audio", price: 79.99, was: 199.99, src: "benzinga", note: "60% off at Target; the cheapest branded on-ear deal we verified." },
  { id: "airpods-max2", name: "Apple AirPods Max 2", store: "Amazon", cat: "Audio", price: 419, was: 549, src: "cnn", note: "$20 shy of its all-time low per CNN — real saving, premium price stays premium." },

  { id: "hp-omnibook5", name: "HP OmniBook 5 14\" 2K OLED Touch Laptop", store: "Best Buy", cat: "Laptops & PC", price: 449.99, was: 799.99, src: "providence", note: "Best Buy release: $350 off an OLED laptop under $450 — the laptop doorbuster of the sale." },
  { id: "macbook-air-m5", name: "Apple MacBook Air 13\" (M5, 16GB, 512GB)", store: "Best Buy", cat: "Laptops & PC", price: 1049, was: 1299, src: "providence", note: "$250 off per Best Buy's release. Apple kit rarely goes past 20% — this is the real one." },
  { id: "macbook-neo", name: "Apple MacBook Neo 13\" (A18 Pro, 256GB)", store: "Amazon", cat: "Laptops & PC", price: 599.99, was: 699, src: "benzinga", note: "Only $99 off — a routine cut on a new model. Fine laptop, modest deal; we label it honestly." },
  { id: "samsung-9100pro", name: "Samsung 9100 Pro 2TB NVMe SSD", store: "Amazon", cat: "Laptops & PC", price: 349.99, was: 679.97, src: "benzinga", note: "Nearly half off a flagship Gen5 SSD; storage deals this deep are rare outside Black Friday." },
  { id: "hp-omnibook3", name: "HP OmniBook 3 14\" AI PC (Snapdragon X)", store: "Amazon", cat: "Laptops & PC", price: 399, was: 599.99, src: "houston", note: "$200.99 off in Amazon's ad scan — a third off a current AI PC." },

  { id: "switch2-bundle", name: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Amazon", cat: "Gaming", price: 499, was: 549, src: "shift", note: "Only $50 off, but the game alone is $79.99 — effectively the console's first real discount." },
  { id: "dualsense", name: "Sony DualSense Wireless Controller (PS5)", store: "Amazon", cat: "Gaming", price: 54, was: 74.99, src: "shift", note: "Sony's official $20-off Black Friday price, matched at Amazon. The standard controller deal." },
  { id: "xbox-controller", name: "Xbox Wireless Controller", store: "Amazon", cat: "Gaming", price: 42.99, was: 64.99, src: "shift", note: "A third off; 2nd Shift lists it among the standouts still live on Nov 26." },
  { id: "nba2k27", name: "NBA 2K27 (PlayStation 5)", store: "Target", cat: "Gaming", price: 29.99, was: 67.99, src: "benzinga", note: "56% off a current-year sports title at Target — these usually hold price until spring." },
  { id: "samsung-p9", name: "Samsung P9 Express 256GB microSD (Switch 2)", store: "Amazon", cat: "Gaming", price: 44.99, was: 79.99, src: "shift", note: "Switch 2 storage at 44% off; Express cards almost never discount this early." },

  { id: "ring-doorbell", name: "Ring Battery Doorbell 2K (newest model)", store: "Amazon", cat: "Smart Home", price: 39.99, was: 99.99, src: "buyvia", note: "Product Bible: lowest price ever for this listing. The smart-home doorbuster." },
  { id: "echo-show5", name: "Amazon Echo Show 5 (newest model)", store: "Amazon", cat: "Smart Home", price: 59.99, was: 99.99, src: "buyvia", note: "40% off the newest Show 5 in Amazon's own Black Friday list." },
  { id: "echo-dot-kids", name: "Amazon Echo Dot Kids", store: "Amazon", cat: "Smart Home", price: 44.99, was: 89.99, src: "buyvia", note: "Half price in Amazon's live list — standard Echo discount depth, genuinely applied." },
  { id: "smart-plug", name: "Amazon Smart Plug (Alexa)", store: "Amazon", cat: "Smart Home", price: 14.99, was: 24.99, src: "buyvia", note: "40% off a $25 plug: small money, real percentage, from Amazon's own list." },

  { id: "kitchenaid-artisan", name: "KitchenAid Artisan 5-Qt Stand Mixer", store: "Amazon", cat: "Kitchen & Home", price: 349.95, was: 499.99, src: "homestuff", note: "One of its better prices of the year per Home Stuff Reviews; $150 off the tilt-head classic." },
  { id: "ninja-airfryer-xl", name: "Ninja Air Fryer XL", store: "Amazon", cat: "Kitchen & Home", price: 89.99, was: 179.99, src: "popsci", note: "Exactly half list price in PopSci's checked Amazon roundup." },
  { id: "dyson-v9", name: "Dyson V9 Motorbar Cordless Vacuum", store: "Amazon", cat: "Kitchen & Home", price: 269.95, was: 599.99, src: "popsci", note: "55% off list; Home Stuff Reviews picks it as the cordless deal for pet homes." },
  { id: "dyson-v15", name: "Dyson V15 Detect Cordless Vacuum", store: "Amazon", cat: "Kitchen & Home", price: 598.50, was: 849.99, src: "productbible", note: "Product Bible: lowest price this Amazon listing has had, ~$130 under its average." },
  { id: "keurig-kexpress", name: "Keurig K-Express Single Serve Coffee Maker", store: "Amazon", cat: "Kitchen & Home", price: 59.99, was: 109.99, src: "buyvia", note: "45% off in Amazon's live Black Friday list; a true sub-$60 coffee deal." },

  { id: "galaxy-s26fe", name: "Samsung Galaxy S26 FE Smartphone", store: "Best Buy", cat: "Phones & Tablets", price: 499.99, was: 699.99, src: "providence", note: "Best Buy release: $200 off a current Samsung phone, no trade-in games in the listed price." },
  { id: "kindle-paperwhite", name: "Amazon Kindle Paperwhite (16GB)", store: "Target", cat: "Phones & Tablets", price: 129.99, was: 199.99, src: "benzinga", note: "Target's $70 cut matches Amazon's own Paperwhite price — verified in two sources." },
  { id: "ipad-air-m4", name: "Apple iPad Air 11\" (M4, 128GB)", store: "Best Buy", cat: "Phones & Tablets", price: 649, was: 749, src: "houston", note: "Only $100 off (13%). A fair price on a new iPad, but not a Black Friday standout — labelled so." },
  { id: "apple-watch-12", name: "Apple Watch Series 12 GPS 42mm", store: "Amazon", cat: "Phones & Tablets", price: 299, was: 399, src: "houston", note: "$100 off the current Watch in Amazon's ad scan — a quarter off is strong for Apple wearables." },
  { id: "galaxy-buds3pro", name: "Samsung Galaxy Buds 3 Pro AI Earbuds", store: "Amazon", cat: "Phones & Tablets", price: 99.99, was: 189.99, src: "houston", note: "Nearly half off Samsung's flagship buds in Amazon's Black Friday ad." },

  { id: "lego-red-fox", name: "LEGO Creator 3-in-1 Forest Animals: Red Fox", store: "Amazon", cat: "Toys", price: 34.99, was: 49.99, src: "houston", note: "30% off a current LEGO set in Amazon's ad — LEGO rarely passes 30% outside the sale." },
  { id: "lego-bouquet", name: "LEGO Botanicals Tiny Wildflower Bouquet", store: "Amazon", cat: "Toys", price: 11.95, was: 19.99, src: "houston", note: "40% off a stocking-stuffer set; the cheapest verified deal in our whole list." },
];
