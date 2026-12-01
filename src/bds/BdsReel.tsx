/**
 * BdsReel — template clip dọc 1080×1920 cho kênh Vũ Trụ Bất Động Sản.
 *
 *   [Title card]  →  [Segment 1 … N]  →  [Outro]
 *
 * Độ dài clip tự tính = title.sec + tổng segment.sec + outroSec.
 * Mỗi tập chỉ cần 1 file dữ liệu trong src/bds/episodes/ — KHÔNG sửa file này khi ra tập mới.
 */
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import type {CalculateMetadataFunction} from 'remotion';

import {BRAND, COLOR, FPS, SERIES, FONT, fontCss} from './brand';
import {
  BlurBackdrop,
  CreditTag,
  Captions,
  DateTag,
  FactCards,
  Handle,
  LogoBug,
  LogoLockup,
  MediaView,
  NameCard,
  SeriesPill,
  Skyline,
  SourceLabel,
  fadeUp,
} from './parts';
import type {Episode, Segment} from './types';

const TITLE_SEC = 3.5;
const OUTRO_SEC = 2.5;

// Khung footage ở chế độ 'band'
const BAND_TOP = 560;
const BAND_H = 800;

export const episodeFrames = (ep: Episode) => {
  const titleSec = ep.title.sec ?? TITLE_SEC;
  const title = Math.round(titleSec * FPS);
  const planned = ep.segments.reduce((a, s) => a + s.sec, 0);
  // Có voiceSec → co giãn segment để title + segments = voice + 0.6s đệm
  const k = ep.voiceSec ? Math.max(0.3, (ep.voiceSec + 0.6 - titleSec) / planned) : 1;
  const segs = ep.segments.map((s) => Math.round(s.sec * k * FPS));
  const outro = Math.round((ep.outroSec ?? OUTRO_SEC) * FPS);
  return {title, segs, outro, total: title + segs.reduce((a, b) => a + b, 0) + outro};
};

// ─── TITLE CARD ──────────────────────────────────────────────────────────────

const PANEL_TOP = 1000;

/** Tự co cỡ chữ tiêu đề để dòng dài nhất vừa 930px (Goldman in hoa ≈ 0.7em/ký tự) */
const headlineSize = (lines: string[]) => {
  const longest = Math.max(...lines.map((l) => l.length));
  return Math.round(Math.max(42, Math.min(60, 930 / (longest * 0.7))));
};

const TitleCard: React.FC<{ep: Episode}> = ({ep}) => {
  const frame = useCurrentFrame();
  const media = ep.title.media ?? ep.segments[0].media;
  return (
    <AbsoluteFill style={{background: COLOR.deep}}>
      {/* Footage nửa trên */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: PANEL_TOP + 40, overflow: 'hidden'}}>
        <MediaView media={media} />
      </div>
      <CreditTag text={media.credit} style={{right: 30, top: PANEL_TOP - 100}} />
      <div style={{position: 'absolute', left: 60, top: 150}}>
        <SourceLabel lines={ep.source} />
      </div>
      <div style={{position: 'absolute', right: 50, top: 140}}>
        <LogoBug />
      </div>

      {/* Panel tiêu đề nửa dưới */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: PANEL_TOP,
          width: 1080,
          height: 1920 - PANEL_TOP,
          background: `linear-gradient(180deg, ${COLOR.mid} 0%, ${COLOR.red} 45%, ${COLOR.deep} 100%)`,
          borderTop: `6px solid ${SERIES[ep.series].accent}`,
          overflow: 'hidden',
        }}
      >
        <Skyline />
      </div>
      <div style={{position: 'absolute', left: 36, top: PANEL_TOP - 46}}>
        <SeriesPill series={ep.series} start={3} />
      </div>
      <div style={{position: 'absolute', left: 80, top: PANEL_TOP + 120, ...fadeUp(frame, 8, 10, 12)}}>
        <DateTag date={ep.date} light />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 70,
          top: PANEL_TOP + 200,
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: headlineSize(ep.title.headline),
          lineHeight: 1.25,
          whiteSpace: 'nowrap',
          color: COLOR.white,
          textTransform: 'uppercase',
        }}
      >
        {ep.title.headline.map((line, i) => (
          <div key={line} style={fadeUp(frame, 10 + i * 5, 10, 22)}>
            {line}
          </div>
        ))}
      </div>
      {ep.title.note ? (
        <div
          style={{
            position: 'absolute',
            right: 80,
            bottom: 260,
            fontFamily: FONT,
            fontSize: 30,
            fontStyle: 'italic',
            color: 'rgba(255,255,255,0.8)',
          }}
        >
          {ep.title.note}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ─── THÂN BÀI ────────────────────────────────────────────────────────────────

const SegmentView: React.FC<{seg: Segment; ep: Episode}> = ({seg, ep}) => {
  const fit = seg.fit ?? 'band';
  const isBand = fit === 'band';
  const hasCaps = Boolean(seg.captions?.length);
  return (
    <AbsoluteFill style={{background: COLOR.deep}}>
      {isBand ? (
        <>
          <BlurBackdrop media={seg.media} />
          <div style={{position: 'absolute', left: 0, top: BAND_TOP, width: 1080, height: BAND_H, overflow: 'hidden'}}>
            <MediaView media={seg.media} />
          </div>
          <div style={{position: 'absolute', left: 60, top: BAND_TOP + BAND_H - 70}}>
            <DateTag date={ep.date} />
          </div>
          <CreditTag text={seg.media.credit} style={{right: 30, top: BAND_TOP + 18}} />
        </>
      ) : (
        <>
          <MediaView media={seg.media} />
          {/* Gradient nhẹ để chữ trắng luôn đọc được */}
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.45) 100%)',
            }}
          />
        </>
      )}

      <div style={{position: 'absolute', left: 60, top: 230}}>
        <SourceLabel lines={ep.source} />
      </div>
      <div style={{position: 'absolute', right: 50, top: 220}}>
        <LogoBug />
      </div>

      {seg.lowerThird ? (
        <NameCard data={seg.lowerThird} top={isBand ? BAND_TOP + BAND_H + 40 : 1330} series={ep.series} />
      ) : null}
      {seg.facts?.length ? (
        <FactCards facts={seg.facts} top={isBand ? (hasCaps ? 1530 : BAND_TOP + BAND_H + 50) : 400} series={ep.series} />
      ) : null}
      {hasCaps ? <Captions captions={seg.captions!} top={isBand ? BAND_TOP + BAND_H + 40 : 1000} /> : null}

      {!isBand ? <CreditTag text={seg.media.credit} style={{left: 50, bottom: 200}} /> : null}
      <Handle />
    </AbsoluteFill>
  );
};

