#!/bin/bash
# setup-bds.sh — cài trọn bộ công cụ kênh Vũ Trụ BĐS trên máy / môi trường mới (chạy lại nhiều lần không sao)
#   bash scripts/setup-bds.sh            # cài thư viện
#   bash scripts/setup-bds.sh --models   # + tải sẵn model giọng VieNeu (~600 MB) và model xoá nền rembg (~930 MB)
set -e
cd "$(dirname "$0")/.."

echo "== Node: Remotion"
npm ci --no-audit --no-fund

echo "== Python: VieNeu-TTS (giọng), rembg (xoá nền), ảnh/âm thanh"
# giữ onnxruntime 1.22.1 — bản mới hơn lỗi đọc model VieNeu từ cache HF
pip install -q vieneu==3.8.6 onnxruntime==1.22.1 rembg==2.0.88 pillow numpy scipy soundfile

echo "== Kiểm tra công cụ"
# import thử: bắt lỗi sai phiên bản (vd onnxruntime) ngay lúc cài, không đợi lúc tạo giọng
python3 -c "import vieneu, rembg, onnxruntime, PIL, numpy, scipy, soundfile; print('Python OK · onnxruntime', onnxruntime.__version__)"
command -v ffmpeg >/dev/null && echo "ffmpeg OK" || echo "THIẾU ffmpeg → apt-get install -y ffmpeg"
CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome
[ -x "$CHROME" ] && echo "Chrome OK: BROWSER=$CHROME" || echo "Không thấy $CHROME — Remotion sẽ tự tải Chrome headless, hoặc đặt BROWSER=<đường dẫn chrome>"

if [ "$1" = "--models" ]; then
  echo "== Tải sẵn model"
  # in 5 dòng lỗi cuối nếu tải hỏng (thường do mạng chặn huggingface.co / github.com) thay vì nuốt lỗi
  LOG=$(mktemp)
  python3 -c "from vieneu import Vieneu; Vieneu()" >"$LOG" 2>&1 && echo "VieNeu OK" \
    || { echo "VieNeu: tải model lỗi (cần mạng tới huggingface.co):"; tail -5 "$LOG"; }
  python3 -c "from rembg import new_session; new_session('birefnet-portrait')" >"$LOG" 2>&1 && echo "rembg OK" \
    || { echo "rembg: tải model lỗi (cần mạng tới github.com / objects.githubusercontent.com):"; tail -5 "$LOG"; }
  rm -f "$LOG"
fi
echo "Xong. Đọc SETUP-MOI-TRUONG.md để bắt đầu."
