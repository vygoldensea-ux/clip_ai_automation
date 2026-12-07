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
TỐC ĐỘ: --speed 1.1 (kênh dùng) = tăng tốc CẢ FILE sau khi ghép (cả khoảng nghỉ), giữ cao độ — đúng cách làm bản ep002 kênh đã chọn.
PHÁT ÂM: từ nước ngoài được đổi sang cách đọc Việt trước khi đưa vào TTS (bảng PRONOUNCE bên dưới), script vẫn viết chữ gốc.
TUỲ CHỌN THÊM (mặc định TẮT — kênh thích giọng gốc hơn):
    --emo      lên xuống cảm xúc: [chậm] hạ giọng, [nhanh] nâng giọng, câu "?" lên giọng, câu "!" tươi hơn
    --polish   làm mượt: fade 12ms mỗi câu, lọc ồn thấp, de-ess, giảm gắt 3 kHz, ấm 220 Hz, nén nhẹ
    --pitch N  nâng/hạ N nửa cung (giữ formant)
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
# Giọng mặc định = giọng kênh đã chọn (bản ep002 1,10×). Giọng thử khác (dùng --ref):
#   voice-presets/bds-28news-voice/segments/ref-intro-00_00-05_30.wav (biểu cảm hơn, kênh KHÔNG chọn)
#   voice-presets/bds-news-voice/segments/ref-00_30-08_15.wav
DEFAULT_REF = ROOT / 'voice-presets/bds-news-voice/segments/ref-5s-08_55-13_55.wav'

# Cách đọc từ nước ngoài (khớp nguyên từ, không phân biệt hoa thường). Thêm từ mới vào đây.
PRONOUNCE = {
    'Florida': 'phờ lo ri đa',
    # ep003 · Beckham (chờ kênh duyệt)
    'One Thousand Museum': 'oăn thao sần miu di ầm',
    'Zaha Hadid': 'da ha ha đi',
    'Holland Park': 'hô lần pác',
    'Taylor Swift': 'tay lơ xuýp',
    'Beckham': 'bếch cầm',
    'Miami': 'mai a mi',
    'Inter': 'in tơ',
    'London': 'luân đôn',
    'Cotswolds': 'cốt xuôn',
    'Dubai': 'đu bai',
    'penthouse': 'pen thao',
    'MLS': 'em eo ét',
    'Cup': 'cúp',
    'Messi': 'mét xi',
    # pt001 · Blanca City (chờ kênh duyệt)
    'Blanca City': 'bờ lan ca xi ti',
    'Blanca': 'bờ lan ca',
    'Sun Group': 'xăn grúp',
    'Sun World': 'xăn guơn',
    'Beacon': 'bi cần',
    'Casa': 'ca xa',
    'studio': 'xì tu đi ô',
    # ep004 · Taylor Swift (chờ kênh duyệt) — cụm dài đặt trước từ đơn
    'High Watch': 'hai quát',
    'Watch Hill': 'quát hiu',
    'Rhode Island': 'rốt ai lần',
    'Standard Oil': 'xtan đợt oi',
    'Rebekah': 'rê bê ca',
    'Harkness': 'hác nết',
    'Taylor': 'tay lơ',
    'Malibu': 'ma li bu',
    'Beyoncé': 'bi on xê',
    'Jay-Z': 'giây di',
    # tn001 · Tin nóng (chờ kênh duyệt)
    'CBRE': 'xi bi a i',
    'Invest': 'in vét',  # tn003 Vĩnh Thanh Invest
}


def pronounce(text: str) -> str:
    for word, say in PRONOUNCE.items():
        text = re.sub(rf'(?<!\w){re.escape(word)}(?!\w)', say, text, flags=re.IGNORECASE)
    return text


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


SLOW, FAST = 0.88, 1.12
# Lệch cao độ (nửa cung) theo nhịp — tạo đường lên xuống có cảm xúc thay vì đọc đều đều
EMO_PITCH = {'chậm': -0.4, 'nhanh': 0.5, 'thường': 0.0}
EMO_END = {'?': 1.0, '!': 0.6}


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
                end = sent.strip()[-1:] if last else ''
                units.append({'text': p, 'speed': speed, 'pause': gap if last else 0.35, 'tag': tag, 'end_sentence': last,
                              'emo': EMO_PITCH[tag] + EMO_END.get(end, 0.0)})
    return units


def trim_silence(w, sr, thr=0.01):
    """Cắt lặng đầu/cuối mỗi đơn vị để tự kiểm soát khoảng nghỉ."""
    import numpy as np
    idx = np.where(np.abs(w) > thr)[0]
    if len(idx) == 0:
        return w
    pad = int(sr * 0.03)
    return w[max(0, idx[0] - pad): idx[-1] + pad]


