/**
 * Mở đầu clip kênh Vũ Trụ BĐS (12/2026):
 *  - CoverCard: ảnh bìa 0,2s ở frame đầu (= thumbnail khi đăng) — số to vàng + tên to + nhãn địa điểm.
 *  - Hook3DCard: mở đầu "mô hình 3D" cho mạch Nhà của sao — đường bao vàng tự vẽ → bản vẽ nét vàng → ảnh thật
 *    hiện từ dưới lên, camera nghiêng 3D về thẳng; sau đó tiêu đề hiện ở nửa dưới.
 * Dữ liệu: `ep.cover`, `ep.hook3d` (xem types.ts). Không sửa file này khi ra tập mới.
 */
import React from 'react';
import {AbsoluteFill, Img, interpolate, Easing, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

import {COLOR, FONT, SAFE, SAFE_W, SAFE_Y, SERIES} from './brand';
import {CreditTag, DateTag, LogoBug, MediaView, SeriesLabel, Sfx, SourceLabel, TEXT_SHADOW, clamp, fadeUp} from './parts';
import {VectorMap, project, toScreen} from './map';
import type {Cover, Episode, Hook3D, HookMap, MapStage, ScreenPt, ZoomStage} from './types';

/** Cỡ chữ để 1 dòng vừa `width` px (Goldman in hoa ≈ 0.68em/ký tự) */
export const fitSize = (text: string, width: number, max: number, min = 30, em = 0.68) =>
  Math.round(Math.max(min, Math.min(max, width / (Math.max(1, text.length) * em))));

/** Cỡ chữ tiêu đề nhiều dòng — theo dòng dài nhất, vừa bề rộng safe zone (880px) */
export const headlineSize = (lines: string[]) => fitSize(lines.reduce((a, b) => (b.length > a.length ? b : a), ''), SAFE_W, 66, 40, 0.8);

// ─── ẢNH BÌA (THUMBNAIL) ─────────────────────────────────────────────────────

const Pin: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{display: 'block'}}>
    <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill={COLOR.black} />
  </svg>
);

export const CoverCard: React.FC<{cover: Cover}> = ({cover}) => {
  // bố cục trong safe zone TikTok: số to từ y≈260, tên kết thúc trên y=1470, mọi chữ rộng ≤ 800 (x 140–940)
  const bigSize = fitSize(cover.big, 780, 440, 150, 0.8);
  const nameSize = fitSize(cover.name, 800, 116, 56, 0.86);
  const cutH = cover.cutoutH ?? 900;
  return (
    <AbsoluteFill style={{background: COLOR.black}}>
      <MediaView media={cover.media} zoom={false} />
      {/* tối nhẹ phía trên cho số, tối dần phía dưới cho tên */}
      <AbsoluteFill
        style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.78) 86%, rgba(0,0,0,0.9) 100%)'}}
      />
      {/* Ngôi sao đã xoá nền: đứng giữa, quầng vàng phía sau, chân mờ vào tên */}
      {cover.cutout ? (
        <>
          <AbsoluteFill style={{background: 'rgba(0,0,0,0.35)'}} />
          <div
            style={{
              position: 'absolute',
              left: 90,
              right: 90,
              bottom: 640,
              height: cutH * 0.75,
              background: `radial-gradient(ellipse at 50% 55%, ${COLOR.gold}55 0%, ${COLOR.gold}18 40%, transparent 70%)`,
            }}
          />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 590, display: 'flex', justifyContent: 'center'}}>
            <Img
              src={staticFile(cover.cutout)}
              style={{
                height: cutH,
                width: 'auto',
                maxWidth: 1080,
                objectFit: 'contain',
                objectPosition: '50% 100%',
                WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)',
              }}
            />
          </div>
        </>
      ) : null}
      {/* SỐ TO + chữ đè */}
      <div style={{position: 'absolute', left: 0, right: 0, top: SAFE.top - 10, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'relative'}}>
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: bigSize,
              lineHeight: 1,
              color: COLOR.gold,
              letterSpacing: -bigSize * 0.03,
              textShadow: '0 10px 40px rgba(0,0,0,0.45)',
            }}
          >
            {cover.big}
          </div>
          {cover.over?.length ? (
            <div style={{position: 'absolute', right: 0, top: bigSize * 1.0, textAlign: 'right', fontFamily: FONT, color: COLOR.white, textShadow: TEXT_SHADOW}}>
              <div style={{fontSize: Math.round(bigSize * 0.3), fontWeight: 700, lineHeight: 1}}>{cover.over[0]}</div>
              {cover.over[1] ? <div style={{fontSize: Math.round(bigSize * 0.14), fontWeight: 700, lineHeight: 1.15}}>{cover.over[1]}</div> : null}
            </div>
          ) : null}
        </div>
      </div>
      {/* Dòng phụ + TÊN + địa điểm */}
      <div style={{position: 'absolute', left: SAFE.right, right: SAFE.right, bottom: SAFE.bottom + 10, textAlign: 'center', fontFamily: FONT, color: COLOR.white}}>
        <div style={{fontSize: fitSize(cover.kicker, 800, 42, 30, 0.56), fontWeight: 400, textShadow: TEXT_SHADOW}}>{cover.kicker}</div>
        <div style={{fontSize: nameSize, fontWeight: 700, lineHeight: 1.05, marginTop: 6, textTransform: 'uppercase', whiteSpace: 'nowrap', textShadow: TEXT_SHADOW}}>{cover.name}</div>
        {cover.place ? (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              marginTop: 26,
              background: COLOR.white,
              color: COLOR.black,
              fontSize: 36,
              fontWeight: 700,
              padding: '10px 26px 10px 18px',
              borderRadius: 14,
            }}
          >
            <Pin size={38} />
            {cover.place}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

