# Real Deal Finder — Black Friday 2026

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/kreutzx/black-friday-deal-finder-repo/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/kreutzx/black-friday-deal-finder-repo/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder with **53 real deals, 10 stores, 13 categories, 53 prices checked, $9,759 total savings, 17 true deals at 50%+ off** — every price read on 27 Nov 2026 in a deals source that names the store. No invented prices, no stale sales.

## What it is

A static site (`app/`, no build step, no network requests) listing Black Friday and Cyber Monday deals the builder found and checked by hand on Black Friday itself. Each deal shows the product, its store, a link to the product at that store, the sale price, the usual price, the discount, the saving, when the price was checked, where it was read, and an honest "really a deal?" verdict computed from the discount alone — plus the evidence behind it.

- **Search and filter** by text, category, store and minimum discount; sort by biggest discount, biggest saving, lowest price or name. Filtered views are real addresses (`?cat=Toys&store=Amazon`), so they can be shared.
- **Cross-store comparison:** the same MacBook Air M5 is listed at both Amazon ($999) and Best Buy ($1,049), and each detail page points at the other.
- **Verdict tiers:** 50%+ off = True deal · 40–49% = Strong deal · 25–39% = Solid deal · 15–24% = Modest deal · under 15% = Routine sale. A deal whose list price is inflated says so in its evidence note (Shark AI Ultra robot vacuum).
- **Works on desktop and phone**, from static files only.

## How the deals were checked

See `VERIFICATION.md` for the full log: every source, the verdict method, and the dropped deals. Prices were read on 27 Nov 2026 (~15:00 UTC) in retailer Black Friday releases and dated deal reports (BeeBulletin, Benzinga, The Verge, 9to5Toys, Product Bible, Inksight, CNN Underscored, Koupon, DansDeals, Target's ad and others). Where two sources disagreed on a price, the deal was dropped.

## Structure

- `app/index.html` — the page shell with the board totals
- `app/main.js` — hash routes, search, filters, sorting, shareable filter state
- `app/views.js` — the board, the deal cards and the deal detail page
- `app/deals.js` — the 53 verified deals
- `app/registry.js` — startup validation of every deal + the counts the header displays
- `app/verdict.js` — the "really a deal" verdict, computed from the two checked prices
- `app/format.js` — money and date formatting
- `app/style.css` — the whole look (no web fonts, no images)
- `main.ts` — hands the entry in: copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — four renders of the site itself (full board, a category view, a store view, a deal detail on a phone)
- `VERIFICATION.md` — the price-check log

## Run it

Serve `app/` with any static server and open `index.html` — for example, from this directory: `python3 -m http.server` inside `app/`.
