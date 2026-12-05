#!/usr/bin/env python3
"""
vin-voice.py — tạo giọng đọc cho 1 tập kênh Vũ Trụ Nhà Vin bằng VieNeu-TTS.

Mỗi thẻ (chủ đề, từng mẹo, thẻ hỏi) = 1 file riêng  public/vin/<id>/line-XX.wav
→ thẻ hiện đúng lúc giọng bắt đầu đọc, không phải canh tay.
Độ dài từng file được ghi vào src/vin/voice-durations.ts (template tự tính tổng thời lượng).

    npm run voice:vieneu -- --channel vin --episode ep01        # cách chính (= npm run voice:vin -- --episode ep01)
    python3 scripts/vin-voice.py --episode ep01
    python3 scripts/vin-voice.py --episode ep01 --only 3      # tạo lại riêng thẻ số 3
    python3 scripts/vin-voice.py --episode ep01 --voice "Mai Anh"

Giọng mặc định: voice-presets/vin-voice/ref-4s.wav (cắt + lọc nhạc từ clip mẫu).
Thẻ bình luận có `voice: '<tên giọng VieNeu>'` → đọc bằng giọng đó (đổi giọng theo từng người như clip mẫu).
Nhịp đọc học từ video mẫu: đọc liền mạch nguyên văn thẻ, ~5,5 âm tiết/giây, gần như không nghỉ → mặc định --speed 1.12.
"""
import argparse
import importlib.util
import json
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('vv', ROOT / 'scripts/vieneu-voice.py')
vv = importlib.util.module_from_spec(spec)
spec.loader.exec_module(vv)
DUR_FILE = ROOT / 'src/vin/voice-durations.ts'


def episode_lines(ep_id: str) -> dict:
    """{lines: [...], voices: [...]} — voices[i] = giọng riêng của thẻ i ('' = giọng kênh)"""
    code = (
        "import {VIN_EPISODES} from './src/vin/episodes';"
        "import {episodeLines, episodeVoices} from './src/vin/VinReel';"
        f"const e = VIN_EPISODES.find((x) => x.id === {json.dumps(ep_id)});"
        "if (!e) { console.error('NOT_FOUND'); process.exit(2); }"
        "process.stdout.write(JSON.stringify({lines: episodeLines(e), voices: episodeVoices(e)}));"
    )
    with tempfile.NamedTemporaryFile('w', suffix='.tsx', dir=ROOT, delete=False) as f:
        f.write(code)
        tmp = f.name
    try:
        out = subprocess.run(['npx', '-y', 'tsx', tmp], cwd=ROOT, capture_output=True, text=True)
    finally:
        Path(tmp).unlink(missing_ok=True)
    if out.returncode != 0:
        raise SystemExit(f'Không đọc được tập {ep_id}: {out.stderr.strip()[-400:]}')
    return json.loads(out.stdout)


def read_durations() -> dict:
    m = re.search(r'= (\{.*\});', DUR_FILE.read_text(), re.S)
    return json.loads(m.group(1)) if m else {}


def write_durations(d: dict) -> None:
    DUR_FILE.write_text(
        '/**\n * TỰ SINH bởi scripts/vin-voice.py — không sửa tay.\n'
        ' * Độ dài (giây) từng file giọng: [chủ đề, thẻ 1…N, thẻ hỏi].\n */\n'
        f'export const VOICE_DURATIONS: Record<string, number[]> = {json.dumps(d, indent=2)};\n'
    )


def generate(ep_id, only=None, ref=None, voice=None, speed=1.12, temperature=0.75):
    import numpy as np
    from vieneu import Vieneu

    ep = episode_lines(ep_id)
    lines, voices = ep['lines'], ep['voices']
    out_dir = ROOT / 'public/vin' / ep_id
    out_dir.mkdir(parents=True, exist_ok=True)
    tts = Vieneu()
    sr = tts.sample_rate
    base = {'voice': voice} if voice else {'ref_audio': ref or str(vv.VIN_REF)}
    print(f'Giọng kênh: {voice or Path(base["ref_audio"]).name} · tốc độ x{speed}', flush=True)
    durs = read_durations().get(ep_id, [0.0] * len(lines))
    durs = (durs + [0.0] * len(lines))[: len(lines)]

    for i, line in enumerate(lines):
        if only is not None and i not in only:
            continue
        # thẻ có `voice` (người bình luận) → giọng có sẵn của VieNeu theo giới tính; còn lại = giọng kênh
        kw = {'voice': voices[i]} if voices[i] else base
        parts = []
        for u in vv.parse_prosody(line):
            w = vv.trim_silence(np.asarray(tts.infer(u['text'], temperature=temperature, phoneme_dict=vv.PHONEME_DICT, **kw), dtype=np.float32), sr)
            parts += [w, np.zeros(int(sr * (0.16 if u['end_sentence'] else 0.1)), dtype=np.float32)]
        w = np.concatenate(parts[:-1])
        if abs(speed - 1) > 1e-3:
            w = vv.tempo(w, sr, speed)
        f = out_dir / f'line-{i:02d}.wav'
        tts.save(w, f)
        durs[i] = round(len(w) / sr, 2)
        print(f'  [{i:02d}] {durs[i]:5.2f}s  [{voices[i] or "kênh"}]  {line[:60]}', flush=True)

    d = read_durations()
    d[ep_id] = durs
    write_durations(d)
    print(f'Xong · tổng giọng {sum(durs):.1f}s → {DUR_FILE.relative_to(ROOT)}')


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('--episode', required=True)
    ap.add_argument('--only', help='chỉ tạo lại thẻ N, hoặc nhiều thẻ "2,3,9" (0 = chủ đề)')
    ap.add_argument('--ref')
    ap.add_argument('--voice')
    ap.add_argument('--speed', type=float, default=1.12)
    ap.add_argument('--temperature', type=float, default=0.75)
    a = ap.parse_args()
    only = [int(x) for x in a.only.split(',')] if a.only else None
    generate(a.episode, only, a.ref, a.voice, a.speed, a.temperature)


if __name__ == '__main__':
    main()