// ─── MỞ ĐẦU MÔ HÌNH 3D ───────────────────────────────────────────────────────

const px = ([x, y]: ScreenPt): [number, number] => [(x / 100) * 1080, (y / 100) * 1920];

/** Lưới bản vẽ vàng mờ */
const BlueprintGrid: React.FC<{opacity: number}> = ({opacity}) => (
  <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity}}>
    <defs>
      <pattern id="bp-grid" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M60 0H0V60" fill="none" stroke={COLOR.gold} strokeWidth="1" strokeOpacity="0.35" />
      </pattern>
    </defs>
    <rect width="1080" height="1920" fill="url(#bp-grid)" />
  </svg>
);

/** Đường bao vàng phát sáng tự vẽ + nhãn số đo */
const Outline: React.FC<{pts: ScreenPt[]; draw: number; fill: number; opacity: number}> = ({pts, draw, fill, opacity}) => {
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${px(p).join(' ')}`).join(' ') + ' Z';
  return (
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity, overflow: 'visible'}}>
      <defs>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d={d} fill={COLOR.gold} fillOpacity={0.18 * fill} stroke="none" />
      <path d={d} fill="none" stroke={COLOR.goldGlow} strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} filter="url(#glow)" />
    </svg>
  );
};

const MeasureLabel: React.FC<{text: string; at: ScreenPt; start: number}> = ({text, at, start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - start, fps, config: {damping: 14, stiffness: 180}});
  // ép nhãn nằm trọn trong safe zone (ước bề rộng theo số ký tự)
  const [x0, y0] = px(at);
  const halfW = (text.length * 40 * 0.74 + 42) / 2;
  const x = Math.min(1080 - SAFE.right - halfW, Math.max(SAFE.left + halfW, x0));
  const y = Math.min(SAFE_Y - 40, Math.max(SAFE.top + 34, y0));
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * p})`,
        opacity: p,
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 40,
        color: COLOR.goldGlow,
        background: 'rgba(10,10,10,0.72)',
        border: `3px solid ${COLOR.gold}`,
        padding: '6px 18px',
        whiteSpace: 'nowrap',
        boxShadow: `0 0 24px ${COLOR.gold}88`,
        textShadow: `0 0 12px ${COLOR.gold}`,
      }}
    >
      {text}
    </div>
  );
};

// Mốc (frame @30fps)
const T = {outline: [4, 30], labels: 16, lines: [28, 62], photo: [58, 88], linesOut: [80, 98], title: 92};

