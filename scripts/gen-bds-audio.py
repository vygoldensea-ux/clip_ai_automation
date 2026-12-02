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
  public/bds/music/news-bed.mp3   nhạc nền tin tức 112 BPM, ~64s, nối vòng được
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


if __name__ == '__main__':
    main()
