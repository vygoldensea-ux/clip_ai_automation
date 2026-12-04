/**
 * Các khối hình dùng chung cho kênh Vũ Trụ BĐS — tông ĐEN · TRẮNG · VÀNG (12/2026).
 * Cạnh thẳng, nền đen liền, ảnh tràn sát mép, đường kẻ vàng mảnh — KHÔNG còn giấy xé.
 * Logo ảnh Vinivers nền trong suốt.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

import {BRAND, COLOR, FPS, FONT, SAFE, SAFE_Y, SERIES, SFX} from './brand';
import type {Theme} from './brand';
import type {Caption, Fact, LowerThird, Media, Series} from './types';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const fadeUp = (frame: number, start: number, dur = 12, dist = 24) => {
  const p = interpolate(frame, [start, start + dur], [0, 1], clamp);
  return {opacity: p, transform: `translateY(${(1 - p) * dist}px)`};
};

const usePop = (start: number) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - start, fps, config: {damping: 14, stiffness: 160}});
};

export const TEXT_SHADOW = '0 3px 0 rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.55)';

// ─── ÂM THANH ────────────────────────────────────────────────────────────────

/** Mức hiệu ứng âm thanh của tập (ep.sfx): 'full' mọi tiếng · 'light' chỉ tiếng có `keep` · 'none' tắt hết */
export const SfxLevel = React.createContext<'full' | 'light' | 'none'>('full');

/** Phát 1 hiệu ứng âm thanh tại `at` (frame, tính trong Sequence cha). `keep` = vẫn phát ở mức 'light' */
export const Sfx: React.FC<{name: keyof typeof SFX; at: number; volume?: number; keep?: boolean}> = ({name, at, volume = 0.6, keep}) => {
  const level = React.useContext(SfxLevel);
  if (level === 'none' || (level === 'light' && !keep)) return null;
  return (
    <Sequence from={Math.max(0, Math.round(at))} durationInFrames={2 * FPS} layout="none">
      <Audio src={staticFile(SFX[name])} volume={volume} />
    </Sequence>
  );
};

// ─── NỀN / NHÃN ──────────────────────────────────────────────────────────────

/** Nền đen liền + vignette rất nhẹ */
export const DarkBg: React.FC<{theme: Theme}> = ({theme}) => (
  <AbsoluteFill style={{background: `radial-gradient(120% 80% at 50% 40%, ${COLOR.panel} 0%, ${theme.bg} 70%)`}} />
);

/** Đường kẻ vàng mảnh nằm ngang */
export const GoldRule: React.FC<{top: number; left?: number; width?: number; progress?: number}> = ({top, left = 0, width = 1080, progress = 1}) => (
  <div style={{position: 'absolute', top, left, width: width * progress, height: 4, background: COLOR.gold}} />
);

/** Nhãn chữ nhật cạnh thẳng (nhãn series, nhãn số đo…) */
export const Label: React.FC<{
  text: string; bg: string; ink: string; border?: string; fontSize?: number; start?: number;
}> = ({text, bg, ink, border, fontSize = 40, start = 3}) => {
  const p = usePop(start);
  return (
    <div
      style={{
        display: 'inline-block',
        background: bg,
        color: ink,
        border: `3px solid ${border ?? bg}`,
        fontFamily: FONT,
        fontWeight: 700,
        fontSize,
        letterSpacing: 2,
        padding: `${fontSize * 0.22}px ${fontSize * 0.6}px`,
        whiteSpace: 'nowrap',
        opacity: p,
        transform: `translateX(${(1 - p) * -40}px)`,
        boxShadow: '0 8px 18px rgba(0,0,0,0.35)',
      }}
    >
      {text}
    </div>
  );
};

export const SeriesLabel: React.FC<{series: Series; start?: number; fontSize?: number; onDark?: boolean}> = ({series, start, fontSize, onDark}) => {
  const t = SERIES[series];
  // nhãn nền đen (Phân tích) đặt trên nền tối → viền trắng cho nổi
  const border = onDark && t.labelBg === COLOR.black ? COLOR.white : t.labelBorder;
  return <Label text={t.tag} bg={t.labelBg} ink={t.labelInk} border={border} start={start} fontSize={fontSize} />;
};

// ─── MEDIA ───────────────────────────────────────────────────────────────────

