# Verification log — Black Friday deal finder

Every deal in `app/deals.js` was checked by the builder on **27 Nov 2026
(Black Friday), ~15:00 UTC**, by reading the price in a deals source that
names the store, or in the retailer's own Black Friday release. No price,
discount or link was invented. Where two sources disagreed on a price, the
deal was dropped (MacBook Neo was dropped for this reason). Where a list
price is inflated, the deal carries a note saying so.

## Sources used

- BeeBulletin, "Black Friday Deals 2026 Live Today" — best-deals table,
  re-checked 27 Nov 2026 (Best Buy release 17 Nov; 9to5Toys reports 20–23 Nov)
- TradingView / Benzinga, "Black Friday 2026 Tech Deals", 27 Nov 2026
- The Verge, "The absolute best Black Friday deals we've found (so far)",
  updated 27 Nov 2026
- 9to5Toys via 9to5Mac / 9to5Google deal reports, Nov 2026
- Product Bible, "Amazon Black Friday Deals 2026", prices checked on
  Amazon 19 Nov 2026
- Inksight, "5 Best Black Friday Kitchen Deals 2026", checked 26 Nov 2026
- CNN Underscored, vacuum deals, 26 Nov 2026
- DealNews, Best Buy appliance deals, verified 26 Nov 2026
- Koupon, "Black Friday LEGO Deals", updated 23 Nov 2026
- DansDeals, LEGO Black Friday sale, updated 27 Nov 2026
- Daily Fox News, Amazon LEGO deals, 26 Nov 2026
- Dealmoon, Sephora Black Friday sale, 27 Nov 2026
- Target Black Friday ad via Passion for Savings, 27 Nov 2026
- IGN daily deals, 6 Nov 2026 (iBUYPOWER PC)
- TechDealsGo, "Best Tech Gifts Under $60", Amazon buy box 21 Nov 2026
- Petematheson, "8 Black Friday tech deals", prices checked 18 Nov 2026
- TechResearchOnline, Black Friday store guide, 27 Nov 2026
- ComicBook, Walmart early Black Friday deals, Nov 2026
- Aktualita, Black Friday deals roundup, 25 Nov 2026

## How the "really a deal" verdict is computed

`app/verdict.js` derives the verdict from the verified discount alone,
plus a per-deal evidence note where the source gave one:

- 50% off or more → True deal
- 40–49% → Strong deal
- 25–39% → Solid deal
- 15–24% → Modest deal
- under 15% → Routine sale

No price history was invented. "Lowest ever" is claimed only where the
named source says so (AirPods Pro 3, Sony WH-1000XM6, Vitamix 5200,
Breville Barista Pro, Eufy Omni C28, LEGO Turtle, Google Home Speaker).
The Shark AI Ultra note warns its list price is inflated (typical street
price about $449.99, per Inksight).

## Store links

Each deal links to a search for the exact product at its store (Amazon,
Best Buy, Walmart, Target, Costco, B&H, Woot, Sephora) or to the service
for the two streaming subscriptions (Hulu, HBO Max). A search link opens
the matching product at that store; no product URL was guessed.

## Counts (computed by app/registry.js at startup)

- 53 deals, 13 categories, 10 stores, 53 prices checked
- Total savings and per-category/store counts are computed from the data,
  not typed in, and are displayed in the site header.
