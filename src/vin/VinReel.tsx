/**
 * VinReel — template clip dọc 1080×1920 kênh VŨ TRỤ NHÀ VIN (logo VINIVERS).
 *
 * Phong cách học từ video mẫu dạng "góp nhặt bài đăng":
 *   nền lưới chạy liên tục · thẻ CHỦ ĐỀ ghim trên · thẻ trả lời thay lần lượt bên dưới, giọng đọc nguyên văn thẻ
 *   · kết bằng câu hỏi kéo bình luận · outro logo.
 * Nhận diện riêng: màu đỏ–đen–vàng–kem theo logo, mọi thẻ chữ / ảnh có viền GIẤY XÉ, logo tách nền góc trên phải.
 *
 * Độ dài tự tính theo file giọng (src/vin/voice-durations.ts, do scripts/vin-voice.py sinh ra).
 * Ra tập mới: chỉ thêm file trong src/vin/episodes/ — KHÔNG sửa file này.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {CalculateMetadataFunction} from 'remotion';

import {BODY, C, FPS, HEAD, SFX, VIN, fontCss} from './brand';
import type {VinCard, VinEpisode} from './types';
import {VOICE_DURATIONS} from './voice-durations';

const GAP_SEC = 0.28; // nghỉ giữa 2 thẻ (mẫu gần như không có khoảng lặng)
const OUTRO_SEC = 3.2;
const MIN_CARD_SEC = 2.2;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ─── TIMELINE ────────────────────────────────────────────────────────────────

export const spokenText = (c: VinCard) => (c.say ?? c.text).replace(/\*\*/g, '').replace(/\p{Extended_Pictographic}|\uFE0F/gu, '').trim();
export const episodeLines = (ep: VinEpisode) => [ep.topic, ...ep.cards, ep.ask].map(spokenText);

/** ước lượng khi chưa tạo giọng: ~5 âm tiết/giây */
const estimate = (s: string) => s.split(/\s+/).length / 5 + 0.4;

export const vinTimeline = (ep: VinEpisode) => {
  const lines = episodeLines(ep);
  const real = VOICE_DURATIONS[ep.id];
  const hasVoice = Boolean(real && real.length === lines.length);
  const secs = hasVoice ? real : lines.map(estimate);
  let t = 0;
  const segs = secs.map((s, i) => {
    // thẻ rất ngắn (vd 'Bực mình!') vẫn hiện đủ lâu để kịp đọc
    const len = Math.round((Math.max(s + GAP_SEC, MIN_CARD_SEC) + (i === 0 ? 0.25 : 0)) * FPS);
    const seg = {from: t, len, voiceAt: t + (i === 0 ? Math.round(0.25 * FPS) : 0)};
    t += len;
    return seg;
  });
  const outro = Math.round(OUTRO_SEC * FPS);
  return {segs, outroFrom: t, outro, total: t + outro, hasVoice};
};

// ─── VÙNG AN TOÀN (TikTok là chính) ─────────────────────────────────────────
// Trên 250px: thanh trạng thái + tab For You · Dưới 470px: tên kênh, chú thích, nhạc.
// Phải 180px: cột nút tim/bình luận/chia sẻ + phần bị cắt khi máy màn dài (19,5:9) phóng video kín màn.
// Trái 100px: phần bị cắt hai bên. → MỌI chữ / thẻ / logo nằm trong khung này.
export const SAFE = {top: 250, bottom: 1450, left: 100, right: 900} as const;
const SAFE_W = SAFE.right - SAFE.left;
const STACK_TOP = 400; // dưới hàng nhãn kênh + logo
const STACK_GAP = 40;

type Dims = Record<string, [number, number]>;
export type VinProps = {ep: VinEpisode; dims?: Dims; showSafe?: boolean};

const shotSrc = (epId: string, f: string) => staticFile(`vin/${epId}/${f}`);

/** đo kích thước ảnh chụp màn hình trước khi render để tính tỉ lệ thu nhỏ vừa vùng an toàn */
const loadDims = (src: string) =>
  new Promise<[number, number]>((res) => {
    const i = new Image();
    i.onload = () => res([i.naturalWidth, i.naturalHeight]);
    i.onerror = () => res([4, 3]);
    i.src = src;
  });

