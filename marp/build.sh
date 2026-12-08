#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
OUTPUT_DIR="$SCRIPT_DIR/dist"
THEME_FILE="$SCRIPT_DIR/theme.css"
SLIDE_FILE="$SCRIPT_DIR/seminarfachabend.md"

mkdir -p "$OUTPUT_DIR/assets"
cp -- "$SCRIPT_DIR/assets/scratch-transparent.png" "$OUTPUT_DIR/assets/"

marp --theme-set "$THEME_FILE" --html --allow-local-files --pdf \
  "$SLIDE_FILE" -o "$OUTPUT_DIR/seminarfachabend.pdf"

marp --theme-set "$THEME_FILE" --html --allow-local-files \
  "$SLIDE_FILE" -o "$OUTPUT_DIR/seminarfachabend.html"

marp --theme-set "$THEME_FILE" --notes \
  "$SLIDE_FILE" -o "$OUTPUT_DIR/seminarfachabend-notizen.txt"
