#!/bin/bash
# render-vin.sh — render 1 tập kênh Vũ Trụ Nhà Vin + chuẩn hoá -14 LUFS (TikTok/Reels/Shorts)
#   bash scripts/render-vin.sh ep01
# Trên máy cloud thêm: BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome
set -e
EP="$1"
[ -z "$EP" ] && { echo "Usage: $0 epXX"; exit 1; }
cd "$(dirname "$0")/.."
mkdir -p outputs/vin
RAW="outputs/vin/$EP.raw.mp4"
OUT="outputs/vin/$EP.mp4"
npx remotion render src/index.ts "Vin-$EP" "$RAW" --codec h264 --pixel-format yuv420p --crf 20 \
  ${BROWSER:+--browser-executable="$BROWSER"} --log=error
ffmpeg -v error -y -i "$RAW" -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k "$OUT"
rm -f "$RAW"
echo "Xong: $OUT"
