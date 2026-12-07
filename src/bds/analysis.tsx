/**
 * Bố cục mạch PHÂN TÍCH NHÀ Ở (12/2026) — học theo video mẫu "kinetic typography":
 *  - nền sáng trắng xám, mảng lưới mờ sau khối chữ
 *  - chữ hiện từng ký tự (ký tự đang gõ mờ nhoè), dòng TO đậm + dòng nhỏ, từ khoá có dải highlight vàng quét ra
 *  - ảnh minh hoạ dạng sticker: đen trắng tương phản + chấm halftone, viền trắng thẳng, lệch màu RGB nhẹ,
 *    bay vào có nhoè chuyển động rồi lơ lửng; nét vẽ tay vàng (mũi tên / vòng tròn / gạch chân) tự vẽ
 * Dữ liệu: seg.kinetic, seg.doodle, seg.media, seg.facts (xem types.ts). Không sửa file này khi ra tập mới.
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

import {COLOR, FONT, SAFE, SERIES} from './brand';
import {CreditTag, FactCards, Handle, LogoBug, MediaView, SeriesLabel, Sfx, SourceLabel, clamp} from './parts';
import type {Episode, Media, Segment} from './types';

const INK = COLOR.black;
const HL = COLOR.highlight;

// ─── NỀN ─────────────────────────────────────────────────────────────────────

export const LightBg: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(110% 75% at 50% 45%, #FFFFFF 0%, ${COLOR.paperLight} 60%, #DCDCDA 100%)`}} />
);

/** Mảng lưới mờ (đặt sau khối chữ) */
export const GridPatch: React.FC<{left: number; top: number; width: number; height: number; opacity?: number}> = ({left, top, width, height, opacity = 1}) => (
  <svg width={width} height={height} style={{position: 'absolute', left, top, opacity}}>
    <defs>
      <pattern id={`g-${left}-${top}`} width="34" height="34" patternUnits="userSpaceOnUse">
        <path d="M34 0H0V34" fill="none" stroke="#9A9A9A" strokeWidth="1.2" strokeOpacity="0.45" />
      </pattern>
      <radialGradient id={`gm-${left}-${top}`} cx="50%" cy="50%" r="60%">
        <stop offset="55%" stopColor="#fff" stopOpacity="1" />
        <stop offset="100%" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <mask id={`mk-${left}-${top}`}>
        <rect width={width} height={height} fill={`url(#gm-${left}-${top})`} />
      </mask>
    </defs>
    <rect width={width} height={height} fill={`url(#g-${left}-${top})`} mask={`url(#mk-${left}-${top})`} />
  </svg>
);

// ─── CHỮ ĐỘNG ────────────────────────────────────────────────────────────────

type Piece = {text: string; hl: boolean};
type KLine = {big: boolean; pieces: Piece[]; len: number};

export const parseKinetic = (src: string): KLine[] =>
  src.split('\n').filter(Boolean).map((raw) => {
    const big = raw.startsWith('# ');
    const body = big ? raw.slice(2) : raw;
    const pieces: Piece[] = body.split(/(==[^=]+==)/).filter(Boolean).map((p) => (p.startsWith('==') ? {text: p.slice(2, -2), hl: true} : {text: p, hl: false}));
    return {big, pieces, len: pieces.reduce((a, p) => a + p.text.length, 0)};
  });

const CPS = 1.2; // ký tự / frame khi gõ (12/2026: chậm lại từ 1.7 theo kênh — nhịp thong thả hơn)

