#!/bin/bash
# render-bds.sh — render 1 tập kênh Vũ Trụ BĐS + chuẩn hoá âm lượng cho TikTok/Reels/Shorts (-14 LUFS)
#   bash scripts/render-bds.sh ep001
# Trên máy cloud thêm: BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome
set -e
EP="$1"
[ -z "$EP" ] && { echo "Usage: $0 epXXX"; exit 1; }
cd "$(dirname "$0")/.."
mkdir -p outputs/bds
RAW="outputs/bds/$EP.raw.mp4"
OUT="outputs/bds/$EP.mp4"
npx remotion render src/index.ts "Bds-$EP" "$RAW" --codec h264 --pixel-format yuv420p --crf 20 \
  ${BROWSER:+--browser-executable="$BROWSER"} --log=error
ffmpeg -v error -y -i "$RAW" -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k "$OUT"
rm -f "$RAW"
echo "Xong: $OUT"
ffmpeg -i "$OUT" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
