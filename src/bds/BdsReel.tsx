/**
 * BdsReel — template clip dọc 1080×1920 cho kênh Vũ Trụ Bất Động Sản (tông ĐEN · TRẮNG · VÀNG, 12/2026).
 *
 *   [Ảnh bìa 0,2s — nếu có ep.cover]  →  [Mở đầu: mô hình 3D (ep.hook3d) hoặc ảnh + tiêu đề]  →  [Segment 1 … N]  →  [Outro]
 *
 * Độ dài clip tự tính = cover + title.sec + tổng segment.sec + outroSec. Giọng đọc bắt đầu sau ảnh bìa.
 * Mỗi tập chỉ cần 1 file dữ liệu trong src/bds/episodes/ — KHÔNG sửa file này khi ra tập mới.
 */
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import type {CalculateMetadataFunction} from 'remotion';

import {BRAND, COLOR, FPS, SAFE, SAFE_Y, SERIES, FONT, fontCss} from './brand';
import {AnalysisSegment, AnalysisTitle} from './analysis';

/** Mạch dựng kinetic nền sáng (bộ edit Phân tích): Phân tích nhà ở + Tin nóng (12/2026) */
const KINETIC: Episode['series'][] = ['analysis', 'news'];
import {CoverCard, Hook3DCard, HookMapCard, HOOKMAP_MIN_SEC, TitleOverlay} from './intro';
import {
  BandMedia,
  Captions,
  CreditTag,
  DarkBg,
  DateTag,
  FactCards,
  Handle,
  Label,
  LogoBug,
  LogoLockup,
  MediaView,
  NameCard,
  Sfx,
  SfxLevel,
  SourceLabel,
  fadeUp,
} from './parts';
import type {Episode, Segment} from './types';

const TITLE_SEC = 3.5;
const OUTRO_SEC = 3.5;
/** Ảnh bìa (thumbnail) ở đầu video */
export const COVER_SEC = 0.2;
/** Mở đầu 3D cần tối thiểu 3s để chạy hết nhịp dựng hình */
const HOOK3D_MIN_SEC = 3.2;

// Khung footage ở chế độ 'band' — tràn ngang 1080px, kẻ vàng trên/dưới.
// Canh theo safe zone TikTok: đầu trang (nguồn + logo) 250–380, dải ảnh 400–1220, chữ/thẻ 1240–1470.
const BAND_TOP = 400;
const BAND_H = 820;
const BELOW = BAND_TOP + BAND_H + 24; // 1244 — chỗ cho phụ đề / thẻ số / thẻ tên

export const episodeFrames = (ep: Episode) => {
  const cover = ep.cover ? Math.round(COVER_SEC * FPS) : 0;
  const titleSec = Math.max(ep.title.sec ?? TITLE_SEC, ep.hookMap ? HOOKMAP_MIN_SEC : ep.hook3d ? HOOK3D_MIN_SEC : 0);
  const title = Math.round(titleSec * FPS);
  const planned = ep.segments.reduce((a, s) => a + s.sec, 0);
  // Có voiceSec → co giãn segment để title + segments = voice + 0.6s đệm
  const k = ep.voiceSec && planned ? Math.max(0.3, (ep.voiceSec + 0.6 - titleSec) / planned) : 1;
  const segs = ep.segments.map((s) => Math.round(s.sec * k * FPS));
  const outro = Math.round((ep.outroSec ?? OUTRO_SEC) * FPS);
  return {cover, title, segs, outro, total: cover + title + segs.reduce((a, b) => a + b, 0) + outro};
};

// ─── MỞ ĐẦU THƯỜNG (không có hook3d) ─────────────────────────────────────────

