#!/usr/bin/env python3
"""
gen-bds-audio.py — Tổng hợp hiệu ứng âm thanh (SFX) + nhạc nền tin tức cho kênh Vũ Trụ BĐS.

Toàn bộ âm thanh được TẠO BẰNG CODE (numpy) → kênh sở hữu 100%, không lo bản quyền.
Chạy lại để tạo lại file:  python3 scripts/gen-bds-audio.py

Đầu ra (48 kHz):
  public/bds/sfx/whoosh.wav   lướt gió      — logo bay vào / chuyển cảnh
  public/bds/sfx/impact.wav   bùm trầm      — logo "đáp" xuống
  public/bds/sfx/pop.wav      bật nhẹ       — chữ / thẻ số liệu bật lên
  public/bds/sfx/tear.wav     xé giấy       — nhãn dán giấy xé xuất hiện
  public/bds/sfx/ding.wav     chuông        — chốt CTA / handle
  public/bds/music/news-bed.mp3   nhạc nền tin tức 112 BPM, ~64s, nối vòng được (có trống)
  public/bds/music/soft-bed.mp3   nhạc nền êm 117 BPM, ~66s — MẶC ĐỊNH của kênh từ 12/2026.
      Học không khí từ video mẫu 28News (piano/pad, không trống, Đô trưởng/La thứ, thấp hơn giọng ~11–19 dB)
      nhưng là bản sáng tác mới bằng code, không sao chép giai điệu.
"""
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 48_000
ROOT = Path(__file__).resolve().parent.parent
rng = np.random.default_rng(250610)


def t(sec):
    return np.arange(int(SR * sec)) / SR


def env_ad(n, a=0.005, d=0.2, curve=4.0):
    """Đường bao attack nhanh + decay mũ."""
    x = np.arange(n) / SR
    att = np.clip(x / max(a, 1e-4), 0, 1)
    dec = np.exp(-curve * np.clip(x - a, 0, None) / d)
    return att * dec


def lowpass(x, cutoff):
    """Lọc thông thấp 1 cực (cutoff có thể là mảng theo thời gian)."""
    cutoff = np.broadcast_to(cutoff, x.shape)
    y = np.zeros_like(x)
    acc = 0.0
    for i in range(len(x)):
        alpha = 1 - np.exp(-2 * np.pi * cutoff[i] / SR)
        acc += alpha * (x[i] - acc)
        y[i] = acc
    return y


def highpass(x, cutoff):
    return x - lowpass(x, cutoff)


def norm(x, peak=0.9):
    m = np.max(np.abs(x)) or 1.0
    return (x / m * peak).astype(np.float32)


def fade(x, fin=0.003, fout=0.02):
    n_in, n_out = int(SR * fin), int(SR * fout)
    x = x.copy()
    x[:n_in] *= np.linspace(0, 1, n_in)
    x[-n_out:] *= np.linspace(1, 0, n_out)
    return x


# ─── SFX ─────────────────────────────────────────────────────────────────────

def whoosh(sec=0.55):
    n = int(SR * sec)
    noise = rng.standard_normal(n)
    sweep = np.geomspace(300, 6000, n)  # gió quét từ trầm lên cao
    body = lowpass(highpass(noise, 150), sweep)
    shape = np.sin(np.linspace(0, np.pi, n)) ** 1.6
    return fade(norm(body * shape, 0.7))


def impact(sec=0.7):
    x = t(sec)
    f = 95 * np.exp(-x * 6) + 42  # tần số trượt xuống
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(len(x), 0.002, 0.35)
    click = lowpass(rng.standard_normal(len(x)), 2500) * env_ad(len(x), 0.001, 0.02)
    return fade(norm(sub + 0.35 * click, 0.9))


def pop(sec=0.16, base=520):
    x = t(sec)
    f = base * (1 + 1.6 * np.exp(-x * 60))  # bật: cao độ rơi nhanh
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(len(x), 0.002, 0.06)
    tick = highpass(rng.standard_normal(len(x)), 3000) * env_ad(len(x), 0.0005, 0.006)
    return fade(norm(tone + 0.25 * tick, 0.75))


def tear(sec=0.42):
    n = int(SR * sec)
    out = np.zeros(n)
    # xé giấy = chuỗi tiếng rách ngắn dồn dập, mật độ giảm dần
    pos = 0
    while pos < n - 400:
        ln = int(rng.integers(120, 600))
        burst = highpass(rng.standard_normal(ln), 1800) * np.hanning(ln) * rng.uniform(0.4, 1.0)
        out[pos:pos + ln] += burst
        pos += int(rng.integers(150, 900) * (1 + pos / n * 2))
    out = lowpass(out, 7000) * np.linspace(1, 0.5, n)
    return fade(norm(out, 0.6))


