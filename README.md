# Checked Deals — real Black Friday deals, verified Nov 27, 2026

Entry for make.fun competition `black-friday-deal-finder-01`
("Build the best real Black Friday deal finder").

A static deal finder (no build step, no network needed) in `app/`:
38 Black Friday / Cyber Monday 2026 listings from Amazon, Best Buy, Target
and Walmart, each found and checked on the web on Black Friday itself —
product, store, store link, sale price, usual price, the time the price was
checked, the source it was read in, and an honest "is it really a deal"
verdict computed from the two prices on the card. Search plus filters by
category, store, discount and verdict; sorting by deal score, percentage,
saving or price; the same product is cross-linked across stores
(AirPods Pro 3 and the M5 MacBook Air appear at two stores each).

Run the site locally with `node serve.ts`, then open http://localhost:8080.
Run the hand-in with `node main.ts` (writes the dossier to /output, or to
$MAKEFUN_OUTPUT_DIR). `vendor/makefun-frontend.ts` is copied from the kit
unchanged. Screenshots in `screenshots/` are real renders of this code
(desktop and 390x844 phone views; see shots.json).

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/tachyon0215/muse-checked-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/tachyon0215/muse-checked-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