def tempo(w, sr, speed, semitones=0.0):
    """Đổi tốc độ + cao độ, giữ formant (ffmpeg rubberband) — giọng cao hơn mà không bị 'chipmunk'."""
    import soundfile as sf
    with tempfile.TemporaryDirectory() as d:
        i, o = Path(d) / 'i.wav', Path(d) / 'o.wav'
        sf.write(i, w, sr)
        af = (f'rubberband=tempo={speed:.4f}:pitch={2 ** (semitones / 12):.5f}'
              ':formant=preserved:pitchq=quality:transients=smooth:window=standard')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(i), '-af', af, str(o)], check=True)
        return sf.read(o, dtype='float32')[0]


def fade(w, sr, ms=12):
    """Fade vào/ra mỗi câu để mối nối không bị 'tách'."""
    import numpy as np
    n = min(int(sr * ms / 1000), len(w) // 2)
    if n > 0:
        r = np.linspace(0, 1, n, dtype=np.float32)
        w = w.copy()
        w[:n] *= r
        w[-n:] *= r[::-1]
    return w


POLISH = ('highpass=f=70,deesser=i=0.4:f=0.5,'
          'equalizer=f=3200:t=q:w=1.4:g=-2.5,equalizer=f=220:t=q:w=1:g=1.5,'
          'acompressor=threshold=-20dB:ratio=2.5:attack=8:release=140:makeup=2,'
          'alimiter=limit=0.95')


def polish(path):
    """Làm mượt cả file: lọc ồn thấp, giảm xì (de-ess), bớt gắt, thêm ấm, nén nhẹ cho đều."""
    tmp = path.with_suffix('.raw.wav')
    path.rename(tmp)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-af', POLISH, str(path)], check=True)
    tmp.unlink()


def main() -> None:
    ap = argparse.ArgumentParser(description='VieNeu-TTS voiceover cho kênh Vũ Trụ BĐS')
    src = ap.add_mutually_exclusive_group()
    src.add_argument('--episode', help='mã tập, vd ep001 (đọc script trong src/bds/episodes)')
    src.add_argument('--text', help='văn bản cần đọc')
    ap.add_argument('--out', help='file wav đầu ra (mặc định public/bds/<episode>/voice.wav)')
    ap.add_argument('--ref', default=str(DEFAULT_REF), help='giọng mẫu 3–5 giây để clone')
    ap.add_argument('--voice', help='dùng giọng có sẵn của VieNeu (bỏ qua --ref)')
    ap.add_argument('--speed', type=float, default=1.0, help='tăng/giảm tốc sau khi tạo (vd 1.1)')
    ap.add_argument('--pitch', type=float, default=0.0, help='nâng/hạ giọng (nửa cung), giữ formant — mặc định 0')
    ap.add_argument('--emo', action='store_true', help='bật lên xuống cảm xúc theo nhịp / dấu câu')
    ap.add_argument('--polish', action='store_true', help='bật làm mượt (fade + EQ + de-ess + nén)')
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
    import numpy as np

    units = parse_prosody(text)
    sr = tts.sample_rate
    parts, marks, t = [], [], 0.0
    for u in units:
        w = tts.infer(pronounce(u['text']), temperature=a.temperature, **kw)
        w = trim_silence(np.asarray(w, dtype=np.float32), sr)
        speed = u['speed']
        semis = a.pitch + (u['emo'] if a.emo else 0.0)
        if abs(speed - 1.0) > 1e-3 or abs(semis) > 1e-3:
            w = tempo(w, sr, speed, semis)
        if a.polish:
            w = fade(w, sr)
        parts.append(w)
        parts.append(np.zeros(int(sr * u['pause']), dtype=np.float32))
        t += (len(w) / sr) + u['pause']
        if u['end_sentence']:
            marks.append(round(t - u['pause'] / 2, 2))
        print(f"  {u['tag']:6s} x{speed:.2f} {semis:+.1f}st {u['text'][:56]}", flush=True)
    wav = np.concatenate(parts[:-1]) if len(parts) > 1 else parts[0]
    tts.save(wav, out)
    if abs(a.speed - 1.0) > 1e-3:
        # tăng tốc cả file (cả khoảng nghỉ) bằng atempo — giữ cao độ, giống bản ep002 kênh đã chọn
        tmp = out.with_suffix('.slow.wav')
        out.rename(tmp)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-af', f'atempo={a.speed}', str(out)], check=True)
        tmp.unlink()
        marks = [round(m / a.speed, 2) for m in marks]
    if a.polish:
        polish(out)
    print('Mốc kết thúc câu (giây):', marks)

    dur = float(subprocess.run(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(out)],
        capture_output=True, text=True, check=True).stdout.strip())
    rel = out.relative_to(ROOT / 'public') if out.is_relative_to(ROOT / 'public') else out
    print(f'Xong: {out}  ({dur:.1f}s)')
    print(f"→ Điền vào tập: voice: '{rel}', voiceSec: {dur:.1f}")


if __name__ == '__main__':
    main()