export const Hook3DCard: React.FC<{ep: Episode; hook: Hook3D}> = ({ep, hook}) => {
  const frame = useCurrentFrame();
  const t = SERIES[ep.series];
  const ease = Easing.out(Easing.cubic);

  // Camera 3D: nghiêng + phóng to → về thẳng khi ảnh thật hiện đủ, sau đó trôi rất chậm
  const cam = interpolate(frame, [0, T.photo[1]], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const drift = interpolate(frame, [T.photo[1], T.photo[1] + 150], [0, 1], clamp);
  const rotX = 24 * (1 - cam);
  const rotZ = -4 * (1 - cam);
  const scale = 1.22 - 0.22 * cam + 0.05 * drift;

  const draw = interpolate(frame, T.outline, [0, 1], {...clamp, easing: ease});
  const fill = interpolate(frame, [T.outline[1] - 6, T.outline[1] + 6], [0, 1], clamp) * (0.75 + 0.25 * Math.sin(frame / 3));
  const outlineOut = interpolate(frame, [T.photo[0] + 10, T.photo[1]], [1, 0], clamp);
  const linesIn = interpolate(frame, T.lines, [0, 100], {...clamp, easing: Easing.inOut(Easing.quad)});
  const linesOut = interpolate(frame, T.linesOut, [1, 0], clamp);
  const photo = interpolate(frame, T.photo, [100, 0], {...clamp, easing: Easing.inOut(Easing.cubic)}); // % che từ trên xuống
  const gridOp = interpolate(frame, [0, 10, T.photo[0], T.photo[1]], [0, 0.6, 0.6, 0], clamp);
  const scanY = (photo / 100) * 1920;
  const showScan = frame >= T.photo[0] && photo > 0.5;

  const mediaStyle = {zoom: false} as const;
  const linesSrc = hook.lines;
  return (
    <AbsoluteFill style={{background: COLOR.black, overflow: 'hidden'}}>
      {/* 1 lớp phẳng nghiêng bằng perspective() — KHÔNG preserve-3d / drop-shadow phủ màn: render nhiều luồng bị lỗi lặp khung */}
      <AbsoluteFill
        style={{
          transform: `perspective(1500px) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${scale})`,
          transformOrigin: '50% 60%',
        }}
      >
        {/* 1. Ảnh tối kiểu bản vẽ */}
        <AbsoluteFill style={{filter: 'grayscale(1) brightness(0.32) contrast(1.15)'}}>
          <MediaView media={hook.media} {...mediaStyle} />
        </AbsoluteFill>
        <BlueprintGrid opacity={gridOp} />
        {/* 2. Bản vẽ nét vàng tự vẽ từ dưới lên */}
        {linesSrc ? (
          <AbsoluteFill
            style={{
              opacity: linesOut * (0.88 + 0.12 * Math.sin(frame / 2)),
              clipPath: `inset(${100 - linesIn}% 0 0 0)`,
            }}
          >
            <Img
              src={staticFile(linesSrc)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: hook.media.focus ?? '50% 50%',
                transform: `scale(${hook.media.zoom ?? 1})`,
                transformOrigin: hook.media.focus ?? '50% 50%',
              }}
            />
          </AbsoluteFill>
        ) : null}
        {/* 3. Ảnh thật hiện từ dưới lên sau vạch quét */}
        <AbsoluteFill style={{clipPath: `inset(${photo}% 0 0 0)`}}>
          <MediaView media={hook.media} {...mediaStyle} />
        </AbsoluteFill>
        {showScan ? (
          <div
            style={{
              position: 'absolute',
              left: 0,
              width: 1080,
              top: scanY - 3,
              height: 6,
              background: COLOR.goldGlow,
              boxShadow: `0 0 30px 10px ${COLOR.gold}`,
            }}
          />
        ) : null}
        {/* Đường bao + nhãn số đo */}
        {hook.outline?.length ? <Outline pts={hook.outline} draw={draw} fill={fill} opacity={outlineOut} /> : null}
        <AbsoluteFill style={{opacity: outlineOut}}>
          {(hook.labels ?? []).map((l, i) => (
            <MeasureLabel key={l.text} text={l.text} at={l.at} start={T.labels + i * 6} />
          ))}
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Âm thanh */}
      <Sfx name="whoosh" at={2} volume={0.35} />
      {(hook.labels ?? []).map((l, i) => (
        <Sfx key={`s-${l.text}`} name="pop" at={T.labels + i * 6} volume={0.35} />
      ))}
      <Sfx name="whoosh" at={T.photo[0]} volume={0.45} />
      <Sfx name="impact" at={T.photo[1] - 2} volume={0.5} keep />

      {/* Tiêu đề nửa dưới */}
      <TitleOverlay ep={ep} start={T.title} credit={hook.media.credit} themeAccent={t.accent} />
    </AbsoluteFill>
  );
};

