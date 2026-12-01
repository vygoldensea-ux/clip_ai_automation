/**
 * Các khối hình dùng chung cho kênh Vũ Trụ BĐS.
 * Bố cục tham khảo format tin tức dọc: title card nửa trên footage / nửa dưới panel tiêu đề,
 * thân bài footage giữa nền blur, nguồn góc trái, logo góc phải, ngày đăng, phụ đề in hoa.
 */
import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import {BRAND, COLOR, SERIES, FPS, FONT, WORDMARK_STYLE} from './brand';
import type {Caption, Fact, LowerThird, Media, Series} from './types';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const fadeUp = (frame: number, start: number, dur = 12, dist = 24) => {
  const p = interpolate(frame, [start, start + dur], [0, 1], clamp);
  return {opacity: p, transform: `translateY(${(1 - p) * dist}px)`};
};

const usePop = (start: number) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - start, fps, config: {damping: 14, stiffness: 160}});
};

const TEXT_SHADOW = '0 3px 0 rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.55)';

// ─── MEDIA ───────────────────────────────────────────────────────────────────

const Placeholder: React.FC<{media: Media}> = ({media}) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(160deg, ${COLOR.mid}, ${COLOR.deep})`,
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: FONT,
      color: 'rgba(255,255,255,0.55)',
      textAlign: 'center',
      padding: 60,
    }}
  >
    <svg width="160" height="140" viewBox="0 0 64 56" style={{opacity: 0.5, marginBottom: 24}}>
      <path d="M32 4 L60 28 H52 V52 H12 V28 H4 Z" fill="none" stroke={COLOR.gold} strokeWidth="3" />
      <rect x="26" y="34" width="12" height="18" fill="none" stroke={COLOR.gold} strokeWidth="3" />
    </svg>
    <div style={{fontSize: 34, letterSpacing: 2}}>{media.kind === 'video' ? 'CLIP' : 'ẢNH'} CHƯA CÓ</div>
    {media.hint ? <div style={{fontSize: 28, marginTop: 12, opacity: 0.8}}>{media.hint}</div> : null}
  </AbsoluteFill>
);

/** Hiện 1 media phủ kín khung cha (object-fit: cover) */
export const MediaView: React.FC<{media: Media; zoom?: boolean}> = ({media, zoom = true}) => {
  const frame = useCurrentFrame();
  if (!media.src) return <Placeholder media={media} />;
  const scale = zoom ? interpolate(frame, [0, 10 * FPS], [1, 1.08], clamp) : 1;
  const style: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: media.focus ?? '50% 50%',
    transform: `scale(${scale})`,
    transformOrigin: media.focus ?? '50% 50%',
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

/** Nền blur phóng to từ chính media — lấp phần trên/dưới khi footage không đủ 9:16 */
export const BlurBackdrop: React.FC<{media: Media}> = ({media}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: COLOR.deep}}>
    <AbsoluteFill style={{transform: 'scale(1.35)', filter: 'blur(42px) brightness(0.62) saturate(1.2)'}}>
      <MediaView media={media} zoom={false} />
    </AbsoluteFill>
  </AbsoluteFill>
);

// ─── LOGO / NHÃN ─────────────────────────────────────────────────────────────

export const BrandIcon: React.FC<{size: number}> = ({size}) => (
  <Img
    src={staticFile(BRAND.icon)}
    style={{width: size, height: size, display: 'block', boxShadow: '0 4px 14px rgba(0,0,0,0.35)'}}
  />
);

/** Logo góc màn hình: icon G + "VŨ TRỤ BĐS" vàng viền nâu */
export const LogoBug: React.FC<{size?: number}> = ({size = 1}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14 * size, fontFamily: FONT}}>
    <BrandIcon size={60 * size} />
    <div style={{...WORDMARK_STYLE, fontWeight: 700, fontSize: 38 * size, letterSpacing: 1, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.5))'}}>
      {BRAND.name}
    </div>
  </div>
);

/** Lockup đầy đủ như logo gốc: icon / GOLDEN SEA STUDIO / VŨ TRỤ BẤT ĐỘNG SẢN */
export const LogoLockup: React.FC<{width?: number}> = ({width = 960}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: FONT, width}}>
    <BrandIcon size={120} />
    <div style={{marginTop: 22, color: COLOR.gold, fontWeight: 700, fontSize: 40, letterSpacing: 3}}>{BRAND.studio}</div>
    <div style={{marginTop: 18, ...WORDMARK_STYLE, WebkitTextStroke: `4px ${COLOR.outline}`, fontWeight: 700, fontSize: 74, whiteSpace: 'nowrap'}}>
      {BRAND.full}
    </div>
  </div>
);

export const SourceLabel: React.FC<{lines: string[]}> = ({lines}) => (
  <div
    style={{
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 26,
      lineHeight: 1.35,
      maxWidth: 520, // chừa chỗ cho logo góc phải
      color: COLOR.white,
      textTransform: 'uppercase',
      textShadow: TEXT_SHADOW,
    }}
  >
    {lines.map((l) => (
      <div key={l}>{l}</div>
    ))}
  </div>
);

export const DateTag: React.FC<{date: string; light?: boolean}> = ({date, light}) => (
  <div
    style={{
      display: 'inline-block',
      transform: 'skewX(-12deg)',
      background: light ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.18)',
      color: light ? COLOR.red : COLOR.white,
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 26,
      padding: '6px 18px',
      letterSpacing: 1,
    }}
  >
    <span style={{display: 'inline-block', transform: 'skewX(12deg)'}}>NGÀY ĐĂNG: {date}</span>
  </div>
);

export const SeriesPill: React.FC<{series: Series; start?: number}> = ({series, start = 4}) => {
  const p = usePop(start);
  const s = SERIES[series];
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 14,
        padding: '12px 34px 12px 14px',
        borderRadius: 999,
        background: COLOR.deep,
        border: `4px solid ${s.accent}`,
        boxShadow: `0 0 0 6px rgba(255,255,255,0.12), 0 8px 24px rgba(0,0,0,0.35)`,
        fontFamily: FONT,
        transform: `translateX(${(1 - p) * -160}px)`,
        opacity: p,
      }}
    >
      <BrandIcon size={52} />
      <div style={{color: s.accent, fontWeight: 700, fontSize: 40, letterSpacing: 1}}>{s.tag}</div>
    </div>
  );
};

/** Hoạ tiết skyline mờ dưới panel tiêu đề (thay cho bản đồ thế giới của format mẫu) */
export const Skyline: React.FC<{opacity?: number}> = ({opacity = 0.14}) => {
  const buildings = Array.from({length: 18}, (_, i) => {
    const w = 40 + random(`w${i}`) * 50;
    const h = 120 + random(`h${i}`) * 360;
    return {w, h};
  });
  let x = -10;
  return (
    <svg width="1080" height="520" viewBox="0 0 1080 520" style={{position: 'absolute', bottom: 0, left: 0, opacity}}>
      {buildings.map((b, i) => {
        const bx = x;
        x += b.w + 6;
        const rows = Math.floor(b.h / 34);
        return (
          <g key={i}>
            <rect x={bx} y={520 - b.h} width={b.w} height={b.h} fill={COLOR.white} />
            {Array.from({length: rows}, (_, r) => (
              <rect
                key={r}
                x={bx + 8}
                y={520 - b.h + 14 + r * 34}
                width={b.w - 16}
                height={10}
                fill={COLOR.red}
                opacity={random(`win${i}-${r}`) > 0.35 ? 0.8 : 0.2}
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
};

// ─── CHỮ TRONG THÂN BÀI ──────────────────────────────────────────────────────

/** Phụ đề in hoa, căn giữa — hiện theo mốc giây trong segment */
export const Captions: React.FC<{captions: Caption[]; top: number}> = ({captions, top}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cur = captions.find((c) => t >= c.from && t < c.to);
  if (!cur) return null;
  const local = frame - Math.round(cur.from * FPS);
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        right: 70,
        top,
        textAlign: 'center',
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: 54,
        lineHeight: 1.25,
        color: COLOR.white,
        textTransform: 'uppercase',
        textShadow: TEXT_SHADOW,
        ...fadeUp(local, 0, 5, 10),
      }}
    >
      {cur.text}
    </div>
  );
};

/** Thẻ số liệu vàng — giá, diện tích, vị trí... */
export const FactCards: React.FC<{facts: Fact[]; top: number; series: Series}> = ({facts, top, series}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const accent = SERIES[series].accent;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top, display: 'flex', flexDirection: 'column', gap: 18}}>
      {facts.map((f, i) => {
        const start = Math.round((f.at ?? 0.4 + i * 0.5) * fps);
        const p = spring({frame: frame - start, fps, config: {damping: 13, stiffness: 170}});
        return (
          <div
            key={f.label}
            style={{
              alignSelf: 'flex-start',
              display: 'flex',
              alignItems: 'stretch',
              fontFamily: FONT,
              borderRadius: 18,
              overflow: 'hidden',
              boxShadow: '0 10px 28px rgba(0,0,0,0.4)',
              transform: `scale(${0.6 + 0.4 * p})`,
              transformOrigin: 'left center',
              opacity: p,
            }}
          >
            <div
              style={{
                background: accent,
                color: COLOR.deep,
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
            <div
              style={{
                background: 'rgba(6,26,51,0.92)',
                color: COLOR.white,
                fontWeight: 900,
                fontSize: 46,
                padding: '12px 26px',
              }}
            >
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
  const accent = SERIES[series].accent;
  return (
    <div
      style={{
        position: 'absolute',
        left: 50,
        top,
        fontFamily: FONT,
        opacity: p,
        transform: `translateX(${(1 - p) * -80}px)`,
        boxShadow: '0 10px 28px rgba(0,0,0,0.35)',
      }}
    >
      <div
        style={{
          background: COLOR.white,
          color: COLOR.red,
          fontWeight: 900,
          fontSize: 42,
          padding: '12px 26px',
          borderLeft: `12px solid ${accent}`,
        }}
      >
        {data.name}
      </div>
      <div
        style={{
          background: COLOR.red,
          color: COLOR.white,
          fontSize: 26,
          lineHeight: 1.4,
          padding: '10px 26px 12px 38px',
        }}
      >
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
        color: 'rgba(255,255,255,0.9)',
        background: 'rgba(0,0,0,0.45)',
        padding: '4px 12px',
        borderRadius: 6,
        maxWidth: 1000,
        ...style,
      }}
    >
      {text}
    </div>
  ) : null;

export const Handle: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      right: 50,
      bottom: 150,
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 28,
      color: 'rgba(255,255,255,0.85)',
      textShadow: TEXT_SHADOW,
    }}
  >
    {BRAND.handle}
  </div>
);
