/**
 * Các khối hình dùng chung cho kênh Vũ Trụ BĐS — phong cách GIẤY XÉ (đỏ / kem / vàng).
 * Bố cục: title card nửa trên footage / nửa dưới giấy; thân bài footage mép xé trên nền giấy;
 * khung giấy xé quanh toàn video; nhãn series dạng nhãn dán xé.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

import {BRAND, COLOR, FPS, FONT, LOGO, SERIES, SFX, WORDMARK_STYLE} from './brand';
import type {Theme} from './brand';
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

export const TEXT_SHADOW = '0 3px 0 rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.55)';

// ─── ÂM THANH ────────────────────────────────────────────────────────────────

/** Phát 1 hiệu ứng âm thanh tại `at` (frame, tính trong Sequence cha) */
export const Sfx: React.FC<{name: keyof typeof SFX; at: number; volume?: number}> = ({name, at, volume = 0.6}) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={2 * FPS} layout="none">
    <Audio src={staticFile(SFX[name])} volume={volume} />
  </Sequence>
);

// ─── GIẤY XÉ ─────────────────────────────────────────────────────────────────

type Pt = [number, number];
type Sides = {top?: boolean; right?: boolean; bottom?: boolean; left?: boolean};

/**
 * Đa giác hình chữ nhật có mép xé (răng cưa ngẫu nhiên nhưng cố định theo seed).
 * sides = cạnh nào bị xé (mặc định cả 4).
 */
export const tornRect = (
  x: number, y: number, w: number, h: number,
  {amp = 10, step = 18, seed = 'paper', sides = {top: true, right: true, bottom: true, left: true}}: {amp?: number; step?: number; seed?: string; sides?: Sides} = {},
): Pt[] => {
  const j = (k: string, on?: boolean) => (on ? (random(`${seed}-${k}`) - 0.5) * 2 * amp : 0);
  const pts: Pt[] = [];
  for (let i = 0, px = 0; px < w; i++, px += step) pts.push([x + px, y + j(`t${i}`, sides.top)]);
  for (let i = 0, py = 0; py < h; i++, py += step) pts.push([x + w + j(`r${i}`, sides.right), y + py]);
  for (let i = 0, px = w; px > 0; i++, px -= step) pts.push([x + px, y + h + j(`b${i}`, sides.bottom)]);
  for (let i = 0, py = h; py > 0; i++, py -= step) pts.push([x + j(`l${i}`, sides.left), y + py]);
  return pts;
};

export const clipOf = (pts: Pt[]) => `polygon(${pts.map(([a, b]) => `${a.toFixed(1)}px ${b.toFixed(1)}px`).join(',')})`;
const svgPts = (pts: Pt[]) => pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');

/** Khung giấy xé phủ quanh toàn video (lớp trên cùng) */
export const TornFrame: React.FC<{theme: Theme; inset?: number}> = ({theme, inset = 26}) => {
  const inner = tornRect(inset, inset, 1080 - 2 * inset, 1920 - 2 * inset, {amp: 9, step: 16, seed: 'frame'});
  const d = `M0 0 H1080 V1920 H0 Z M${svgPts(inner).replace(/ /g, ' L')} Z`;
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <polygon points={svgPts(inner)} fill="none" stroke={theme.rim} strokeWidth={9} strokeLinejoin="round" />
      <path d={d} fill={theme.frame} fillRule="evenodd" />
    </svg>
  );
};

/** Nền giấy: màu theme + vân giấy rất nhẹ */
export const PaperBg: React.FC<{theme: Theme}> = ({theme}) => (
  <AbsoluteFill style={{background: theme.paper}}>
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: 0.07, mixBlendMode: 'multiply'}}>
      <filter id="paper-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={7} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="1080" height="1920" filter="url(#paper-noise)" />
    </svg>
  </AbsoluteFill>
);