const TitleCard: React.FC<{ep: Episode}> = ({ep}) => {
  const media = ep.title.media ?? ep.segments[0].media;
  return (
    <AbsoluteFill style={{background: COLOR.black}}>
      <MediaView media={media} />
      <TitleOverlay ep={ep} start={3} credit={media.credit} themeAccent={SERIES[ep.series].accent} />
      {ep.title.note ? (
        <div style={{position: 'absolute', right: SAFE.right + 10, top: SAFE_Y - 46, fontFamily: FONT, fontSize: 30, fontStyle: 'italic', color: COLOR.grey}}>
          {ep.title.note}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ─── THÂN BÀI ────────────────────────────────────────────────────────────────

const SegmentView: React.FC<{seg: Segment; ep: Episode}> = ({seg, ep}) => {
  const t = SERIES[ep.series];
  const fit = seg.fit ?? 'band';
  const isBand = fit === 'band';
  const hasCaps = Boolean(seg.captions?.length);
  const textColor = t.ink;
  return (
    <AbsoluteFill>
      {isBand ? (
        <>
          <DarkBg theme={t} />
          <BandMedia media={seg.media} top={BAND_TOP} height={BAND_H} />
          <div style={{position: 'absolute', left: SAFE.left, top: BAND_TOP + BAND_H - 64}}>
            <DateTag date={ep.date} bg="rgba(0,0,0,0.55)" ink={COLOR.white} />
          </div>
          <CreditTag text={seg.media.credit} style={{left: SAFE.left, top: BAND_TOP + 20, maxWidth: 860}} />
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

      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 14}}>
        <SourceLabel lines={ep.source} color={textColor} shadow={!isBand} />
      </div>
      <div style={{position: 'absolute', right: SAFE.left, top: SAFE.top}}>
        <LogoBug size={0.8} />
      </div>

      {seg.lowerThird ? <NameCard data={seg.lowerThird} top={isBand ? BELOW : 1250} series={ep.series} /> : null}
      {seg.facts?.length ? (
        // có cả phụ đề → thẻ số đặt trong dải ảnh (góc trên trái) để không chồng phụ đề
        <FactCards facts={seg.facts} top={isBand ? (hasCaps ? BAND_TOP + 70 : BELOW) : 420} series={ep.series} />
      ) : null}
      {hasCaps ? <Captions captions={seg.captions!} top={isBand ? BELOW : 1000} color={textColor} shadow={!isBand} /> : null}

      {!isBand ? <CreditTag text={seg.media.credit} style={{left: SAFE.left, top: SAFE.top + 130, maxWidth: 860}} /> : null}
      {/* dải ảnh: @handle nằm góc phải dưới trong ảnh, cạnh ngày đăng; toàn màn: trên vùng che phía dưới */}
      <Handle color={COLOR.white} shadow style={isBand ? {top: BAND_TOP + BAND_H - 56} : undefined} />
    </AbsoluteFill>
  );
};

// ─── OUTRO ───────────────────────────────────────────────────────────────────

const OUTRO_LABEL_AT = 24;

const Outro: React.FC<{ep: Episode}> = ({ep}) => {
  const frame = useCurrentFrame();
  const t = SERIES[ep.series];
  const logoIn = fadeUp(frame, 0, 10, 20);
  const rule = interpolate(frame, [6, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <DarkBg theme={t} />
      {/* căn giữa trong vùng an toàn dọc (250–1470), mọi chữ rộng ≤ 800px để tránh cột icon */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingTop: SAFE.top, paddingBottom: SAFE.bottom, fontFamily: FONT, color: COLOR.white, textAlign: 'center'}}>
        <div style={logoIn}>
          <LogoLockup />
        </div>
        <div style={{width: 520 * rule, height: 4, background: COLOR.gold, marginTop: 60}} />
        <div style={{marginTop: 50, fontSize: 36, fontWeight: 700, lineHeight: 1.3, padding: `0 ${SAFE.right}px`, ...fadeUp(frame, 10, 10)}}>
          {BRAND.cta}
        </div>
        <div style={{marginTop: 30, fontSize: 40, fontWeight: 700, color: COLOR.gold, ...fadeUp(frame, 16, 10)}}>{BRAND.handle}</div>
        <div style={{display: 'flex', gap: 10, marginTop: 70}}>
          {(Object.keys(SERIES) as (keyof typeof SERIES)[]).map((k, i) => (
            <Label
              key={k}
              text={SERIES[k].tag}
              bg={SERIES[k].labelBg}
              ink={SERIES[k].labelInk}
              // màn kết nền đen: nhãn nền đen (Phân tích) thêm viền trắng cho nổi
              border={SERIES[k].labelBg === COLOR.black ? COLOR.white : SERIES[k].labelBorder}
              fontSize={22}
              start={OUTRO_LABEL_AT + i * 4}
            />
          ))}
        </div>
      </AbsoluteFill>
      {/* Âm thanh màn kết — khớp từng phần tử xuất hiện */}
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="impact" at={8} volume={0.7} keep />
      <Sfx name="pop" at={10} volume={0.5} />
      <Sfx name="pop" at={16} volume={0.5} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} name="pop" at={OUTRO_LABEL_AT + i * 4} volume={0.4} />
      ))}
      <Sfx name="ding" at={OUTRO_LABEL_AT + 14} volume={0.45} keep />
    </AbsoluteFill>
  );
};

