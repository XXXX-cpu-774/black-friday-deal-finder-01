# Price Check — a Black Friday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/XXXX-cpu-774/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/XXXX-cpu-774/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday deal finder that checks its prices. 41 real Black Friday and
Cyber Monday deals, each read from a named source on Nov 27, 2026, with the
store, sale price, usual price, discount, check time, source, and an honest
verdict on whether it is really a deal — new low, strong price, or routine
sale, with the evidence next to it.

## What it does

- Search, and filter by category, store and discount; sort by best discount,
  biggest saving, lowest price, or new lows first.
- Every deal carries its check time and source, and a verdict with evidence.
- The same product compared across stores where a second price was found
  (AirPods Pro 3, Sony XM6, Beats Studio Pro, Switch 2 bundle).
- A page per deal with the full check note. Works on desktop and on a phone.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network requests, no libraries — plain HTML, CSS and ES
modules. The deals live in `app/data.js`; the screenshots in `screenshots/`
are real renders of the site.

## How the prices were checked

Each deal's price was read from the source named on its card on Nov 27,
2026 (16:28–16:40 UTC): 9to5Mac and 9to5Google Black Friday roundups, CNN
Underscored, Business Insider, Slickdeals, MacRumors, dealnews, Consumer
Queen, Inksight, BasketPrice, Home Automation Weekly, 2ndshift.gg, and
TradingView / Benzinga. A price with no source behind it is not listed.
Prices move fast on Black Friday weekend — the site says so on every page.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