/** Nhãn series + ngày + tiêu đề trên nền tối dần ở nửa dưới, nguồn + logo phía trên */
export const TitleOverlay: React.FC<{ep: Episode; start: number; credit?: string; themeAccent: string}> = ({ep, start, credit, themeAccent}) => {
  const frame = useCurrentFrame();
  const bg = interpolate(frame, [start - 6, start + 8], [0, 1], clamp);
  const lines = ep.title.headline;
  // xếp từ dưới lên: tiêu đề kết thúc ngay trên vùng che phía dưới (y=1470) → ngày đăng → nhãn series → credit
  const hs = headlineSize(lines);
  const headTop = Math.round(SAFE_Y - lines.length * hs * 1.22 - 6);
  const dateTop = headTop - 62;
  const labelTop = dateTop - 92;
  return (
    <>
      <AbsoluteFill
        style={{
          opacity: bg,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 58%, rgba(0,0,0,0.92) 80%)',
        }}
      />
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 14, ...fadeUp(frame, start, 8, 10)}}>
        <SourceLabel lines={ep.source} color={COLOR.white} shadow />
      </div>
      <div style={{position: 'absolute', right: SAFE.left, top: SAFE.top, ...fadeUp(frame, start, 8, 10)}}>
        <LogoBug size={0.8} />
      </div>
      <div style={{position: 'absolute', left: SAFE.left, top: labelTop}}>
        <SeriesLabel series={ep.series} start={start} onDark />
      </div>
      <Sfx name="pop" at={start} volume={0.4} />
      <div style={{position: 'absolute', left: SAFE.left, top: dateTop, ...fadeUp(frame, start + 4, 8, 10)}}>
        <DateTag date={ep.date} bg={COLOR.white} ink={COLOR.black} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          right: SAFE.right,
          top: headTop,
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: hs,
          lineHeight: 1.22,
          whiteSpace: 'nowrap',
          textTransform: 'uppercase',
        }}
      >
        {lines.map((line, i) => (
          <div key={line} style={{color: i === lines.length - 1 ? themeAccent : COLOR.white, ...fadeUp(frame, start + 6 + i * 4, 9, 18)}}>
            {line}
          </div>
        ))}
      </div>
      <div style={{opacity: interpolate(frame, [start, start + 8], [0, 1], clamp)}}>
        <CreditTag text={credit} style={{left: SAFE.left, top: labelTop - 44, maxWidth: 860}} />
      </div>
    </>
  );
};

// ─── MỞ ĐẦU ZOOM BẢN ĐỒ (Phân tích / dự án) ──────────────────────────────────
// bản đồ → ghim thành phố → ảnh toàn cảnh dự án nở ra từ ghim, zoom vào 1 căn → căn nhà dựng 3D từ đất (Hook3DCard) → tiêu đề

/** Mốc khung hình của 3 cảnh */
const M = {map: [0, 75], site: [62, 128], build: 118} as const;
/** Thời lượng tối thiểu của mở đầu zoom bản đồ (giây) = cảnh dựng 3D bắt đầu + đủ cho tiêu đề */
export const HOOKMAP_MIN_SEC = (M.build + 110) / 30;