export const calcVinMetadata: CalculateMetadataFunction<VinProps> = async ({props}) => {
  const ep = props.ep;
  const files = [ep.topic, ...ep.cards, ep.ask].map((c) => c.shot).filter(Boolean) as string[];
  const dims: Dims = {};
  if (typeof Image !== 'undefined') {
    for (const f of files) dims[f] = await loadDims(shotSrc(ep.id, f));
  }
  return {durationInFrames: vinTimeline(ep).total, props: {...props, dims}};
};

// cỡ chữ thẻ chữ (đã thu theo vùng an toàn rộng 800px)
const textSize = (card: VinCard, topic?: boolean) => {
  const len = card.text.replace(/\*\*/g, '').length + (card.image ? 120 : 0);
  return topic ? 46 : len > 200 ? 38 : 42;
};

/** chiều cao ước tính 1 thẻ (px, chưa thu nhỏ) */
const cardHeight = (card: VinCard, dims: Dims, topic?: boolean) => {
  if (card.shot) {
    const [w, h] = dims[card.shot] ?? [4, 3];
    return ((SAFE_W - 40) * h) / w + 44;
  }
  const size = textSize(card, topic);
  const cpl = (SAFE_W - 96) / (size * 0.53);
  const lines = Math.ceil((card.text.replace(/\*\*/g, '').length * 1.08) / cpl);
  return 88 + 86 + 22 + lines * size * 1.36 + (card.image ? 466 : 0);
};

/** 1 tỉ lệ cố định cho cả tập: thẻ chủ đề + thẻ cao nhất vẫn lọt vùng an toàn */
const fitScale = (ep: VinEpisode, dims: Dims) => {
  const topicH = cardHeight(ep.topic, dims, true);
  const maxReply = Math.max(...[...ep.cards, ep.ask].map((c) => cardHeight(c, dims)));
  return Math.min(1, (SAFE.bottom - STACK_TOP) / (topicH + STACK_GAP + maxReply));
};

// ─── GIẤY XÉ (co giãn theo nội dung, không cần đo kích thước) ───────────────

const tornPoly = (seed: string, inset: number, amp: number, nx = 46, ny = 30) => {
  const j = (k: string) => (inset + random(`${seed}-${k}`) * amp).toFixed(1);
  const p: string[] = [];
  for (let i = 0; i <= nx; i++) p.push(`${((i / nx) * 100).toFixed(2)}% ${j(`t${i}`)}px`);
  for (let i = 1; i <= ny; i++) p.push(`calc(100% - ${j(`r${i}`)}px) ${((i / ny) * 100).toFixed(2)}%`);
  for (let i = nx - 1; i >= 0; i--) p.push(`${((i / nx) * 100).toFixed(2)}% calc(100% - ${j(`b${i}`)}px)`);
  for (let i = ny - 1; i >= 1; i--) p.push(`${j(`l${i}`)}px ${((i / ny) * 100).toFixed(2)}%`);
  return `polygon(${p.join(',')})`;
};

/** Tấm giấy có mép xé: lớp sợi giấy (rim) bên ngoài + lớp giấy màu bên trong */
const TornPaper: React.FC<{
  seed: string;
  paper: string;
  rim?: string;
  pad?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({seed, paper, rim = '#FFFFFF', pad = '40px 46px', style, children}) => (
  <div style={{position: 'relative', filter: 'drop-shadow(0 14px 22px rgba(0,0,0,0.55))', ...style}}>
    <div style={{position: 'absolute', inset: 0, background: rim, clipPath: tornPoly(`${seed}-o`, 0, 10)}} />
    <div style={{position: 'absolute', inset: 0, background: paper, clipPath: tornPoly(`${seed}-i`, 7, 9)}} />
    <div style={{position: 'relative', padding: pad}}>{children}</div>
  </div>
);

/** Nhãn dán xé nghiêng */
const Sticker: React.FC<{text: string; bg: string; ink: string; rot?: number; size?: number; seed: string}> = ({
  text, bg, ink, rot = -3, size = 26, seed,
}) => (
  <div style={{transform: `rotate(${rot}deg)`, display: 'inline-block'}}>
    <TornPaper seed={seed} paper={bg} rim={C.cream} pad={`${size * 0.55}px ${size * 0.95}px`} style={{filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.35))'}}>
      <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, color: ink, letterSpacing: 1.5, whiteSpace: 'nowrap'}}>{text}</span>
    </TornPaper>
  </div>
);

