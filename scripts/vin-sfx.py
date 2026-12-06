"""Tạo hiệu ứng âm thanh hài cho kênh Vũ Trụ Nhà Vin (tự tổng hợp, không dùng file ngoài).
  public/vin/sfx/boing.wav  — "boing" lò xo, dùng khi sticker cười / sốc / liếc bật ra
  public/vin/sfx/wahwah.wav — kèn buồn "wah wah wah waaah", dùng cho sticker khóc
  public/vin/sfx/boom-synth.wav — tiếng nổ trầm tự tạo (dự phòng; boom.wav = file kênh cung cấp)
Chạy: python3 scripts/vin-sfx.py
"""
import wave
import numpy as np

SR = 48000


def save(p, x):
    x = x / np.max(np.abs(x)) * 0.85
    with wave.open(p, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def boing():
    t = np.arange(int(SR * 0.55)) / SR
    f = 180 + 260 * np.exp(-t * 7)
    vib = 1 + 0.10 * np.sin(2 * np.pi * (28 - 20 * t) * t)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR
    return (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * np.exp(-t * 5.5) * np.minimum(1, t * 400)


def wahwah():
    notes = [(311, 0.32), (294, 0.32), (277, 0.32), (262, 1.0)]
    out = []
    for i, (fr, d) in enumerate(notes):
        t = np.arange(int(SR * d)) / SR
        v = 1 + (0.025 * np.sin(2 * np.pi * 6 * t) * np.minimum(1, t * 3) if i == 3 else 0)
        ph = 2 * np.pi * np.cumsum(fr * v) / SR
        s = sum((1 / k) * np.sin(k * ph) for k in range(1, 9))
        wah = 0.5 - 0.5 * np.cos(2 * np.pi * np.minimum(t / 0.3, 1)) if i < 3 else 0.6 + 0.4 * np.sin(2 * np.pi * 3 * t)
        s = np.sin(ph) * (1 - 0.5 * wah) + s * 0.5 * wah
        env = np.minimum(1, t * 60) * np.minimum(1, (d - t) * 25)
        if i == 3:
            env *= np.exp(-t * 1.2)
        out.append(s * env)
    return np.concatenate(out)


def boom():
    """tiếng nổ: cú đấm trầm (sin quét xuống) + nhiễu lọc thấp tắt dần"""
    rng = np.random.default_rng(7)
    t = np.arange(int(SR * 1.6)) / SR
    thump = np.sin(2 * np.pi * np.cumsum(30 + 90 * np.exp(-t * 9)) / SR) * np.exp(-t * 3.2)
    n = rng.standard_normal(len(t))
    for k in (0.08, 0.05, 0.03):  # lọc thấp đơn giản nhiều lớp
        out = np.empty_like(n); acc = 0.0
        for i, v in enumerate(n):
            acc += k * (v - acc); out[i] = acc
        n = out
    rumble = n / np.max(np.abs(n)) * np.exp(-t * 2.4)
    crack = rng.standard_normal(len(t)) * np.exp(-t * 40) * 0.5
    return (1.0 * thump + 0.9 * rumble + crack) * np.minimum(1, t * 800)


if __name__ == '__main__':
    save('public/vin/sfx/boing.wav', boing())
    save('public/vin/sfx/wahwah.wav', wahwah())
    # boom.wav hiện dùng file nổ kênh cung cấp; bản tự tạo ghi ra boom-synth.wav để dự phòng
    save('public/vin/sfx/boom-synth.wav', boom())
    print('ok')
