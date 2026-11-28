# RumahTangga — Anggaran Rumah Tangga Indonesia

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Apizairdrop/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Apizairdrop/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A household budget site for Indonesian families, built with real figures: BPS Susenas expenditure data (national, March 2026, plus 2025 regency/city releases) and UMP 2026 under PP 49/2025. It works fully offline in a desktop or phone browser — no network requests, no framework.

## What it does

- **Beranda** — key figures (UMP DKI Jakarta 2026 Rp5.729.876, BPS average Rp1.650.000 per person/month) and a live example budget for a family of four.
- **Kalkulator** — income vs expenses computed live: editable income, presets (UMP DKI Jakarta, UMP Jawa Tengah, two incomes), family size, nine expense lines, a donut chart, a 50/30/20 comparison, and advice that reacts to the numbers.
- **Kategori** — a category explorer with real BPS figures and a regional comparison table (Medan, Tanah Bumbu, Kepahiang, Indragiri Hulu, Bengkulu Selatan, Serang, Lampung Selatan).
- **Rencana** — a savings-goal planner (target, monthly saving, months to finish, progress bar) and an emergency-fund calculator (3× / 6× monthly essentials).
- **Panduan** — five practical steps, the UMP 2026 table, and the full source list.

## Run it

```sh
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080 in a browser. The entry program is `main.ts` (Node 22):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

BPS Susenas March 2026; BPS regency/city releases 2025; Pemprov DKI Jakarta / PP 49/2025 (UMP 2026). All figures checked 28 November 2026 — see `household-budget-research.md` in the build notes (kept outside this repo).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