def ding(sec=1.3, base=1318.5):  # E6
    x = t(sec)
    partials = [(1, 1.0, 1.0), (2.0, 0.45, 0.7), (2.76, 0.25, 0.5), (5.4, 0.12, 0.3)]
    y = sum(a * np.sin(2 * np.pi * base * r * x) * np.exp(-x * (2.2 / d)) for r, a, d in partials)
    y += 0.6 * np.sin(2 * np.pi * base * 0.75 * x) * np.exp(-x * 3.5)  # nốt quãng 4 bên dưới cho ấm
    return fade(norm(y * env_ad(len(x), 0.002, 10, 0.1), 0.6), fout=0.1)


# ─── NHẠC NỀN TIN TỨC ────────────────────────────────────────────────────────

BPM = 112
BEAT = 60 / BPM
BAR = 4 * BEAT
A = 440.0


def midi(n):
    return A * 2 ** ((n - 69) / 12)


def saw(f, x):
    ph = (f * x) % 1.0
    return 2 * ph - 1


def news_bed(bars=30):
    total = int(SR * BAR * bars)
    mix = np.zeros(total)
    # Vòng hợp âm Am – F – C – G (giọng thứ, nghiêm túc kiểu bản tin), mỗi hợp âm 1 ô nhịp
    prog = [(57, [57, 60, 64]), (53, [53, 57, 60]), (48, [55, 60, 64]), (55, [55, 59, 62])]

    def place(sig, start):
        s = int(start * SR)
        e = min(total, s + len(sig))
        if s < total:
            mix[s:e] += sig[: e - s]

    for b in range(bars):
        root, chord = prog[b % 4]
        t0 = b * BAR
        intro = min(1.0, (b + 1) / 2)  # 2 ô nhịp đầu vào nhẹ
        # Bass móc 8 nốt móc đơn (pulsing) — chữ ký "tin tức"
        for k in range(8):
            x = t(BEAT / 2 * 0.97)
            f = midi(root - 24 + (12 if k in (3, 7) else 0))
            note = lowpass(saw(f, x) + 0.5 * np.sin(2 * np.pi * f * x), 600) * env_ad(len(x), 0.004, 0.18, 2.5)
            place(0.32 * intro * note, t0 + k * BEAT / 2)
        # Pad hợp âm mềm (2 lớp saw lệch nhẹ, lọc thấp)
        x = t(BAR)
        pad = sum(saw(midi(n) * dt, x) for n in chord for dt in (0.997, 1.003))
        pad = lowpass(pad, 900) * np.minimum(1, x / 0.04) * np.minimum(1, (BAR - x) / 0.04)
        place(0.05 * pad, t0)
        # Kick ở phách 1 & 3
        for k in (0, 2):
            kx = t(0.35)
            kf = 120 * np.exp(-kx * 25) + 48
            kick = np.sin(2 * np.pi * np.cumsum(kf) / SR) * env_ad(len(kx), 0.001, 0.12)
            place(0.55 * intro * kick, t0 + k * BEAT)
        # Clap nhẹ ở phách 2 & 4 (từ ô 4)
        if b >= 4:
            for k in (1, 3):
                cl = highpass(rng.standard_normal(int(SR * 0.18)), 1200) * env_ad(int(SR * 0.18), 0.001, 0.05)
                place(0.12 * cl, t0 + k * BEAT)
        # Hi-hat móc kép (tiếng "tích tắc" đồng hồ bản tin)
        for k in range(16):
            hh = highpass(rng.standard_normal(int(SR * 0.05)), 7000) * env_ad(int(SR * 0.05), 0.0005, 0.015)
            place((0.09 if k % 2 == 0 else 0.05) * intro * hh, t0 + k * BEAT / 4)
        # Chuông "ping" đầu mỗi 4 ô nhịp
        if b % 4 == 0:
            place(0.10 * ding(1.6, midi(76)), t0)
    # Nối vòng: fade ngắn 2 đầu
    mix = fade(mix, 0.05, 0.8)
    return norm(mix, 0.8)


# ─── NHẠC NỀN ÊM (soft-bed) ──────────────────────────────────────────────────

SOFT_BPM = 117
SOFT_BEAT = 60 / SOFT_BPM
SOFT_BAR = 4 * SOFT_BEAT


def lp(x, cutoff):
    """Lọc thông thấp 1 cực, vector hoá (scipy)."""
    from scipy.signal import lfilter
    a = np.exp(-2 * np.pi * cutoff / SR)
    return lfilter([1 - a], [1, -a], x)