// ─── COMPOSITION ─────────────────────────────────────────────────────────────

export const BdsReel: React.FC<{ep: Episode}> = ({ep}) => {
  const f = episodeFrames(ep);
  let cursor = f.cover + f.title;
  // Nhạc nền: thấp dưới giọng đọc → nâng lên ở màn kết → tắt dần 0.6s cuối
  const music = ep.music === '' ? '' : ep.music ?? BRAND.music;
  const voiceEnd = ep.voiceSec ? f.cover + Math.round(ep.voiceSec * FPS) : f.total - f.outro;
  const bed = ep.voice ? BRAND.musicUnderVoice : 0.2;
  const musicVol = (fr: number) =>
    fr < voiceEnd
      ? bed
      : interpolate(fr, [voiceEnd, voiceEnd + 12, f.total - 18, f.total], [bed, 0.32, 0.32, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  return (
    <SfxLevel.Provider value={ep.sfx ?? 'full'}>
    <AbsoluteFill style={{background: SERIES[ep.series].bg}}>
      <style>{fontCss()}</style>
      {ep.cover ? (
        <Sequence durationInFrames={f.cover}>
          <CoverCard cover={ep.cover} />
        </Sequence>
      ) : null}
      <Sequence from={f.cover} durationInFrames={f.title}>
        {ep.hookMap ? <HookMapCard ep={ep} hook={ep.hookMap} /> : ep.hook3d ? <Hook3DCard ep={ep} hook={ep.hook3d} /> : KINETIC.includes(ep.series) ? <AnalysisTitle ep={ep} /> : <TitleCard ep={ep} />}
      </Sequence>
      {ep.segments.map((seg, i) => {
        const from = cursor;
        cursor += f.segs[i];
        return (
          <Sequence key={i} from={from} durationInFrames={f.segs[i]}>
            {KINETIC.includes(ep.series) && seg.fit !== 'full' ? <AnalysisSegment seg={seg} ep={ep} index={i} /> : <SegmentView seg={seg} ep={ep} />}
          </Sequence>
        );
      })}
      <Sequence from={cursor} durationInFrames={f.outro}>
        <Outro ep={ep} />
      </Sequence>
      {ep.voice ? (
        <Sequence from={f.cover} layout="none">
          <Audio src={staticFile(ep.voice)} />
        </Sequence>
      ) : null}
      {music ? <Audio src={staticFile(music)} volume={musicVol} loop /> : null}
    </AbsoluteFill>
    </SfxLevel.Provider>
  );
};

export const calcBdsMetadata: CalculateMetadataFunction<{ep: Episode}> = ({props}) => ({
  durationInFrames: episodeFrames(props.ep).total,
  fps: FPS,
  width: 1080,
  height: 1920,
});