/** Nhãn dán giấy xé, xoay nghiêng (giống "TIN NỘI KHU" / "MEME") */
export const TornSticker: React.FC<{
  text: string; bg: string; ink: string; rim?: string; fontSize?: number; rotate?: number; start?: number; seed?: string;
}> = ({text, bg, ink, rim = '#FFFFFF', fontSize = 44, rotate = -2.5, start = 3, seed = 'sticker'}) => {
  const p = usePop(start);
  const padX = fontSize * 0.75;
  const w = Math.round(text.length * fontSize * 0.74 + padX * 2);
  const h = Math.round(fontSize * 1.9);
  const outer = tornRect(0, 0, w, h, {amp: 5, step: 12, seed: `${seed}-o`});
  const inner = tornRect(6, 6, w - 12, h - 12, {amp: 4, step: 12, seed: `${seed}-i`});
  return (
    <div
      style={{
        position: 'relative',
        width: w,
        height: h,
        transform: `rotate(${rotate}deg) scale(${0.7 + 0.3 * p})`,
        transformOrigin: 'left center',
        opacity: p,
        filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.28))',
      }}
    >
      <div style={{position: 'absolute', inset: 0, background: rim, clipPath: clipOf(outer)}} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: bg,
          clipPath: clipOf(inner),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONT,
          fontWeight: 700,
          fontSize,
          color: ink,
          letterSpacing: 1,
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const SeriesSticker: React.FC<{series: Series; start?: number}> = ({series, start}) => {
  const t = SERIES[series];
  return <TornSticker text={t.tag} bg={t.stickerBg} ink={t.stickerInk} start={start} seed={`s-${series}`} />;
};

// ─── MEDIA ───────────────────────────────────────────────────────────────────

