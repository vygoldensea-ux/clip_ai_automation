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
# Kênh Vin to hơn chuẩn chung (-14): mặc định -7 LUFS, đổi bằng LUFS=-10.5 hoặc LUFS=-14.
# loudnorm chỉ tới ~-9 LUFS khi giữ đỉnh dưới -1 dB → từ -9 trở lên dùng: chuẩn hoá -14 → tăng G dB → ép mềm + chặn đỉnh,
# tự dò G (bước 0,5 dB) tới khi đạt mức đích.
TARGET="${LUFS:--7}"
measure() { ffmpeg -nostats -i "$1" -af ebur128 -f null - 2>&1 | awk '/^ +I:/{v=$2} END{print v}'; }
if awk "BEGIN{exit !($TARGET < -9)}"; then
  ffmpeg -v error -y -i "$RAW" -c:v copy -af "loudnorm=I=$TARGET:TP=-1.0:LRA=11" -c:a aac -b:a 192k "$OUT"
else
  TMP="outputs/vin/$EP.base.wav"
  ffmpeg -v error -y -i "$RAW" -vn -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 96000 "$TMP"  # 96 kHz: ép mạnh ở 48 kHz làm đỉnh vọt khi mã hoá AAC
  G=6; CHAIN=""
  while awk "BEGIN{exit !($G <= 20)}"; do
    CHAIN="volume=${G}dB,asoftclip=type=tanh,volume=-1dB,alimiter=limit=0.78:attack=1:release=60:level=disabled"
    ffmpeg -v error -y -i "$TMP" -af "$CHAIN" "outputs/vin/$EP.try.wav"
    I=$(measure "outputs/vin/$EP.try.wav")
    awk "BEGIN{exit !($I >= $TARGET - 0.15)}" && break
    G=$(awk "BEGIN{print $G + 0.5}")
  done
  ffmpeg -v error -y -i "$RAW" -i "outputs/vin/$EP.try.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$OUT"
  # mã hoá AAC có thể làm đỉnh vọt quá 0 dB (tiếng nổ, hét…) → hạ dần 0,5 dB tới khi đỉnh thật ≤ -0,3 dBFS
  peak() { ffmpeg -nostats -i "$1" -af ebur128=peak=true -f null - 2>&1 | awk '/^ +Peak:/{v=$2} END{print v}'; }
  for _ in 1 2 3 4; do
    P=$(peak "$OUT")
    awk "BEGIN{exit !($P <= -0.3)}" && break
    G=$(awk "BEGIN{print $G - 0.5}")
    CHAIN="volume=${G}dB,asoftclip=type=tanh,volume=-1dB,alimiter=limit=0.78:attack=1:release=60:level=disabled"
    ffmpeg -v error -y -i "$TMP" -af "$CHAIN" "outputs/vin/$EP.try.wav"
    ffmpeg -v error -y -i "$RAW" -i "outputs/vin/$EP.try.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$OUT"
    echo "Đỉnh $P dBFS > -0,3 → hạ còn ${G} dB"
  done
  rm -f "$TMP" "outputs/vin/$EP.try.wav"
  echo "Âm lượng: tăng ${G} dB sau chuẩn hoá -14"
fi
rm -f "$RAW"
echo "Xong: $OUT"
ffmpeg -nostats -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):" | tail -2