/** Độ phóng log-tuyến tính của 1 cảnh tại `frame` (dùng chung để bản đồ phía sau zoom khớp ảnh dự án) */
const zoomAt = (frame: number, range: readonly [number, number], zoom: [number, number]) => {
  const p = interpolate(frame, range as unknown as number[], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return Math.exp(Math.log(zoom[0]) + (Math.log(zoom[1]) - Math.log(zoom[0])) * p);
};

/** Bản đồ vector: camera bay từ cả nước vào điểm `at` (điểm đích trôi dần về giữa màn), rồi zoom tiếp khớp ảnh dự án */
const VectorZoom: React.FC<{stage: MapStage; site: ZoomStage; fade: [number, number, number, number]}> = ({stage, site, fade}) => {
  const frame = useCurrentFrame();
  const [s0, s1] = stage.spanKm;
  const p = interpolate(frame, M.map as unknown as number[], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  let span = Math.exp(Math.log(s0) + (Math.log(s1) - Math.log(s0)) * p);
  // sau cảnh bản đồ: zoom tiếp đúng nhịp ảnh dự án phía trước → không lộ nền đen
  if (frame > M.map[1]) span = s1 * (zoomAt(M.map[1], M.site, site.zoom) / zoomAt(Math.min(frame, M.build - 2), M.site, site.zoom));
  const a = project(stage.at);
  const b = project(stage.startAt);
  // lệch tâm co theo (span/s0)^1.7 → điểm đích tiến dần về giữa màn khi zoom (đường bay mượt, không giật)
  const k = Math.pow(span / s0, 1.7);
  const view = {c: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] as [number, number], span};
  return (
    <AbsoluteFill style={{opacity: interpolate(frame, fade, [0, 1, 1, 0], clamp)}}>
      <VectorMap view={view} />
    </AbsoluteFill>
  );
};

/** Vị trí màn hình của điểm đích bản đồ vector tại `frame` (cho ghim + nhãn đi theo) */
const vectorPinAt = (stage: MapStage, frame: number): [number, number] => {
  const [s0, s1] = stage.spanKm;
  const p = interpolate(frame, M.map as unknown as number[], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const span = Math.exp(Math.log(s0) + (Math.log(s1) - Math.log(s0)) * p);
  const a = project(stage.at);
  const b = project(stage.startAt);
  const k = Math.pow(span / s0, 1.7);
  return toScreen({c: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], span}, stage.at);
};

const ZoomLayer: React.FC<{stage: ZoomStage; range: readonly [number, number]; fade: [number, number, number, number]; anchorMove?: boolean}> = ({
  stage,
  range,
  fade,
  anchorMove,
}) => {
  const frame = useCurrentFrame();
  const [w, h] = stage.size;
  const contain = Math.min(1080 / w, 1920 / h);
  const p = interpolate(frame, range as unknown as number[], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  // zoom theo thang log cho cảm giác "lao vào" đều
  const s = contain * Math.exp(Math.log(stage.zoom[0]) + (Math.log(stage.zoom[1]) - Math.log(stage.zoom[0])) * p);
  const from = stage.startAt ?? stage.at;
  const ap = anchorMove ? interpolate(p, [0, 0.7], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)}) : 1;
  const ax = ((from[0] + (stage.at[0] - from[0]) * ap) / 100) * w;
  const ay = ((from[1] + (stage.at[1] - from[1]) * ap) / 100) * h;
  const op = interpolate(frame, fade, [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{opacity: op, overflow: 'hidden'}}>
      <Img
        src={staticFile(stage.media.src)}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: w,
          height: h,
          maxWidth: 'none',
          transformOrigin: '0 0',
          transform: `translate(${540 - ax * s}px, ${960 - ay * s}px) scale(${s})`,
          boxShadow: stage.zoom[0] < 1 ? '0 0 0 3px rgba(242,194,48,0.9), 0 30px 80px rgba(0,0,0,0.6)' : undefined,
        }}
      />
    </AbsoluteFill>
  );
};