// ─── OUTRO ───────────────────────────────────────────────────────────────────

const Outro: React.FC<{ep: Episode}> = ({ep}) => {
  const frame = useCurrentFrame();
  const logoIn = fadeUp(frame, 0, 10, 20);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, ${COLOR.mid}, ${COLOR.red} 45%, ${COLOR.deep} 100%)`,
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
        color: COLOR.white,
        textAlign: 'center',
      }}
    >
      <Skyline opacity={0.08} />
      <div style={logoIn}>
        <LogoLockup />
      </div>
      <div style={{marginTop: 100, fontSize: 40, fontWeight: 700, lineHeight: 1.3, padding: '0 90px', ...fadeUp(frame, 8, 10)}}>
        {BRAND.cta}
      </div>
      <div style={{marginTop: 36, fontSize: 40, color: COLOR.gold, fontWeight: 700, ...fadeUp(frame, 14, 10)}}>
        {BRAND.handle}
      </div>
      <div style={{display: 'flex', gap: 16, marginTop: 70, ...fadeUp(frame, 20, 10)}}>
        {(Object.keys(SERIES) as (keyof typeof SERIES)[]).map((k) => (
          <div
            key={k}
            style={{
              padding: '10px 22px',
              borderRadius: 999,
              border: `3px solid ${SERIES[k].accent}`,
              color: k === ep.series ? COLOR.deep : COLOR.white,
              background: k === ep.series ? SERIES[k].accent : 'transparent',
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {SERIES[k].tag}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ─── COMPOSITION ─────────────────────────────────────────────────────────────

export const BdsReel: React.FC<{ep: Episode}> = ({ep}) => {
  const f = episodeFrames(ep);
  const frame = useCurrentFrame();
  let cursor = f.title;
  const musicVol = interpolate(frame, [f.total - 2 * FPS, f.total], [0.1, 0.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{background: COLOR.deep}}>
      <style>{fontCss()}</style>
      <Sequence durationInFrames={f.title}>
        <TitleCard ep={ep} />
      </Sequence>
      {ep.segments.map((seg, i) => {
        const from = cursor;
        cursor += f.segs[i];
        return (
          <Sequence key={i} from={from} durationInFrames={f.segs[i]}>
            <SegmentView seg={seg} ep={ep} />
          </Sequence>
        );
      })}
      <Sequence from={cursor} durationInFrames={f.outro}>
        <Outro ep={ep} />
      </Sequence>
      {ep.voice ? <Audio src={staticFile(ep.voice)} /> : null}
      {ep.music ? <Audio src={staticFile(ep.music)} volume={musicVol} loop /> : null}
    </AbsoluteFill>
  );
};

export const calcBdsMetadata: CalculateMetadataFunction<{ep: Episode}> = ({props}) => ({
  durationInFrames: episodeFrames(props.ep).total,
  fps: FPS,
  width: 1080,
  height: 1920,
});
