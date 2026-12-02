#!/usr/bin/env python3
"""
vieneu-voice.py — Tạo voiceover tiếng Việt bằng VieNeu-TTS (v3 Turbo, chạy CPU, không cần GPU).

Cài đặt (1 lần):
    pip install vieneu==3.8.6 onnxruntime==1.22.1
    # onnxruntime >= 1.23 từ chối file trọng số ngoài nằm trong cache HuggingFace (symlink) → giữ 1.22.1
    # Lần chạy đầu tự tải model (~540 MB) từ huggingface.co

Dùng:
    # Clone giọng dẫn tin của kênh (mặc định) cho cả tập — đọc `script` trong src/bds/episodes
    python3 scripts/vieneu-voice.py --episode ep001
    # Văn bản tự do
    python3 scripts/vieneu-voice.py --text "Xin chào cả nhà" --out public/bds/test.wav
    # Dùng giọng có sẵn của VieNeu thay vì clone (xem --list-voices)
    python3 scripts/vieneu-voice.py --episode ep001 --voice "Mai Anh"

Mặc định ghi ra public/bds/<episode>/voice.wav và in độ dài để điền vào `voiceSec`.
"""
import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_REF = ROOT / 'voice-presets/bds-news-voice/segments/ref-5s-08_55-13_55.wav'


def episode_script(ep_id: str) -> str:
    """Lấy `script` của tập từ src/bds/episodes (TypeScript) qua tsx."""
    code = (
        "import {EPISODES} from './src/bds/episodes';"
        f"const e = EPISODES.find((x) => x.id === {json.dumps(ep_id)});"
        "if (!e || !e.script) { console.error('NOT_FOUND'); process.exit(2); }"
        "process.stdout.write(e.script);"
    )
    with tempfile.NamedTemporaryFile('w', suffix='.ts', dir=ROOT, delete=False) as f:
        f.write(code)
        tmp = f.name
    try:
        out = subprocess.run(['npx', '-y', 'tsx', tmp], cwd=ROOT, capture_output=True, text=True)
    finally:
        Path(tmp).unlink(missing_ok=True)
    if out.returncode != 0:
        sys.exit(f'Không tìm thấy script của tập {ep_id}: {out.stderr.strip()}')
    return out.stdout.strip()


def main() -> None:
    ap = argparse.ArgumentParser(description='VieNeu-TTS voiceover cho kênh Vũ Trụ BĐS')
    src = ap.add_mutually_exclusive_group()
    src.add_argument('--episode', help='mã tập, vd ep001 (đọc script trong src/bds/episodes)')
    src.add_argument('--text', help='văn bản cần đọc')
    ap.add_argument('--out', help='file wav đầu ra (mặc định public/bds/<episode>/voice.wav)')
    ap.add_argument('--ref', default=str(DEFAULT_REF), help='giọng mẫu 3–5 giây để clone')
    ap.add_argument('--voice', help='dùng giọng có sẵn của VieNeu (bỏ qua --ref)')
    ap.add_argument('--speed', type=float, default=1.0, help='tăng/giảm tốc sau khi tạo (vd 1.1)')
    ap.add_argument('--temperature', type=float, default=0.8)
    ap.add_argument('--list-voices', action='store_true', help='liệt kê giọng có sẵn rồi thoát')
    a = ap.parse_args()

    from vieneu import Vieneu  # import muộn để --help chạy được khi chưa cài

    tts = Vieneu()
    if a.list_voices:
        for label, vid in tts.list_preset_voices():
            print(f'{vid:20s} {label}')
        return

    if a.episode:
        text = episode_script(a.episode)
        out = Path(a.out) if a.out else ROOT / 'public/bds' / a.episode / 'voice.wav'
    elif a.text:
        text = a.text
        if not a.out:
            sys.exit('Cần --out khi dùng --text')
        out = Path(a.out)
    else:
        sys.exit('Cần --episode hoặc --text')

    out.parent.mkdir(parents=True, exist_ok=True)
    kw = {'voice': a.voice} if a.voice else {'ref_audio': a.ref}
    print(f'Đang tạo voice ({len(text.split())} từ) bằng {"giọng " + a.voice if a.voice else "clone " + Path(a.ref).name} …', flush=True)
    wav = tts.infer(text, temperature=a.temperature, **kw)

    if abs(a.speed - 1.0) > 1e-3:
        with tempfile.TemporaryDirectory() as d:
            raw = Path(d) / 'raw.wav'
            tts.save(wav, raw)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', f'atempo={a.speed}', str(out)], check=True)
    else:
        tts.save(wav, out)

    dur = float(subprocess.run(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(out)],
        capture_output=True, text=True, check=True).stdout.strip())
    rel = out.relative_to(ROOT / 'public') if out.is_relative_to(ROOT / 'public') else out
    print(f'Xong: {out}  ({dur:.1f}s)')
    print(f"→ Điền vào tập: voice: '{rel}', voiceSec: {dur:.1f}")


if __name__ == '__main__':
    main()
