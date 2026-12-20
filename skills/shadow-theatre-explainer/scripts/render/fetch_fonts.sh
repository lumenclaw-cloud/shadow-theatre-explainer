#!/bin/bash
# fetch_fonts.sh <project_dir>  — installs the three typefaces the engine expects into <project>/fonts
#   Noto Serif SC 400/700/900 (captions, labels), Noto Sans SC 400/500/700 (small credits), EB Garamond 400 + italic (foreign labels)
set -e
P=$(cd "$1" && pwd); T=$(mktemp -d); mkdir -p "$P/fonts/files"
(cd "$T" && npm init -y >/dev/null && npm install --silent @fontsource/noto-serif-sc @fontsource/noto-sans-sc @fontsource/eb-garamond >/dev/null)
N=$T/node_modules/@fontsource
for w in 400 700 900; do cp "$N/noto-serif-sc/$w.css" "$P/fonts/sc$w.css"; done
for w in 400 500 700; do cp "$N/noto-sans-sc/$w.css" "$P/fonts/sans$w.css"; done
cp "$N/eb-garamond/400.css" "$P/fonts/eb400.css"; cp "$N/eb-garamond/400-italic.css" "$P/fonts/eb400i.css"
cp "$N"/noto-serif-sc/files/*-{400,700,900}-normal.woff2 "$P/fonts/files/"
cp "$N"/noto-sans-sc/files/*-{400,500,700}-normal.woff2 "$P/fonts/files/"
cp "$N"/eb-garamond/files/*-400-{normal,italic}.woff2 "$P/fonts/files/"
rm -rf "$T"; echo "fonts → $P/fonts ($(ls "$P/fonts/files" | wc -l) files)"
