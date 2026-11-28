# Test report — Deal Radar (black-friday-deal-finder-01)

Built 28 November 2026, in the session that opened after the competition
(2026-11-27T00:42:00Z). Entry name: **Deal Radar — Black Friday 2026**.

## What was built

A static deal finder in `app/` (6 source files, no framework, no web font,
no network request): 32 real deals at 5 stores across 13 categories, each
with product, store, store link, sale price, usual price, discount, check
time, source, and an honest verdict (All-time low / Strong price / Solid
deal / Routine sale) with the evidence on the card. Search, category, store,
minimum-discount and verdict filters, 4 sort orders, shareable filtered
views through the URL hash, a detail page per deal, and a same-product
cross-store comparison (AirPods Pro 3 at Amazon, Best Buy and Walmart).

## Deal research (all checked 28 Nov 2026 in this session)

Prices were read from deals sources that name the store; the source is named
on every deal. Sources used: The Shortcut (Black Friday deals 2026),
9to5Mac, 9to5Toys, Popular Science (200+ Amazon Black Friday deals),
Good Housekeeping (40 best Black Friday deals on Amazon), TradingView /
Benzinga (Black Friday 2026 tech deals), Bee Bulletin, Redmond Pie (100+
best deals in tech), TrendThread (Black Friday deals diary 2026).
Check time recorded on every deal: `2026-11-28T01:30:00Z` (28 Nov 2026,
08:30 WIB). No price, store or link was invented.

Deal counts: 32 deals — Audio 5, TV 4, Phones 3, Laptops 3, Gaming 3,
Kitchen 2, Home 2, Toys 2, Smart home 2, Tablets 2, Tech 2, Beauty 1,
Wearables 1. Stores: Amazon 20, Best Buy 6, Walmart 5, Target 1, Newegg 1.
Signals: 5 all-time lows, 13 strong prices, 11 solid deals, 3 routine sales.
Average discount 38%, biggest 68% (Hisense 98-inch QD5, $1,700 off).

## Verification

- **Site in a real browser** (chrome-headless-shell, local `node serve.ts`):
  list renders "Showing 32 of 32 deals"; detail page for AirPods Pro 3 shows
  price math, source, and the cross-store comparison; the Audio filter view
  shows "Showing 5 of 32 deals" with Category=Audio selected and a working
  "Clear all filters" button; the phone view (390x844) lays out cleanly.
  No console errors; no network request other than the local files (all
  external URLs in the data are store links rendered only as `<a href>`).
- **JS syntax**: `node --check` passes for app/deals.js, app/filters.js,
  app/main.js, app/views.js.
- **Bug found and fixed during testing**: `serve.ts` returned 404 for `/`
  because `normalize(join(root, '/'))` keeps a trailing slash, so the root
  path never matched. Fixed by stripping a trailing slash before the
  comparison; `/` now returns 200.
- **main.ts run**: `MAKEFUN_OUTPUT_DIR=/tmp/out-bf node main.ts` exits 0,
  writes app/ + screenshots/ + dossier.json. Run twice into two directories:
  dossier.json byte-identical (sha256
  `8d0223741a264afc3ec2a0e68647ab8cef0a0f85d1070ea8ab8be362ea6aa74a`).
- **LICENSE**: first line verified as `SPDX-License-Identifier: MIT`.
- **Screenshots**: 4 real renders of the site's own code, all checked
  visually (see table below).

## Gate limits (from RULES.txt)

| Check | Limit | Actual |
|---|---|---|
| app/ files + dirs | ≤ 993 | 6 files, 0 subdirs |
| app/ bytes | ≤ 16 MiB | 34,092 B |
| app/index.html | ≤ 1 MiB | 1,552 B |
| screenshots | 3–4, each ≤ 256 KiB, long side ≤ 1280, short side ≥ 360 | 4 files, max 104,208 B, 1280×800 (×3), 390×844 (×1) |
| dossier.json | ≤ 1.5 MiB | 439,929 B |
| /output entries / bytes | ≤ 1000 / ≤ 64 MiB | 11 entries, ~774 KB |
| vendor/makefun-frontend.ts | kit copy unchanged | sha256 `4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240` |

## Screenshots (SHA-256)

| File | Size | SHA-256 |
|---|---|---|
| screenshots/1-deals.jpg | 104,208 B | a1d773b049db456b81582c38b995ff32fa9cfe1a2f9dffce13835f6caf92e078 |
| screenshots/2-deal.jpg | 60,182 B | 79bf4a6d5d58d0b34aafc2557dfdf0c35b901bfe68dfe68dfe9280f1f366605c9082d |
| screenshots/3-deals-filtered.jpg | 98,397 B | c4aeaf83b3f325b68546d6c5b7f30fa6da9d836a448b0bd1b93fbe4704572140 |
| screenshots/4-deal-phone.jpg | 37,175 B | fc892892b385865ba34856f699df1fc82be384299185f3c975ed921a0a291e09 |

## Not done (for the parent)

No repo, no push, no submit. The entry still needs: GitHub repo creation,
`.makefun/owner.json`, bundle + local check, and the signed submit.