// ─── NỀN LƯỚI CHẠY ĐỎ–ĐEN ─────────────────────────────────────────────────────

const CELL = 108;
const GridBg: React.FC = () => {
  const frame = useCurrentFrame();
  const y = (frame * 1.1) % CELL; // lưới trôi lên đều như mẫu
  const x = (frame * 0.35) % CELL;
  const line = 'rgba(255,214,196,0.17)';
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.black} 0%, #0E0204 38%, #3A0309 68%, ${C.red} 100%)`}}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${line} 2px, transparent 2px), linear-gradient(90deg, ${line} 2px, transparent 2px)`,
          backgroundSize: `${CELL}px ${CELL}px`,
          backgroundPosition: `${-x}px ${-y}px`,
        }}
      />
      {/* quầng đỏ phát sáng phía dưới + vàng rất nhẹ */}
      <AbsoluteFill style={{background: `radial-gradient(120% 55% at 50% 108%, rgba(192,16,31,0.75) 0%, rgba(142,2,13,0.25) 45%, transparent 70%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(60% 25% at 85% 100%, rgba(253,212,0,0.10), transparent 70%)`}} />
      {/* vignette trên tối hẳn như mẫu */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.65) 0%, transparent 22%)'}} />
    </AbsoluteFill>
  );
};

// ─── KHUNG CỐ ĐỊNH ───────────────────────────────────────────────────────────

const Logo: React.FC = () => (
  <Img src={staticFile(VIN.logo)} style={{position: 'absolute', top: SAFE.top + 2, right: 1080 - SAFE.right, width: 118, filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.6))'}} />
);

const Bracket: React.FC<{flip?: boolean}> = ({flip}) => (
  <div
    style={{
      width: 22, height: 30,
      borderTop: flip ? 'none' : `4px solid ${C.yellow}`,
      borderBottom: flip ? `4px solid ${C.yellow}` : 'none',
      borderLeft: flip ? 'none' : `4px solid ${C.yellow}`,
      borderRight: flip ? `4px solid ${C.yellow}` : 'none',
      alignSelf: flip ? 'flex-end' : 'flex-start',
    }}
  />
);

/** nhãn kênh giữa trên, khung góc như mẫu */
const ChannelTag: React.FC = () => (
  <div style={{position: 'absolute', top: SAFE.top + 30, left: SAFE.left, display: 'flex', gap: 12, alignItems: 'center'}}>
    <Bracket />
    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 31, color: C.cream, textShadow: '0 3px 0 rgba(0,0,0,0.6)'}}>
      Vũ Trụ Nhà Vin <span style={{color: C.yellow}}>· {VIN.handle}</span>
    </div>
    <Bracket flip />
  </div>
);

// ─── THẺ BÀI ĐĂNG ────────────────────────────────────────────────────────────

const RichText: React.FC<{text: string}> = ({text}) => (
  <>
    {text.split(/(\*\*.+?\*\*)/g).map((part, i) =>
      part.startsWith('**') ? (
        <span
          key={i}
          style={{
            fontWeight: 800,
            color: C.red,
            background: `linear-gradient(180deg, transparent 58%, ${C.yellow} 58%, ${C.yellow} 92%, transparent 92%)`,
            boxDecorationBreak: 'clone',
            WebkitBoxDecorationBreak: 'clone',
            padding: '0 4px',
          }}
        >
          {part.slice(2, -2)}
        </span>
      ) : (
        <span key={i}>{part}</span>
      ),
    )}
  </>
);

