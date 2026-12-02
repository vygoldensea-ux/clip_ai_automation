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
  CreditTag,
  Captions,
  DateTag,
  FactCards,
  Handle,
  LogoBug,
  LogoLockup,
  MediaView,
  NameCard,
  PaperBg,
  SeriesSticker,
  SourceLabel,
  TornFrame,
  TornMedia,
  TornSticker,
  clipOf,
  fadeUp,
  tornRect,
} from './parts';
import type {Episode, Segment} from './types';

const TITLE_SEC = 3.5;
const OUTRO_SEC = 2.5;

// Khung footage ở chế độ 'band'
const BAND_TOP = 540;
const BAND_H = 820;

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

/** Tự co cỡ chữ tiêu đề để dòng dài nhất vừa 900px (Goldman in hoa ≈ 0.7em/ký tự) */
const headlineSize = (lines: string[]) => {
  const longest = Math.max(...lines.map((l) => l.length));
  return Math.round(Math.max(42, Math.min(60, 900 / (longest * 0.7))));
};

const TitleCard: React.FC<{ep: Episode}> = ({ep}) => {
  const frame = useCurrentFrame();
  const t = SERIES[ep.series];
  const media = ep.title.media ?? ep.segments[0].media;
  const panelH = 1920 - PANEL_TOP;
  const rimPts = tornRect(0, 0, 1080, panelH + 40, {amp: 12, step: 18, seed: 'panel-o', sides: {top: true}});
  const paperPts = tornRect(0, 8, 1080, panelH + 40, {amp: 11, step: 18, seed: 'panel-i', sides: {top: true}});
  return (
    <AbsoluteFill>
      <PaperBg theme={t} />
      {/* Footage nửa trên */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: PANEL_TOP + 40, overflow: 'hidden'}}>
        <MediaView media={media} />
      </div>
      <CreditTag text={media.credit} style={{right: 50, top: PANEL_TOP - 90}} />
      <div style={{position: 'absolute', left: 70, top: 150}}>
        <SourceLabel lines={ep.source} color={COLOR.white} shadow />
      </div>
      <div style={{position: 'absolute', right: 60, top: 140}}>
        <LogoBug />
      </div>

      {/* Giấy tiêu đề nửa dưới, mép trên bị xé */}
      <div style={{position: 'absolute', left: 0, top: PANEL_TOP - 20, width: 1080, height: panelH + 40, filter: 'drop-shadow(0 -6px 12px rgba(0,0,0,0.25))'}}>
        <div style={{position: 'absolute', inset: 0, background: t.rim, clipPath: clipOf(rimPts)}} />
        <div style={{position: 'absolute', inset: 0, clipPath: clipOf(paperPts)}}>
          <PaperBg theme={t} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 60, top: PANEL_TOP - 70}}>
        <SeriesSticker series={ep.series} start={3} />
      </div>
      <div style={{position: 'absolute', left: 80, top: PANEL_TOP + 110, ...fadeUp(frame, 8, 10, 12)}}>
        <DateTag date={ep.date} bg={t.ink} ink={t.paper} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: PANEL_TOP + 190,
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: headlineSize(ep.title.headline),
          lineHeight: 1.25,
          whiteSpace: 'nowrap',
          color: t.ink,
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
        <div style={{position: 'absolute', right: 90, bottom: 240, fontFamily: FONT, fontSize: 30, fontStyle: 'italic', color: t.ink, opacity: 0.8}}>
          {ep.title.note}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ─── THÂN BÀI ────────────────────────────────────────────────────────────────

