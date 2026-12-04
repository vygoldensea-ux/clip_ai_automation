#!/bin/bash
# render-vin.sh — render 1 tập kênh Vũ Trụ Nhà Vin + chuẩn hoá âm lượng (mặc định -7 LUFS, xem dưới)
#   bash scripts/render-vin.sh ep01
# Trên máy cloud thêm: BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome
set -e
EP="$1"
[ -z "$EP" ] && { echo "Usage: $0 epXX"; exit 1; }
cd "$(dirname "$0")/.."
mkdir -p outputs/vin
RAW="outputs/vin/$EP.raw.mp4"
OUT="outputs/vin/$EP.mp4"
npx remotion render src/index.ts "Vin-$EP" "$RAW" --codec h264 --pixel-format yuv420p --crf 16 --jpeg-quality 95 \
  ${BROWSER:+--browser-executable="$BROWSER"} --log=error
# Kênh Vin to hơn chuẩn chung (-14) 2 lần +50% (~+7 dB): mặc định -7 LUFS, đổi bằng LUFS=-10.5 hoặc LUFS=-14
ffmpeg -v error -y -i "$RAW" -c:v copy -af "loudnorm=I=${LUFS:--7}:TP=-1.0:LRA=11" -c:a aac -b:a 192k "$OUT"
rm -f "$RAW"
echo "Xong: $OUT"