/** Ghim vàng + nhãn ở giữa màn (điểm zoom luôn được kéo về giữa) */
const ZoomPin: React.FC<{label?: string; sub?: string; pin?: boolean; start: number; end: number; at?: [number, number]}> = ({
  label,
  sub,
  pin,
  start,
  end,
  at = [540, 960],
}) => {
  const [px, py] = at;
  // nhãn đi theo ghim nhưng không ra khỏi safe zone
  const labelTop = Math.min((pin ? py + 50 : 1120), SAFE_Y - (sub ? 150 : 90));
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - start, fps, config: {damping: 13, stiffness: 170}});
  const out = interpolate(frame, [end - 6, end], [1, 0], clamp);
  const pulse = (frame - start) / 18;
  return (
    <AbsoluteFill style={{opacity: out}}>
      {pin ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: px - 60,
              top: py - 60,
              width: 120,
              height: 120,
              borderRadius: '50%',
              border: `4px solid ${COLOR.goldGlow}`,
              opacity: p * (1 - (pulse % 1)),
              transform: `scale(${0.4 + (pulse % 1) * 1.2})`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: px - 16,
              top: py - 16,
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: COLOR.gold,
              border: `5px solid ${COLOR.white}`,
              boxShadow: `0 0 24px ${COLOR.gold}`,
              transform: `scale(${p})`,
            }}
          />
        </>
      ) : null}
      {label ? (
        <div
          style={{
            position: 'absolute',
            left: SAFE.left,
            right: SAFE.right,
            top: labelTop,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            opacity: p,
            transform: `translateY(${(1 - p) * 30}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 54,
              color: COLOR.goldGlow,
              background: 'rgba(10,10,10,0.78)',
              border: `3px solid ${COLOR.gold}`,
              padding: '8px 26px',
              letterSpacing: 2,
              whiteSpace: 'nowrap',
              boxShadow: `0 0 26px ${COLOR.gold}88`,
            }}
          >
            {label}
          </div>
          {sub ? (
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, color: COLOR.black, background: COLOR.gold, padding: '6px 18px', whiteSpace: 'nowrap'}}>{sub}</div>
          ) : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const HookMapCard: React.FC<{ep: Episode; hook: HookMap}> = ({ep, hook}) => {
  const frame = useCurrentFrame();
  const buildIn = interpolate(frame, [M.build, M.build + 8], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: COLOR.black}}>
      {/* 1. Bản đồ → zoom vào thành phố */}
      {'vector' in hook.map ? (
        <>
          <VectorZoom stage={hook.map} site={hook.site} fade={[-1, 0, M.build - 4, M.build - 2]} />
          <ZoomPin label={hook.map.label} sub={hook.map.sub} pin={hook.map.pin ?? true} start={M.map[0] + 14} end={M.site[0] + 8} at={vectorPinAt(hook.map, frame)} />
        </>
      ) : (
        <>
          <ZoomLayer stage={hook.map} range={M.map} fade={[-1, 0, M.site[0] + 4, M.site[0] + 14]} anchorMove />
          <ZoomPin label={hook.map.label} sub={hook.map.sub} pin={hook.map.pin ?? true} start={M.map[0] + 16} end={M.site[0] + 8} />
        </>
      )}
      {/* 2. Ảnh toàn cảnh dự án nở ra từ ghim → zoom vào 1 căn */}
      <ZoomLayer stage={hook.site} range={M.site} fade={[M.site[0], M.site[0] + 8, M.build, M.build + 8]} />
      <ZoomPin label={hook.site.label} sub={hook.site.sub} pin={hook.site.pin ?? false} start={M.site[0] + 14} end={M.build + 2} />
      {/* 3. Căn nhà dựng 3D từ đất + tiêu đề */}
      <Sequence from={M.build} layout="none">
        <AbsoluteFill style={{opacity: buildIn}}>
          <Hook3DCard ep={ep} hook={hook.build} />
        </AbsoluteFill>
      </Sequence>
      <Sfx name="whoosh" at={M.map[0] + 2} volume={0.4} keep />
      <Sfx name="pop" at={M.map[0] + 16} volume={0.4} />
      <Sfx name="whoosh" at={M.site[0]} volume={0.45} />
      <Sfx name="pop" at={M.site[0] + 14} volume={0.4} />
    </AbsoluteFill>
  );
};
