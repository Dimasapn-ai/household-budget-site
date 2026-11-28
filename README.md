# Hearth & Ledger — Household Budget Site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Dimasapn-ai/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Dimasapn-ai/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A complete, calm household budget site for the Alvarez household: a live dashboard
(income, spending, what's left, savings rate), transactions you can add, delete,
search and export as CSV, per-category budgets with honest progress bars, a bills
page (amounts, due days, autopay), savings goals you can contribute to, and an
insights page that computes plain-language readings from the month's own numbers.

Everything is stored only in the browser's localStorage — no account, no network
requests, no build step. The site is plain static files under `app/`.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
```

Or serve `app/` with any static HTTP server.

## Hand it in (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored `buildDossier` library, exactly as the kit requires.

## Layout

- `app/index.html` — shell, navigation
- `app/data.js` — categories, the November 2026 example month, bills, goals
- `app/store.js` — localStorage persistence and totals
- `app/views.js` — dashboard, transactions, budgets, bills, goals, insights (SVG charts)
- `app/main.js` — hash router and all interactions
- `app/style.css` — the design; responsive down to phone width

## License

MIT — see `LICENSE`.
