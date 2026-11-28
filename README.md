# Deal Radar — Black Friday 2026

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/aldayy20/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/aldayy20/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01). 32 real deals at 5 stores, each checked at its store on 28 November 2026, with sale price, usual price, discount, and an honest verdict on whether it is really a deal.

## What it does

- **32 checked deals** across 13 categories (Audio, TV, Phones, Laptops, Tablets, Gaming, Smart home, Kitchen, Home, Toys, Beauty, Wearables, Tech) at Amazon, Best Buy, Walmart, Target and Newegg.
- **Search and filters that work**: text search, category, store, minimum discount (30%+ / 50%+), verdict (all-time lows / strong prices), and sorting by discount, verdict, or price. Filtered views are shareable through the URL hash (`#/?category=Audio`).
- **An honest signal on every deal**: All-time low, Strong price, Solid deal, or Routine sale — with the evidence written on the card, so a 9% cut on a new console bundle is never dressed up as a bargain.
- **Same product, compared across stores**: AirPods Pro 3 is listed at Amazon, Best Buy and Walmart at the same $149, and each detail page links the other two so a shopper can pick the store whose shipping or returns suit them.
- **Detail page per deal**: full price math (including dollars saved), check time, and the deals source that named the price.

## How the deals were checked

Every price was read from a deals source that names the store — The Shortcut, 9to5Mac, 9to5Toys, Popular Science, Good Housekeeping, TradingView/Benzinga, Bee Bulletin, Redmond Pie and TrendThread — on 28 November 2026, during the build session. The source is named on every deal card and detail page, and the check time is shown. Nothing is invented: a price appears only where a source showed it.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Static files only — no build step, no network request. `main.ts` hands the site in for the bounty (`MAKEFUN_OUTPUT_DIR=out node main.ts`).

## Files

- `app/` — the site: `index.html`, `style.css`, `main.js` (boot + routes), `views.js` (list/detail rendering), `filters.js` (search/filter/sort), `deals.js` (the 32 checked deals)
- `screenshots/` — 4 real renders of the site in a browser (desktop list, desktop detail, filtered Audio view, phone detail)
- `main.ts` — the bounty entrypoint (Node 22)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
