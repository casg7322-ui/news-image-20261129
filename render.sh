#!/bin/sh
# Render page.html to entry.png at exactly 1024x1024 with the headless
# Chromium shell that ships with the local Playwright install.
# Writes only to the directory this script lives in (the repo checkout);
# the entry program itself writes only to $MAKEFUN_OUTPUT_DIR.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
OUT="${1:-$HERE/entry.png}"
CHROME="$HOME/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"
"$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1024,1024 \
  --screenshot="$OUT" "file://$HERE/page.html"
echo "rendered $OUT"