const SegmentView: React.FC<{seg: Segment; ep: Episode; index: number}> = ({seg, ep, index}) => {
  const t = SERIES[ep.series];
  const fit = seg.fit ?? 'band';
  const isBand = fit === 'band';
  const hasCaps = Boolean(seg.captions?.length);
  // Trên giấy: chữ màu mực. Trên footage tràn màn: chữ trắng có bóng.
  const textColor = isBand ? t.ink : COLOR.white;
  return (
    <AbsoluteFill>
      {isBand ? (
        <>
          <PaperBg theme={t} />
          <TornMedia media={seg.media} top={BAND_TOP} height={BAND_H} rim={t.rim} seed={`band-${index}`} />
          <div style={{position: 'absolute', left: 60, top: BAND_TOP + BAND_H - 80}}>
            <DateTag date={ep.date} bg="rgba(0,0,0,0.45)" ink={COLOR.white} />
          </div>
          <CreditTag text={seg.media.credit} style={{right: 40, top: BAND_TOP + 26}} />
        </>
      ) : (
        <>
          <MediaView media={seg.media} />
          <AbsoluteFill
            style={{
              background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.45) 100%)',
            }}
          />
        </>
      )}

      <div style={{position: 'absolute', left: 70, top: 200}}>
        <SourceLabel lines={ep.source} color={textColor} shadow={!isBand} />
      </div>
      <div style={{position: 'absolute', right: 60, top: 190}}>
        <LogoBug />
      </div>

      {seg.lowerThird ? (
        <NameCard data={seg.lowerThird} top={isBand ? BAND_TOP + BAND_H + 40 : 1330} series={ep.series} />
      ) : null}
      {seg.facts?.length ? (
        <FactCards facts={seg.facts} top={isBand ? (hasCaps ? 1530 : BAND_TOP + BAND_H + 50) : 400} series={ep.series} />
      ) : null}
      {hasCaps ? <Captions captions={seg.captions!} top={isBand ? BAND_TOP + BAND_H + 40 : 1000} color={textColor} shadow={!isBand} /> : null}

      {!isBand ? <CreditTag text={seg.media.credit} style={{left: 60, bottom: 210}} /> : null}
      <Handle color={textColor} shadow={!isBand} />
    </AbsoluteFill>
  );
};

// ─── OUTRO ───────────────────────────────────────────────────────────────────

const Outro: React.FC<{ep: Episode}> = ({ep}) => {
  const frame = useCurrentFrame();
  const t = SERIES[ep.series];
  const logoIn = fadeUp(frame, 0, 10, 20);
  return (
    <AbsoluteFill>
      <PaperBg theme={t} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: t.ink, textAlign: 'center'}}>
        <div style={logoIn}>
          <LogoLockup studioColor={ep.series === 'celeb' ? COLOR.gold : t.ink} />
        </div>
        <div style={{marginTop: 90, fontSize: 40, fontWeight: 700, lineHeight: 1.3, padding: '0 100px', ...fadeUp(frame, 8, 10)}}>
          {BRAND.cta}
        </div>
        <div style={{marginTop: 30, fontSize: 40, fontWeight: 700, ...fadeUp(frame, 14, 10)}}>{BRAND.handle}</div>
        <div style={{display: 'flex', gap: 14, marginTop: 70, ...fadeUp(frame, 20, 10)}}>
          {(Object.keys(SERIES) as (keyof typeof SERIES)[]).map((k, i) => (
            <TornSticker
              key={k}
              text={SERIES[k].tag}
              bg={SERIES[k].stickerBg}
              ink={SERIES[k].stickerInk}
              fontSize={28}
              rotate={[-3, 2, -2][i]}
              start={20 + i * 3}
              seed={`outro-${k}`}
            />
          ))}
        </div>
      </AbsoluteFill>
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
    <AbsoluteFill style={{background: SERIES[ep.series].paper}}>
      <style>{fontCss()}</style>
      <Sequence durationInFrames={f.title}>
        <TitleCard ep={ep} />
      </Sequence>
      {ep.segments.map((seg, i) => {
        const from = cursor;
        cursor += f.segs[i];
        return (
          <Sequence key={i} from={from} durationInFrames={f.segs[i]}>
            <SegmentView seg={seg} ep={ep} index={i} />
          </Sequence>
        );
      })}
      <Sequence from={cursor} durationInFrames={f.outro}>
        <Outro ep={ep} />
      </Sequence>
      {/* Khung giấy xé phủ ngoài cùng, xuyên suốt clip */}
      <TornFrame theme={SERIES[ep.series]} />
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