def piano(f, sec, vel=1.0):
    """Nốt piano mềm: vài hoạ âm hơi lệch (inharmonic) tắt dần, hoạ âm cao tắt nhanh hơn."""
    x = t(sec)
    y = np.zeros_like(x)
    for k, amp in [(1, 1.0), (2, 0.55), (3, 0.32), (4, 0.2), (5, 0.12), (6, 0.07), (8, 0.03)]:
        fk = f * k * (1 + 0.0004 * k * k)
        y += amp * np.sin(2 * np.pi * fk * x) * np.exp(-x * (1.2 + 0.55 * k))
    y *= np.minimum(1, x / 0.004) * np.minimum(1, (sec - x) / 0.08)
    return vel * y


def soft_bed(bars=32):
    total = int(SR * SOFT_BAR * bars)
    mix = np.zeros(total)
    # Vòng I–V–vi–IV ở Đô trưởng (C – G – Am – F): sáng, nhẹ nhàng, hợp kể chuyện
    prog = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])]
    # Câu nhạc chuông cao (ngũ cung Đô) — 1 nốt mỗi 2 phách ở ô nhịp chẵn, nghỉ ở ô lẻ
    melody = [[76, 79, 81, 79], [74, 76, 79, 76], [72, 76, 74, 72], [72, 69, 72, 74]]

    def place(sig, start):
        s0 = max(0, int(start * SR))
        e = min(total, s0 + len(sig))
        if s0 < total:
            mix[s0:e] += sig[: e - s0]

    for b in range(bars):
        root, chord = prog[b % 4]
        t0 = b * SOFT_BAR
        intro = min(1.0, (b + 1) / 2)
        # Piano rải hợp âm 8 nốt móc đơn: gốc-5-8-3 lặp, lực nốt lên xuống nhẹ cho "người thật"
        arp = [chord[0], chord[1], chord[2], chord[1] + 12, chord[2], chord[1], chord[0] + 12, chord[1]]
        for k, n in enumerate(arp):
            vel = (0.9 if k % 2 == 0 else 0.65) * (1 + 0.08 * rng.standard_normal())
            place(0.16 * intro * piano(midi(n), SOFT_BEAT * 1.6, vel), t0 + k * SOFT_BEAT / 2 + 0.004 * rng.standard_normal())
        # Bass piano trầm ở phách 1 (và phách 3 nhẹ hơn)
        place(0.22 * piano(midi(root), SOFT_BAR * 0.9), t0)
        place(0.10 * piano(midi(root + 7), SOFT_BEAT * 1.8), t0 + 2 * SOFT_BEAT)
        # Pad sine êm, vào/ra chậm — lớp "không khí" nền
        x = t(SOFT_BAR)
        pad = sum(np.sin(2 * np.pi * midi(n - 12) * dt * x) for n in chord for dt in (0.998, 1.002))
        pad = lp(pad, 1200) * np.minimum(1, x / 0.6) * np.minimum(1, (SOFT_BAR - x) / 0.6)
        place(0.045 * pad, t0)
        # Chuông cao (từ ô 4), chỉ ô nhịp chẵn
        if b >= 4 and b % 2 == 0:
            for k, n in enumerate(melody[(b // 2) % 4]):
                place(0.07 * piano(midi(n), SOFT_BEAT * 2.2, 0.8), t0 + k * 2 * SOFT_BEAT * 0.5 + (SOFT_BEAT if k >= 2 else 0))
    # Vang nhẹ (2 tiếng dội ngắn) cho mềm, rồi nối vòng
    wet = np.zeros_like(mix)
    for d, g in [(0.11, 0.25), (0.23, 0.15), (0.37, 0.08)]:
        n = int(d * SR)
        wet[n:] += g * mix[:-n]
    mix = lp(mix + wet, 11000)
    mix = fade(mix, 0.05, 1.0)
    return norm(mix, 0.8)


def main():
    sfx = ROOT / 'public/bds/sfx'
    mus = ROOT / 'public/bds/music'
    sfx.mkdir(parents=True, exist_ok=True)
    mus.mkdir(parents=True, exist_ok=True)
    for name, fn in [('whoosh', whoosh), ('impact', impact), ('pop', pop), ('tear', tear), ('ding', ding)]:
        sf.write(sfx / f'{name}.wav', fn(), SR)
        print('sfx', name)
    sf.write(mus / 'news-bed.wav', news_bed(), SR)
    import subprocess
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(mus / 'news-bed.wav'), '-b:a', '192k', str(mus / 'news-bed.mp3')], check=True)
    (mus / 'news-bed.wav').unlink()
    print('music news-bed', round(30 * BAR, 1), 's')
    sf.write(mus / 'soft-bed.wav', soft_bed(), SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(mus / 'soft-bed.wav'), '-b:a', '192k', str(mus / 'soft-bed.mp3')], check=True)
    (mus / 'soft-bed.wav').unlink()
    print('music soft-bed', round(32 * SOFT_BAR, 1), 's')


if __name__ == '__main__':
    main()
