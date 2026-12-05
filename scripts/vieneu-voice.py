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

NHẤN NHÁ (đánh dấu ngay trong script, học từ cách dẫn Rick's Clips):
    [chậm]     các câu sau đọc chậm lại (~0.88×) + nghỉ dài sau câu — hook, cú lật, câu chốt
    [nhanh]    các câu sau đọc nhanh (~1.12×) — đoạn liệt kê / dồn dập
    [thường]   trở lại tốc độ thường (mỗi nhãn giữ hiệu lực tới nhãn kế tiếp)
    //         ngắt nhịp ~0.35s giữa câu (tạo hồi hộp trước con số / cú lật)
    …          giống //, ngắt ngắn trước vế bất ngờ
Nghỉ giữa các câu mặc định 0.22s (Rick's Clips: trung vị 0.26s, tối đa 0.4s — gần như không có khoảng lặng).
In ra mốc kết thúc từng câu để canh `sec` của từng đoạn hình.
"""
import argparse
import re
import json
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_REF = ROOT / 'voice-presets/bds-news-voice/segments/ref-5s-08_55-13_55.wav'
VIN_REF = ROOT / 'voice-presets/vin-voice/ref-4s.wav'  # giọng mô phỏng clip mẫu kênh Vũ Trụ Nhà Vin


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


# ─── SỬA PHÁT ÂM ────────────────────────────────────────────────────────────
# Ghi đè phiên âm từng từ (tham số phoneme_dict chính thức của VieNeu, khớp cả từ, không phân biệt hoa thường).
# Từ điển gốc ghi "vin" = vˈi6n (thanh NẶNG → đọc "vịn"); tên riêng "Vin" (Vũ Trụ Nhà Vin, Vinhomes…)
# phải đọc thanh ngang vˈin. Chữ "vịn" có dấu không bị ảnh hưởng.
# Thêm từ khác: phiên âm thanh ngang không có số (vd "xin" = sˈin), các thanh khác thêm số 2–6.
PHONEME_DICT = {
    'vin': 'vˈin',
}


SLOW, FAST = 0.88, 1.12


def parse_prosody(text: str):
    """Tách script thành đơn vị đọc theo câu / dấu ngắt, kèm tốc độ + khoảng nghỉ.
    Nhãn [chậm]/[nhanh]/[thường] giữ hiệu lực cho các câu sau cho tới nhãn kế tiếp."""
    units = []
    tag = 'thường'
    for chunk in re.split(r'(\[(?:chậm|nhanh|thường)\])', text):
        m = re.fullmatch(r'\[(chậm|nhanh|thường)\]', chunk.strip())
        if m:
            tag = m.group(1)
            continue
        speed, gap = {'chậm': (SLOW, 0.4), 'nhanh': (FAST, 0.18)}.get(tag, (1.0, 0.22))
        for sent in re.findall(r'[^.?!]+[.?!]*', chunk):
            pieces = [p.strip() for p in re.split(r'//|…|\.\.\.', sent) if p.strip(' .')]
            for i, p in enumerate(pieces):
                last = i == len(pieces) - 1
                units.append({'text': p, 'speed': speed, 'pause': gap if last else 0.35, 'tag': tag, 'end_sentence': last})
    return units


def trim_silence(w, sr, thr=0.01):
    """Cắt lặng đầu/cuối mỗi đơn vị để tự kiểm soát khoảng nghỉ."""
    import numpy as np
    idx = np.where(np.abs(w) > thr)[0]
    if len(idx) == 0:
        return w
    pad = int(sr * 0.03)
    return w[max(0, idx[0] - pad): idx[-1] + pad]


def tempo(w, sr, speed):
    """Đổi tốc độ giữ cao độ (ffmpeg atempo)."""
    import numpy as np
    import soundfile as sf
    with tempfile.TemporaryDirectory() as d:
        i, o = Path(d) / 'i.wav', Path(d) / 'o.wav'
        sf.write(i, w, sr)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(i), '-af', f'atempo={speed}', str(o)], check=True)
        return sf.read(o, dtype='float32')[0]


def main() -> None:
    ap = argparse.ArgumentParser(description='VieNeu-TTS voiceover cho kênh Vũ Trụ BĐS')
    src = ap.add_mutually_exclusive_group()
    src.add_argument('--episode', help='mã tập, vd ep001 (đọc script trong src/bds/episodes)')
    src.add_argument('--text', help='văn bản cần đọc')
    ap.add_argument('--channel', choices=['bds', 'vin'], default='bds',
                    help='vin = kênh Vũ Trụ Nhà Vin: mỗi thẻ 1 file, giọng mô phỏng clip mẫu, tự ghi src/vin/voice-durations.ts')
    ap.add_argument('--only', help='(vin) chỉ tạo lại thẻ N hoặc "2,3,9", 0 = chủ đề')
    ap.add_argument('--out', help='file wav đầu ra (mặc định public/bds/<episode>/voice.wav)')
    ap.add_argument('--ref', default=None, help='giọng mẫu 3–5 giây để clone')
    ap.add_argument('--voice', help='dùng giọng có sẵn của VieNeu (bỏ qua --ref)')
    ap.add_argument('--speed', type=float, default=None, help='tăng/giảm tốc sau khi tạo (vd 1.1)')
    ap.add_argument('--temperature', type=float, default=0.8)
    ap.add_argument('--list-voices', action='store_true', help='liệt kê giọng có sẵn rồi thoát')
    a = ap.parse_args()

    if a.channel == 'vin':
        if not a.episode:
            sys.exit('Kênh vin cần --episode')
        import importlib.util
        spec = importlib.util.spec_from_file_location('vin_voice', ROOT / 'scripts/vin-voice.py')
        vin = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(vin)
        vin.generate(a.episode, only=[int(x) for x in a.only.split(',')] if a.only else None, ref=a.ref or str(VIN_REF), voice=a.voice,
                     speed=a.speed or 1.12, temperature=a.temperature)
        return
    a.ref = a.ref or str(DEFAULT_REF)
    a.speed = a.speed or 1.0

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
    import numpy as np

    units = parse_prosody(text)
    sr = tts.sample_rate
    parts, marks, t = [], [], 0.0
    for u in units:
        w = tts.infer(u['text'], temperature=a.temperature, phoneme_dict=PHONEME_DICT, **kw)
        w = trim_silence(np.asarray(w, dtype=np.float32), sr)
        speed = u['speed'] * a.speed
        if abs(speed - 1.0) > 1e-3:
            w = tempo(w, sr, speed)
        parts.append(w)
        parts.append(np.zeros(int(sr * u['pause']), dtype=np.float32))
        t += (len(w) / sr) + u['pause']
        if u['end_sentence']:
            marks.append(round(t - u['pause'] / 2, 2))
        print(f"  {u['tag']:6s} x{speed:.2f} {u['text'][:60]}", flush=True)
    wav = np.concatenate(parts[:-1]) if len(parts) > 1 else parts[0]
    tts.save(wav, out)
    print('Mốc kết thúc câu (giây):', marks)

    dur = float(subprocess.run(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(out)],
        capture_output=True, text=True, check=True).stdout.strip())
    rel = out.relative_to(ROOT / 'public') if out.is_relative_to(ROOT / 'public') else out
    print(f'Xong: {out}  ({dur:.1f}s)')
    print(f"→ Điền vào tập: voice: '{rel}', voiceSec: {dur:.1f}")


if __name__ == '__main__':
    main()