/** Khối chữ kinetic — trả về cả frame kết thúc để canh các phần khác */
export const KineticText: React.FC<{src: string; left: number; top: number; width: number; start?: number; bigSize?: number}> = ({
  src,
  left,
  top,
  width,
  start = 2,
  bigSize,
}) => {
  const frame = useCurrentFrame();
  const lines = parseKinetic(src);
  const longestBig = Math.max(1, ...lines.filter((l) => l.big).map((l) => l.len));
  const big = bigSize ?? Math.round(Math.max(56, Math.min(96, width / (longestBig * 0.68))));
  const small = Math.round(big * 0.5);
  let t0 = start;
  return (
    <div style={{position: 'absolute', left, top, width, fontFamily: FONT, color: INK}}>
      {lines.map((ln, li) => {
        const lineStart = t0;
        t0 += Math.ceil(ln.len / CPS) + 3;
        let idx = 0;
        const size = ln.big ? big : small;
        return (
          <div key={li} style={{fontSize: size, fontWeight: ln.big ? 900 : 700, lineHeight: ln.big ? 1.12 : 1.3, whiteSpace: 'nowrap', textShadow: '-2px 0 0 rgba(0,190,255,0.35), 2px 0 0 rgba(255,60,60,0.25)'}}>
            {ln.pieces.map((p, pi) => {
              const pStart = lineStart + idx / CPS;
              const pEnd = pStart + p.text.length / CPS;
              const chars = p.text.split('').map((ch, ci) => {
                const at = lineStart + (idx + ci) / CPS;
                const k = interpolate(frame, [at, at + 5], [0, 1], clamp);
                return (
                  <span key={ci} style={{opacity: k, filter: k < 1 ? `blur(${(1 - k) * 6}px)` : undefined, display: 'inline-block', whiteSpace: 'pre'}}>
                    {ch}
                  </span>
                );
              });
              idx += p.text.length;
              if (!p.hl) return <span key={pi}>{chars}</span>;
              const sweep = interpolate(frame, [pEnd - 2, pEnd + 6], [0, 100], {...clamp, easing: Easing.out(Easing.cubic)});
              return (
                <span
                  key={pi}
                  style={{
                    backgroundImage: `linear-gradient(${HL}, ${HL})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: `${sweep}% 100%`,
                    padding: '0 8px',
                    margin: '0 -2px',
                  }}
                >
                  {chars}
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

/** Frame kết thúc gõ chữ (để canh ảnh / nét vẽ xuất hiện sau) */
export const kineticEnd = (src: string, start = 2) => parseKinetic(src).reduce((t, l) => t + Math.ceil(l.len / CPS) + 3, start);

// ─── ẢNH STICKER + NÉT VẼ TAY ────────────────────────────────────────────────

const Halftone: React.FC<{id: string}> = ({id}) => (
  <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: 0.32}}>
    <defs>
      <pattern id={id} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <circle cx="3.5" cy="3.5" r="1.6" fill="#000" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

type DoodleKind = 'arrow' | 'circle' | 'underline';

const Doodle: React.FC<{kind: DoodleKind; w: number; h: number; draw: number}> = ({kind, w, h, draw}) => {
  const common = {fill: 'none', stroke: HL, strokeWidth: 9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - draw};
  let d: string[] = [];
  if (kind === 'arrow') {
    const x = w * 0.82;
    const y = h * 0.1;
    d = [`M${x + 90} ${y - 70} Q ${x + 40} ${y - 10} ${x - 20} ${y + 60}`, `M${x - 20} ${y + 60} l 8 -46`, `M${x - 20} ${y + 60} l 44 -12`];
  } else if (kind === 'circle') {
    const cx = w * 0.2;
    const cy = h * 0.2;
    d = [`M${cx + 70} ${cy - 30} C ${cx + 40} ${cy - 70}, ${cx - 80} ${cy - 50}, ${cx - 70} ${cy + 10} C ${cx - 60} ${cy + 60}, ${cx + 70} ${cy + 55}, ${cx + 80} ${cy} C ${cx + 85} ${cy - 30}, ${cx + 40} ${cy - 50}, ${cx + 5} ${cy - 45}`];
  } else {
    const y = h + 34;
    d = [`M${w * 0.12} ${y} C ${w * 0.35} ${y - 14}, ${w * 0.65} ${y + 8}, ${w * 0.9} ${y - 6}`, `M${w * 0.22} ${y + 26} C ${w * 0.45} ${y + 16}, ${w * 0.62} ${y + 30}, ${w * 0.8} ${y + 20}`];
  }
  return (
    <svg width={w} height={h} style={{position: 'absolute', inset: 0, overflow: 'visible', filter: 'drop-shadow(0 2px 0 rgba(0,0,0,0.25))'}}>
      {d.map((p, i) => (
        <path key={i} d={p} {...common} />
      ))}
    </svg>
  );
};

/** Ảnh minh hoạ dạng sticker: bay vào có nhoè → lơ lửng; nét vẽ tay tự vẽ sau đó */
export const StickerMedia: React.FC<{media: Media; left: number; top: number; width: number; height: number; start: number; doodle?: DoodleKind | 'none'; tilt?: number; id: string; color?: boolean}> = ({
  media,
  left,
  top,
  width,
  height,
  start,
  doodle = 'arrow',
  tilt = -1.5,
  id,
  color: keepColor,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // bay vào êm, không nảy (12/2026: nhịp chậm hơn)
  const p = spring({frame: frame - start, fps, config: {damping: 22, stiffness: 60}});
  const blur = interpolate(frame, [start, start + 12], [10, 0], clamp);
  const float = Math.sin((frame - start) / 30) * 5;
  const draw = interpolate(frame, [start + 18, start + 40], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
  // clip video (cảnh quay / phim phối cảnh) giữ MÀU; ảnh tĩnh → đen trắng halftone, trừ khi tập đặt mediaColor
  const color = keepColor || media.kind === 'video';
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width,
        height,
        transform: `translate(${(1 - p) * 260}px, ${float}px) rotate(${tilt + (1 - p) * 5}deg) scale(${0.9 + 0.1 * p})`,
        opacity: interpolate(frame, [start, start + 8], [0, 1], clamp),
        filter: `blur(${blur}px) drop-shadow(-4px 0 0 rgba(0,200,255,0.45)) drop-shadow(4px 0 0 rgba(255,225,0,0.6)) drop-shadow(0 18px 26px rgba(0,0,0,0.28))`,
      }}
    >
      <div style={{position: 'absolute', inset: 0, background: '#FFFFFF', padding: 14}}>
        <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#ddd'}}>
          <MediaView media={media} zoom={false} style={color ? undefined : {filter: 'grayscale(1) contrast(1.35) brightness(1.05)'}} />
          {media.src && !color ? <Halftone id={`ht-${id}`} /> : null}
        </div>
      </div>
      {doodle !== 'none' && media.src ? <Doodle kind={doodle} w={width} h={height} draw={draw} /> : null}
    </div>
  );
};

/** Logo trên nền sáng: bản chữ VINIVERS đen, không ô nền */
const LogoBadge: React.FC = () => <LogoBug size={0.8} dark />;

// Bố cục theo safe zone TikTok: chữ x 60–940, y 250–1470; sticker không lấn cột icon (x > 940)
const TEXT_W = 860;
const STICKER_W = 790;
const STICKER_W_LARGE = 840;

// ─── TITLE + SEGMENT ─────────────────────────────────────────────────────────

const DOODLES: DoodleKind[] = ['arrow', 'circle', 'underline'];

export const AnalysisTitle: React.FC<{ep: Episode}> = ({ep}) => {
  const media = ep.title.media ?? ep.segments[0]?.media;
  const lines = ep.title.headline;
  const src = [`Vũ Trụ BĐS · ${ep.date}`, ...lines.map((l, i) => (i === lines.length - 1 ? `# ==${l}==` : `# ${l}`))].join('\n');
  const end = kineticEnd(src, 4);
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <LightBg />
      <GridPatch left={40} top={330} width={1000} height={480} />
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 14}}>
        <SeriesLabel series={ep.series} start={2} fontSize={32} />
      </div>
      <Sfx name="pop" at={2} volume={0.4} />
      <div style={{position: 'absolute', right: SAFE.left, top: SAFE.top}}>
        <LogoBadge />
      </div>
      <KineticText src={src} left={SAFE.left + 10} top={390} width={TEXT_W} start={4} />
      {media ? <StickerMedia media={media} left={ep.mediaSize === 'large' ? 90 : 100} top={800} width={ep.mediaSize === 'large' ? STICKER_W_LARGE : STICKER_W} height={ep.mediaSize === 'large' ? 600 : 580} start={Math.min(end, 30)} doodle="arrow" id="title" color={ep.mediaColor} /> : null}
      <Sfx name="whoosh" at={Math.min(end, 30)} volume={0.4} />
      {media?.credit ? <CreditTag text={media.credit} style={{left: 100, top: 1402, background: 'rgba(0,0,0,0.6)', opacity: interpolate(frame, [Math.min(end, 30) + 6, Math.min(end, 30) + 12], [0, 1], clamp)}} /> : null}
    </AbsoluteFill>
  );
};

export const AnalysisSegment: React.FC<{seg: Segment; ep: Episode; index: number}> = ({seg, ep, index}) => {
  const hasMedia = Boolean(seg.media.src);
  const kin = seg.kinetic;
  const end = kin ? kineticEnd(kin, 2) : 2;
  const textTop = hasMedia ? 380 : 640;
  const facts = seg.facts?.length ? seg.facts : undefined;
  const large = ep.mediaSize === 'large';
  const mediaTop = kin ? (large ? 680 : 790) : 420;
  // sticker + credit (+ thẻ số) phải kết thúc trước y=1470
  const mediaH = large ? (facts ? 580 : kin ? 680 : 900) : facts ? 360 : kin ? 560 : 900;
  const doodle = seg.doodle ?? DOODLES[index % DOODLES.length];
  const t = SERIES[ep.series];
  const frame = useCurrentFrame();
  const mStart = kin ? Math.min(end - 4, 24) : 4;
  return (
    <AbsoluteFill>
      <LightBg />
      {kin ? <GridPatch left={40} top={textTop - 70} width={1000} height={460} /> : null}
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 14}}>
        <SourceLabel lines={ep.source} color={COLOR.black} />
      </div>
      <div style={{position: 'absolute', right: SAFE.left, top: SAFE.top}}>
        <LogoBadge />
      </div>
      {kin ? <KineticText src={kin} left={SAFE.left + 10} top={textTop} width={TEXT_W} start={2} /> : null}
      {hasMedia ? (
        <>
          <StickerMedia
            media={seg.media}
            left={large ? (index % 2 ? 80 : 100) : index % 2 ? 90 : 120}
            top={mediaTop}
            width={large ? STICKER_W_LARGE : STICKER_W}
            height={mediaH}
            start={mStart}
            doodle={doodle}
            tilt={index % 2 ? 1.5 : -1.5}
            id={`s${index}`}
            color={ep.mediaColor}
          />
          <Sfx name="whoosh" at={mStart} volume={0.35} />
          <CreditTag text={seg.media.credit} style={{left: 120, top: mediaTop + mediaH + 18, background: 'rgba(0,0,0,0.6)', opacity: interpolate(frame, [mStart + 6, mStart + 12], [0, 1], clamp)}} />
        </>
      ) : null}
      {facts ? <FactCards facts={facts} top={hasMedia ? mediaTop + mediaH + 64 : 1150} series={ep.series} /> : null}
      <Handle color={t.ink} style={facts && hasMedia ? {top: mediaTop + mediaH + 18} : undefined} />
    </AbsoluteFill>
  );
};