const Placeholder: React.FC<{media: Media}> = ({media}) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(160deg, ${COLOR.mid}, ${COLOR.deep})`,
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: FONT,
      color: 'rgba(255,255,255,0.6)',
      textAlign: 'center',
      padding: 60,
    }}
  >
    <svg width="160" height="140" viewBox="0 0 64 56" style={{opacity: 0.6, marginBottom: 24}}>
      <path d="M32 4 L60 28 H52 V52 H12 V28 H4 Z" fill="none" stroke={COLOR.yellow} strokeWidth="3" />
      <rect x="26" y="34" width="12" height="18" fill="none" stroke={COLOR.yellow} strokeWidth="3" />
    </svg>
    <div style={{fontSize: 34, letterSpacing: 2}}>{media.kind === 'video' ? 'CLIP' : 'ẢNH'} CHƯA CÓ</div>
    {media.hint ? <div style={{fontSize: 28, marginTop: 12, opacity: 0.85}}>{media.hint}</div> : null}
  </AbsoluteFill>
);

/** Hiện 1 media phủ kín khung cha (object-fit: cover) */
export const MediaView: React.FC<{media: Media; zoom?: boolean}> = ({media, zoom = true}) => {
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

/** Khung footage có mép xé trên + dưới, viền sợi giấy */
export const TornMedia: React.FC<{media: Media; top: number; height: number; rim: string; seed?: string}> = ({media, top, height, rim, seed = 'band'}) => {
  const sides = {top: true, bottom: true};
  const outer = tornRect(0, 0, 1080, height, {amp: 9, step: 16, seed: `${seed}-o`, sides});
  const inner = tornRect(0, 7, 1080, height - 14, {amp: 8, step: 16, seed: `${seed}-i`, sides});
  return (
    <div style={{position: 'absolute', left: 0, top, width: 1080, height, filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.25))'}}>
      <div style={{position: 'absolute', inset: 0, background: rim, clipPath: clipOf(outer)}} />
      <div style={{position: 'absolute', inset: 0, clipPath: clipOf(inner), overflow: 'hidden'}}>
        <MediaView media={media} />
      </div>
    </div>
  );
};

// ─── LOGO / NHÃN ─────────────────────────────────────────────────────────────

/** 2 dòng chữ logo "VŨ TRỤ / BẤT ĐỘNG SẢN" — gõ bằng font Goldman để dấu tiếng Việt nằm đúng chỗ */
const LogoWords: React.FC<{fontSize: number}> = ({fontSize}) => (
  <div
    style={{
      fontFamily: FONT,
      fontWeight: 700,
      fontSize,
      lineHeight: 1.5,
      textAlign: 'center',
      whiteSpace: 'nowrap',
      color: LOGO.ink,
      WebkitTextStroke: `${Math.max(1.5, fontSize * 0.045)}px ${LOGO.stroke}`,
      paintOrder: 'stroke fill',
    }}
  >
    <div>{BRAND.logo[0]}</div>
    <div>{BRAND.logo[1]}</div>
  </div>
);

/** Logo khối đỏ ôm sát chữ — dùng trong video (góc màn hình, màn kết) */
export const LogoMark: React.FC<{fontSize?: number}> = ({fontSize = 30}) => (
  <div
    style={{
      background: LOGO.bg,
      padding: `${fontSize * 0.35}px ${fontSize * 0.7}px`,
      borderRadius: fontSize * 0.18,
      boxShadow: `0 ${fontSize * 0.15}px ${fontSize * 0.5}px rgba(0,0,0,0.35)`,
      display: 'inline-block',
    }}
  >
    <LogoWords fontSize={fontSize} />
  </div>
);

/** Logo vuông đầy đủ (avatar kênh, file public/bds/brand/logo.png) — tỷ lệ theo logo gốc */
export const LogoSquare: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, background: LOGO.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <LogoWords fontSize={size * 0.062} />
  </div>
);

/** Logo góc màn hình */
export const LogoBug: React.FC<{size?: number}> = ({size = 1}) => <LogoMark fontSize={30 * size} />;

/** Logo màn kết */
export const LogoLockup: React.FC = () => <LogoMark fontSize={78} />;

/** Dòng nguồn góc trên trái. onPaper = chữ màu mực trên giấy; ngược lại chữ trắng có bóng (trên footage) */
export const SourceLabel: React.FC<{lines: string[]; color: string; shadow?: boolean}> = ({lines, color, shadow}) => (
  <div
    style={{
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 26,
      lineHeight: 1.35,
      maxWidth: 500,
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

export const DateTag: React.FC<{date: string; bg: string; ink: string}> = ({date, bg, ink}) => (
  <div
    style={{
      display: 'inline-block',
      transform: 'skewX(-12deg)',
      background: bg,
      color: ink,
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
        left: 70,
        right: 70,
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

/** Thẻ số liệu: nhãn dán (accent) + ô giá trị màu mực, chữ màu giấy */
export const FactCards: React.FC<{facts: Fact[]; top: number; series: Series}> = ({facts, top, series}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = SERIES[series];
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top, display: 'flex', flexDirection: 'column', gap: 20}}>
      {facts.map((f, i) => (
        <Sfx key={`sfx-${f.label}`} name="pop" at={(f.at ?? 0.4 + i * 0.5) * fps} volume={0.35} />
      ))}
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
              transform: `rotate(${i % 2 ? 0.8 : -0.8}deg) scale(${0.6 + 0.4 * p})`,
              transformOrigin: 'left center',
              opacity: p,
              filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.25))',
            }}
          >
            <div
              style={{
                background: t.accent,
                color: COLOR.deep,
                fontWeight: 900,
                fontSize: 28,
                padding: '16px 22px',
                display: 'flex',
                alignItems: 'center',
                letterSpacing: 1,
                border: `3px solid ${t.ink === COLOR.cream ? COLOR.cream : t.ink}`,
                borderRight: 'none',
              }}
            >
              {f.label}
            </div>
            <div
              style={{
                background: t.ink === COLOR.cream ? COLOR.cream : t.ink,
                color: t.ink === COLOR.cream ? COLOR.deep : t.paper,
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
        filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.3))',
      }}
    >
      <div style={{background: COLOR.cream, color: COLOR.red, fontWeight: 900, fontSize: 42, padding: '12px 26px', borderLeft: `12px solid ${t.stickerBg}`}}>
        {data.name}
      </div>
      <div style={{background: COLOR.red, color: COLOR.white, fontSize: 26, lineHeight: 1.4, padding: '10px 26px 12px 38px'}}>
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
        background: 'rgba(0,0,0,0.45)',
        padding: '4px 12px',
        borderRadius: 6,
        maxWidth: 980,
        ...style,
      }}
    >
      {text}
    </div>
  ) : null;

export const Handle: React.FC<{color: string; shadow?: boolean}> = ({color, shadow}) => (
  <div
    style={{
      position: 'absolute',
      right: 70,
      bottom: 160,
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