const Placeholder: React.FC<{media: Media}> = ({media}) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(160deg, ${COLOR.panel}, ${COLOR.black})`,
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: FONT,
      color: 'rgba(255,255,255,0.6)',
      textAlign: 'center',
      padding: 60,
    }}
  >
    <svg width="160" height="140" viewBox="0 0 64 56" style={{opacity: 0.7, marginBottom: 24}}>
      <path d="M32 4 L60 28 H52 V52 H12 V28 H4 Z" fill="none" stroke={COLOR.gold} strokeWidth="3" />
      <rect x="26" y="34" width="12" height="18" fill="none" stroke={COLOR.gold} strokeWidth="3" />
    </svg>
    <div style={{fontSize: 34, letterSpacing: 2}}>{media.kind === 'video' ? 'CLIP' : 'ẢNH'} CHƯA CÓ</div>
    {media.hint ? <div style={{fontSize: 28, marginTop: 12, opacity: 0.85}}>{media.hint}</div> : null}
  </AbsoluteFill>
);

/** Hiện 1 media phủ kín khung cha (object-fit: cover) */
export const MediaView: React.FC<{media: Media; zoom?: boolean; style?: React.CSSProperties}> = ({media, zoom = true, style: extra}) => {
  const frame = useCurrentFrame();
  if (!media.src) return <Placeholder media={media} />;
  const scale = (media.zoom ?? 1) * (zoom ? interpolate(frame, [0, 10 * FPS], [1, 1.08], clamp) : 1);
  const style: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: media.focus ?? '50% 50%',
    transform: `scale(${scale})`,
    transformOrigin: media.focus ?? '50% 50%',
    ...extra,
  };
  if (media.kind === 'video') {
    return (
      <OffthreadVideo
        src={staticFile(media.src)}
        startFrom={Math.round((media.startFrom ?? 0) * FPS)}
        muted
        style={{...style, transform: undefined}}
      />
    );
  }
  return <Img src={staticFile(media.src)} style={style} />;
};

/** Dải footage cạnh thẳng, kẻ vàng mảnh trên + dưới */
export const BandMedia: React.FC<{media: Media; top: number; height: number}> = ({media, top, height}) => {
  const frame = useCurrentFrame();
  const rule = interpolate(frame, [0, 8], [0, 1], clamp);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top, width: 1080, height, overflow: 'hidden'}}>
        <MediaView media={media} />
      </div>
      <GoldRule top={top - 4} progress={rule} />
      <div style={{position: 'absolute', top: top + height, right: 0, width: 1080 * rule, height: 4, background: COLOR.gold}} />
    </>
  );
};

// ─── LOGO / NHÃN ─────────────────────────────────────────────────────────────

/** Logo Vinivers (ảnh PNG nền trong suốt, BRAND.logoImg) — width tính bằng px */
export const LogoImg: React.FC<{width: number; dark?: boolean}> = ({width, dark}) => (
  <Img
    src={staticFile(dark ? BRAND.logoImgDark : BRAND.logoImg)}
    style={{
      width,
      height: 'auto',
      display: 'block',
      filter: dark ? 'none' : `drop-shadow(0 ${width * 0.015}px ${width * 0.03}px rgba(0,0,0,0.6))`,
    }}
  />
);

/** Logo góc màn hình — dark: bản chữ đen cho nền sáng */
export const LogoBug: React.FC<{size?: number; dark?: boolean}> = ({size = 1, dark}) => <LogoImg width={150 * size} dark={dark} />;

/** Logo màn kết */
export const LogoLockup: React.FC = () => <LogoImg width={520} />;

/** Dòng nguồn góc trên trái */
export const SourceLabel: React.FC<{lines: string[]; color: string; shadow?: boolean}> = ({lines, color, shadow}) => (
  <div
    style={{
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 26,
      lineHeight: 1.35,
      maxWidth: 520,
      color,
      textTransform: 'uppercase',
      textShadow: shadow ? TEXT_SHADOW : undefined,
    }}
  >
    {lines.map((l) => (
      <div key={l}>{l}</div>
    ))}
  </div>
);

export const DateTag: React.FC<{date: string; bg?: string; ink?: string}> = ({date, bg = COLOR.gold, ink = COLOR.black}) => (
  <div
    style={{
      display: 'inline-block',
      background: bg,
      color: ink,
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 26,
      padding: '6px 18px',
      letterSpacing: 1,
    }}
  >
    NGÀY ĐĂNG: {date}
  </div>
);

// ─── CHỮ TRONG THÂN BÀI ──────────────────────────────────────────────────────

/** Phụ đề in hoa, căn giữa — hiện theo mốc giây trong segment */
export const Captions: React.FC<{captions: Caption[]; top: number; color: string; shadow?: boolean}> = ({captions, top, color, shadow}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cur = captions.find((c) => t >= c.from && t < c.to);
  if (!cur) return null;
  const local = frame - Math.round(cur.from * FPS);
  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE.left,
        right: SAFE.right,
        top,
        textAlign: 'center',
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: 54,
        lineHeight: 1.25,
        color,
        textTransform: 'uppercase',
        textShadow: shadow ? TEXT_SHADOW : undefined,
        ...fadeUp(local, 0, 5, 10),
      }}
    >
      {cur.text}
    </div>
  );
};

/** Thẻ số liệu: nhãn vàng chữ đen + ô trắng chữ đen, cạnh thẳng, trượt vào từ trái */
export const FactCards: React.FC<{facts: Fact[]; top: number; series: Series}> = ({facts, top, series}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = SERIES[series];
  return (
    <div style={{position: 'absolute', left: SAFE.left, right: SAFE.right, top, display: 'flex', flexDirection: 'column', gap: 20}}>
      {facts.map((f, i) => (
        <Sfx key={`sfx-${f.label}`} name="pop" at={(f.at ?? 0.4 + i * 0.5) * fps} volume={0.35} />
      ))}
      {facts.map((f, i) => {
        const start = Math.round((f.at ?? 0.4 + i * 0.5) * fps);
        const p = spring({frame: frame - start, fps, config: {damping: 15, stiffness: 170}});
        return (
          <div
            key={f.label}
            style={{
              alignSelf: 'flex-start',
              display: 'flex',
              alignItems: 'stretch',
              fontFamily: FONT,
              transform: `translateX(${(1 - p) * -60}px)`,
              opacity: p,
              boxShadow: '0 10px 22px rgba(0,0,0,0.45)',
            }}
          >
            <div
              style={{
                background: t.accent,
                color: COLOR.black,
                fontWeight: 900,
                fontSize: 28,
                padding: '16px 22px',
                display: 'flex',
                alignItems: 'center',
                letterSpacing: 1,
              }}
            >
              {f.label}
            </div>
            <div style={{background: t.valueBg, color: t.valueInk, fontWeight: 900, fontSize: f.value.length > 20 ? 36 : f.value.length > 16 ? 40 : 46, padding: '12px 26px', display: 'flex', alignItems: 'center', whiteSpace: 'nowrap'}}>
              {f.value}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Thẻ tên khách mời / chuyên gia */
export const NameCard: React.FC<{data: LowerThird; top: number; series: Series}> = ({data, top, series}) => {
  const p = usePop(6);
  const t = SERIES[series];
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        top,
        fontFamily: FONT,
        opacity: p,
        transform: `translateX(${(1 - p) * -80}px)`,
        boxShadow: '0 10px 22px rgba(0,0,0,0.45)',
      }}
    >
      <div style={{background: COLOR.white, color: COLOR.black, fontWeight: 900, fontSize: 42, padding: '12px 26px', borderLeft: `12px solid ${t.accent}`}}>
        {data.name}
      </div>
      <div style={{background: COLOR.black, color: COLOR.white, border: `2px solid ${t.accent}`, fontSize: 26, lineHeight: 1.4, padding: '10px 26px 12px 38px'}}>
        {data.lines.map((l) => (
          <div key={l}>▪ {l}</div>
        ))}
      </div>
    </div>
  );
};

/** Dòng ghi nguồn ảnh (tác giả / giấy phép / "ảnh minh hoạ") */
export const CreditTag: React.FC<{text?: string; style?: React.CSSProperties}> = ({text, style}) =>
  text ? (
    <div
      style={{
        position: 'absolute',
        fontFamily: FONT,
        fontSize: 20,
        color: 'rgba(255,255,255,0.92)',
        background: 'rgba(0,0,0,0.55)',
        padding: '4px 12px',
        borderRadius: 4,
        maxWidth: 980,
        ...style,
      }}
    >
      {text}
    </div>
  ) : null;

/** @handle — mặc định góc phải ngay trên vùng che phía dưới của TikTok, tránh cột icon */
export const Handle: React.FC<{color: string; shadow?: boolean; style?: React.CSSProperties}> = ({color, shadow, style}) => (
  <div
    style={{
      position: 'absolute',
      right: SAFE.right + 10,
      top: SAFE_Y - 46,
      ...style,
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 28,
      color,
      textShadow: shadow ? TEXT_SHADOW : undefined,
    }}
  >
    {BRAND.handle}
  </div>
);
