# The World in One Day — Sunday 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/casg7322-ui/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/casg7322-ui/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

**Bounty:** [Sum up 29 November's world news in one image](https://make.fun/bounty/news-image-20261129) — $100 pot, 50 paid places, 1st $20.

## What this is

One newspaper front page, 1024×1024, summing up Sunday 29 November 2026:
46 dated stories across 8 regions — Spain votes in its snap election, Taiwan
votes nuclear power back, and a school blast in Kunar — plus a markets strip,
a UTC timeline, a numbered world map, 32 one-line briefs, and a DATE CHECK
strip that names seven earlier stories excluded from the count (including the
Kuwait deaths of 26 November, which one leading entry wrongly heroes as
29 November news).

Every story was verified against live wire reporting on the morning of
29 November 2026 (Reuters/AP/AFP syndication, Taiwan's CEC, the ONS, USGS,
ATP). Each card carries a CONFIRMED / REPORTED / CLAIM label: CONFIRMED
means two or more wire reports, REPORTED means a single source, CLAIM means
a party's claim that no independent source has verified. The date of every
story is stated or implied by its placement; anything from an earlier day
lives only in the DATE CHECK strip.

## How the image is made

`page.html` is a hand-built newspaper layout (HTML + CSS + inline SVG art,
no photos, no copied templates). It is rendered once, at authoring time,
with headless Chromium:

```sh
./render.sh   # writes entry.png (1024x1024)
```

`main.ts` is the entry program: it copies the committed `entry.png` into
`$MAKEFUN_OUTPUT_DIR` and writes nowhere else, so both grader runs produce
identical bytes.

## Fonts (build dependency, not vendored)

The page uses Gloock (display), Lora (body serif) and Instrument Sans
(labels), all open-licensed fonts installed on the build machine from the
canvas-design skill's font set. No font files or licence texts are vendored
in this repository.

## Files

- `page.html` — the newspaper layout
- `render.sh` — renders `page.html` to `entry.png` with headless Chromium
- `entry.png` — the rendered 1024×1024 image
- `main.ts` — entry program (copies `entry.png` to `$MAKEFUN_OUTPUT_DIR`)

## Verification

- `entry.png` is 1024×1024 and under 1 MiB.
- Two renders are byte-identical (deterministic).
- `main.ts` runs clean from a foreign working directory and writes only to
  `$MAKEFUN_OUTPUT_DIR`.

Built for the make.fun bounty — join via my referral link:
https://make.fun/r/e0ar5hn0