const Avatar: React.FC = () => (
  <div style={{width: 86, height: 86, borderRadius: '50%', background: C.red, border: `4px solid ${C.yellow}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0}}>
    <Img src={staticFile(VIN.logo)} style={{width: 62}} />
  </div>
);

/** Ảnh chụp màn hình giữ nguyên, đặt trong giấy xé trắng (như mẫu đặt nguyên ảnh bài đăng) */
const ShotCard: React.FC<{card: VinCard; seed: string; epId: string; topic?: boolean}> = ({card, seed, epId, topic}) => (
  <div style={{position: 'relative'}}>
    <TornPaper seed={seed} paper="#FFFFFF" rim={C.cream} pad="22px 20px">
      <Img src={shotSrc(epId, card.shot!)} style={{display: 'block', width: '100%'}} />
    </TornPaper>
    {card.tag ? (
      <div style={{position: 'absolute', top: -26, right: 26}}>
        <Sticker text={card.tag} bg={topic ? C.yellow : C.red} ink={topic ? C.red : C.yellow} seed={`${seed}-tag`} rot={topic ? 3 : -3} />
      </div>
    ) : null}
  </div>
);

const PostCard: React.FC<{card: VinCard; date: string; seed: string; topic?: boolean; epId: string; index?: string}> = ({card, date, seed, topic, epId, index}) => {
  if (card.shot) return <ShotCard card={card} seed={seed} epId={epId} topic={topic} />;
  const size = textSize(card, topic);
  return (
    <TornPaper seed={seed} paper={C.cream} rim="#FFFFFF" pad="42px 48px 46px">
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        <Avatar />
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 31, color: C.ink}}>
            Vũ Trụ Nhà Vin <span style={{color: C.redHi}}>●</span>
          </div>
          <div style={{fontFamily: BODY, fontWeight: 500, fontSize: 24, color: C.inkSoft}}>
            {VIN.handle} · {date}
          </div>
        </div>
        {card.tag ? <Sticker text={card.tag} bg={topic ? C.yellow : C.red} ink={topic ? C.red : C.yellow} seed={`${seed}-tag`} rot={topic ? 3 : -3} /> : null}
      </div>
      <div style={{fontFamily: BODY, fontWeight: topic ? 700 : 500, fontSize: size, lineHeight: 1.36, color: C.ink, marginTop: 24}}>
        <RichText text={card.text} />
        {index ? <span style={{fontFamily: BODY, fontWeight: 700, fontSize: 24, color: C.inkSoft, background: '#EEDFC6', borderRadius: 10, padding: '3px 10px', marginLeft: 12, verticalAlign: 'middle'}}>{index}</span> : null}
      </div>
      {card.image ? (
        <TornPaper seed={`${seed}-img`} paper={C.red} rim={C.red} pad="10px" style={{marginTop: 26}}>
          <div style={{position: 'relative', height: 420, overflow: 'hidden'}}>
            <Img src={staticFile(`vin/${epId}/${card.image}`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            {card.credit ? (
              <div style={{position: 'absolute', top: 10, right: 12, fontFamily: BODY, fontSize: 20, color: '#fff', background: 'rgba(0,0,0,0.45)', padding: '3px 10px', borderRadius: 8}}>{card.credit}</div>
            ) : null}
          </div>
        </TornPaper>
      ) : null}
    </TornPaper>
  );
};

/** thẻ bật vào (spring) khi segment bắt đầu */
const Pop: React.FC<{at: number; children: React.ReactNode; from?: 'down' | 'up'}> = ({at, children, from = 'down'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - at, fps, config: {damping: 15, stiffness: 190}});
  const dy = (1 - s) * (from === 'down' ? 70 : -70);
  return (
    <div style={{opacity: interpolate(frame - at, [0, 5], [0, 1], clamp), transform: `translateY(${dy}px) scale(${0.9 + 0.1 * s}) rotate(${(1 - s) * -2}deg)`}}>
      {children}
    </div>
  );
};

const SfxAt: React.FC<{name: keyof typeof SFX; at: number; volume?: number}> = ({name, at, volume = 0.5}) => (
  <Sequence from={Math.max(0, at)} durationInFrames={2 * FPS} layout="none">
    <Audio src={staticFile(SFX[name])} volume={volume} />
  </Sequence>
);

// ─── OUTRO ───────────────────────────────────────────────────────────────────

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - 2, fps, config: {damping: 11, stiffness: 140}});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingLeft: SAFE.left, paddingRight: 1080 - SAFE.right, paddingTop: SAFE.top, paddingBottom: 1920 - SAFE.bottom}}>
      <AbsoluteFill style={{background: `radial-gradient(50% 30% at 46% 45%, rgba(253,212,0,${0.22 * s}), transparent 70%)`}} />
      <Img src={staticFile(VIN.logo)} style={{width: 440, marginTop: -40, transform: `scale(${0.4 + 0.6 * s}) rotate(${(1 - s) * -12}deg)`, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,0.7))'}} />
      <Pop at={16}>
        <div style={{marginTop: 56}}>
          <Sticker text={VIN.cta} bg={C.yellow} ink={C.red} size={36} seed="outro-cta" rot={-2} />
        </div>
      </Pop>
      <Pop at={24}>
        <div style={{marginTop: 34, fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.cream, textShadow: '0 3px 0 rgba(0,0,0,0.6)'}}>{VIN.handle}</div>
      </Pop>
    </AbsoluteFill>
  );
};

// ─── REEL ────────────────────────────────────────────────────────────────────

export const VinReel: React.FC<VinProps> = ({ep, dims = {}, showSafe}) => {
  const frame = useCurrentFrame();
  const tl = vinTimeline(ep);
  const k = fitScale(ep, dims);
  const replies = [...ep.cards, ep.ask];
  const n = ep.cards.length;
  const inOutro = frame >= tl.outroFrom;
  // thẻ đang hiện: segment hiện tại (0 = chỉ có chủ đề)
  const cur = tl.segs.findIndex((s) => frame >= s.from && frame < s.from + s.len);
  const exit = interpolate(frame, [tl.outroFrom - 2, tl.outroFrom + 8], [0, 1], clamp);
  const bed = ep.musicVolume ?? VIN.musicVolume;
  const musicVol = (f: number) =>
    interpolate(f, [0, 8, tl.outroFrom, tl.outroFrom + 10, tl.total - 18, tl.total], [0, bed, bed, Math.min(0.45, bed * 2.2), Math.min(0.45, bed * 2.2), 0], clamp);

  return (
    <AbsoluteFill style={{background: C.black}}>
      <style>{fontCss()}</style>
      <GridBg />

      {/* ── thân bài: thẻ chủ đề ghim + thẻ trả lời ── */}
      {!inOutro || exit < 1 ? (
        <div
          style={{
            position: 'absolute', top: STACK_TOP, left: SAFE.left, width: SAFE_W,
            display: 'flex', flexDirection: 'column', gap: STACK_GAP,
            opacity: 1 - exit, transformOrigin: '50% 0', transform: `translateY(${-exit * 80}px) scale(${k})`,
          }}
        >
          <Pop at={2}>
            <PostCard card={ep.topic} date={ep.date} seed={`${ep.id}-topic`} topic epId={ep.id} />
          </Pop>
          {cur >= 1 || inOutro ? (
            <Pop key={cur} at={inOutro ? 0 : tl.segs[cur].from}>
              {(() => {
                const k = inOutro ? replies.length - 1 : cur - 1;
                const c = replies[k];
                return <PostCard card={c} date={ep.date} seed={`${ep.id}-c${k}`} epId={ep.id} index={k < n ? `${k + 1}/${n}` : undefined} />;
              })()}
            </Pop>
          ) : null}
        </div>
      ) : null}

      {inOutro ? (
        <Sequence from={tl.outroFrom}>
          <Outro />
        </Sequence>
      ) : null}

      {!inOutro ? <Logo /> : null}
      {!inOutro ? <ChannelTag /> : null}

      {showSafe ? (
        <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top, width: SAFE_W, height: SAFE.bottom - SAFE.top, outline: '4px dashed #22D3EE'}} />
      ) : null}

      {/* ── âm thanh ── */}
      {ep.music === '' ? null : <Audio src={staticFile(ep.music ?? VIN.music)} volume={musicVol} loop />}
      {tl.hasVoice
        ? tl.segs.map((s, i) => (
            <Sequence key={i} from={s.voiceAt} durationInFrames={s.len + FPS} layout="none">
              <Audio src={staticFile(`vin/${ep.id}/line-${String(i).padStart(2, '0')}.wav`)} />
            </Sequence>
          ))
        : null}
      <SfxAt name="tear" at={2} volume={0.45} />
      {tl.segs.slice(1).map((s, i) => (
        <SfxAt key={i} name="tear" at={s.from} volume={0.4} />
      ))}
      <SfxAt name="whoosh" at={tl.outroFrom} volume={0.5} />
      <SfxAt name="impact" at={tl.outroFrom + 8} volume={0.5} />
      <SfxAt name="pop" at={tl.outroFrom + 16} volume={0.5} />
      <SfxAt name="ding" at={tl.outroFrom + 30} volume={0.45} />
    </AbsoluteFill>
  );
};
