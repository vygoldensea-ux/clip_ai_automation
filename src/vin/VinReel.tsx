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
import type {VinCard, VinEpisode, VinReactKind} from './types';
import {VOICE_DURATIONS} from './voice-durations';

const GAP_SEC = 0.28; // nghỉ giữa 2 thẻ (mẫu gần như không có khoảng lặng)
const OUTRO_SEC = 3.2;
const MIN_CARD_SEC = 2.2;
const REACT_HOLD = 0.9; // thẻ có sticker phản ứng: giữ thêm chút sau câu để kịp "thấm" miếng hài
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ─── TIMELINE ────────────────────────────────────────────────────────────────

export const spokenText = (c: VinCard) => (c.say ?? c.text).replace(/\*\*/g, '').replace(/\p{Extended_Pictographic}|\uFE0F/gu, '').trim();
export const episodeLines = (ep: VinEpisode) => [ep.topic, ...ep.cards, ep.ask].map(spokenText);
/** giọng từng thẻ ('' = giọng kênh) — scripts/vin-voice.py đọc */
export const episodeVoices = (ep: VinEpisode) => [ep.topic, ...ep.cards, ep.ask].map((c) => c.voice ?? '');

/** ước lượng khi chưa tạo giọng: ~5 âm tiết/giây */
const estimate = (s: string) => s.split(/\s+/).length / 5 + 0.4;

export const vinTimeline = (ep: VinEpisode) => {
  const lines = episodeLines(ep);
  const real = VOICE_DURATIONS[ep.id];
  const hasVoice = Boolean(real && real.length === lines.length);
  const secs = hasVoice ? real : lines.map(estimate);
  const all = [ep.topic, ...ep.cards, ep.ask];
  let t = 0;
  const segs = secs.map((s, i) => {
    const react = all[i].react;
    // thẻ rất ngắn (vd 'Bực mình!') vẫn hiện đủ lâu để kịp đọc
    const len = Math.round((Math.max(s + GAP_SEC + (react ? REACT_HOLD : 0), MIN_CARD_SEC) + (i === 0 ? 0.25 : 0)) * FPS);
    const voiceAt = t + (i === 0 ? Math.round(0.25 * FPS) : 0);
    // sticker bật đúng lúc câu vừa dứt (hoặc theo react.at)
    const reactAt = react ? (react.at !== undefined ? t + Math.round(react.at * FPS) : voiceAt + Math.round(Math.max(0.3, s - 0.15) * FPS)) : -1;
    const seg = {from: t, len, voiceAt, reactAt};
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
  const all = [ep.topic, ...ep.cards, ep.ask];
  const files = [...all.map((c) => c.shot), ...all.map((c) => c.react?.image)].filter(Boolean) as string[];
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

/** ảnh thẻ chủ đề cao quá (meme vuông…) → thu hẹp cho thẻ trả lời còn chỗ */
const TOPIC_MAX_IMG_H = 340; // chừa chỗ dưới bình luận cho meme phản ứng to
const shotWidth = (card: VinCard, dims: Dims, topic?: boolean) => {
  const [w, h] = dims[card.shot!] ?? [4, 3];
  const full = SAFE_W - 40;
  return topic ? Math.min(full, (TOPIC_MAX_IMG_H * w) / h) : full;
};

/** chiều cao ước tính 1 thẻ (px, chưa thu nhỏ) */
const cardHeight = (card: VinCard, dims: Dims, topic?: boolean) => {
  if (card.shot) {
    const [w, h] = dims[card.shot] ?? [4, 3];
    return (shotWidth(card, dims, topic) * h) / w + 44;
  }
  const size = textSize(card, topic);
  const cpl = (SAFE_W - 96) / (size * 0.53);
  const lines = Math.ceil((card.text.replace(/\*\*/g, '').length * 1.08) / cpl);
  return 88 + 86 + 22 + lines * size * 1.36 + (card.image ? 466 : 0);
};

/** thẻ trả lời đầu nhóm đang hiện (các thẻ `keep` xếp chồng dưới thẻ trước) */
const groupStart = (replies: VinCard[], k: number) => {
  let g = k;
  while (g > 0 && replies[g].keep) g--;
  return g;
};

/** chiều cao (chưa thu nhỏ) của các thẻ trả lời g..k đang xếp chồng */
const stackHeight = (replies: VinCard[], g: number, k: number, dims: Dims) =>
  replies.slice(g, k + 1).reduce((a, c) => a + cardHeight(c, dims), 0) + (k - g) * STACK_GAP;

/** 1 tỉ lệ cố định cho cả tập: thẻ chủ đề + nhóm thẻ cao nhất vẫn lọt vùng an toàn */
const fitScale = (ep: VinEpisode, dims: Dims) => {
  const topicH = cardHeight(ep.topic, dims, true);
  const replies = [...ep.cards, ep.ask];
  const maxReply = Math.max(...replies.map((_, k) => stackHeight(replies, groupStart(replies, k), k, dims)));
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
const ShotCard: React.FC<{card: VinCard; seed: string; epId: string; topic?: boolean; width?: number}> = ({card, seed, epId, topic, width}) => (
  <div style={{position: 'relative', width: width ? width + 40 : undefined, alignSelf: 'center', margin: width ? '0 auto' : undefined}}>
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

const PostCard: React.FC<{card: VinCard; date: string; seed: string; topic?: boolean; epId: string; index?: string; width?: number}> = ({card, date, seed, topic, epId, index, width}) => {
  if (card.shot) return <ShotCard card={card} seed={seed} epId={epId} topic={topic} width={width} />;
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

const SfxAt: React.FC<{name: keyof typeof SFX; at: number; volume?: number; dur?: number}> = ({name, at, volume = 0.5, dur = 2}) => (
  <Sequence from={Math.max(0, at)} durationInFrames={dur * FPS} layout="none">
    <Audio src={staticFile(SFX[name])} volume={volume} />
  </Sequence>
);

// ─── STICKER PHẢN ỨNG (mặt cảm xúc tự vẽ, màu kênh) ─────────────────────────

const INK = C.ink;
const eye = (cx: number, cy: number, r = 13) => <ellipse cx={cx} cy={cy} rx={r * 0.8} ry={r} fill={INK} />;
const squint = (cx: number, cy: number, flip = 1) => (
  <path d={`M${cx - 18 * flip} ${cy - 12} L${cx + 14 * flip} ${cy} L${cx - 18 * flip} ${cy + 12}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);
const tear = (x: number, y: number, h = 60) => (
  <path d={`M${x} ${y} q-16 ${h * 0.55} 0 ${h} q16 ${-h * 0.45} 0 ${-h}z`} fill="#5EC8FF" stroke={INK} strokeWidth={4} />
);
const heart = (cx: number, cy: number) => (
  <path d={`M${cx} ${cy + 20} C${cx - 36} ${cy - 4} ${cx - 22} ${cy - 30} ${cx} ${cy - 12} C${cx + 22} ${cy - 30} ${cx + 36} ${cy - 4} ${cx} ${cy + 20}z`} fill={C.redHi} stroke={INK} strokeWidth={4} />
);

const FACE: Record<VinReactKind, React.ReactNode> = {
  // cười chảy nước mắt: mắt > <, miệng há to, 2 giọt nước mắt văng
  cuoi: (
    <>
      {squint(68, 84)}
      {squint(132, 84, -1)}
      <path d="M50 112 Q100 112 150 112 Q146 170 100 172 Q54 170 50 112z" fill={INK} />
      <path d="M72 150 Q100 136 128 150 Q116 170 100 171 Q84 170 72 150z" fill={C.redHi} />
      <g transform="rotate(-40 30 96)">{tear(30, 80, 46)}</g>
      <g transform="rotate(40 170 96)">{tear(170, 80, 46)}</g>
    </>
  ),
  // khóc tu tu: mắt nhắm cong, 2 dòng nước mắt, miệng méo
  khoc: (
    <>
      <path d="M48 84 Q68 70 88 84" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M112 84 Q132 70 152 84" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <rect x={56} y={92} width={22} height={86} rx={11} fill="#5EC8FF" stroke={INK} strokeWidth={4} />
      <rect x={122} y={92} width={22} height={86} rx={11} fill="#5EC8FF" stroke={INK} strokeWidth={4} />
      <path d="M78 150 Q100 118 122 150 Q100 140 78 150z" fill={INK} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    </>
  ),
  // sốc: mắt tròn to, lông mày vọt, miệng chữ O
  soc: (
    <>
      <path d="M46 56 Q66 40 86 52 M114 52 Q134 40 154 56" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={68} cy={88} r={20} fill="#fff" stroke={INK} strokeWidth={6} />
      <circle cx={132} cy={88} r={20} fill="#fff" stroke={INK} strokeWidth={6} />
      <circle cx={68} cy={90} r={8} fill={INK} />
      <circle cx={132} cy={90} r={8} fill={INK} />
      <ellipse cx={100} cy={146} rx={20} ry={26} fill={INK} />
    </>
  ),
  // liếc ngang: mí mắt nửa, con ngươi dồn sang phải, miệng nhếch
  liec: (
    <>
      <path d="M44 86 h46 M110 86 h46" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M46 88 Q67 112 88 88z M112 88 Q133 112 154 88z" fill="#fff" stroke={INK} strokeWidth={5} />
      <circle cx={80} cy={95} r={8} fill={INK} />
      <circle cx={146} cy={95} r={8} fill={INK} />
      <path d="M78 146 Q112 148 134 132" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
    </>
  ),
  // mắt tim, cười tươi
  tim: (
    <>
      {heart(68, 86)}
      {heart(132, 86)}
      <path d="M56 122 Q100 178 144 122z" fill={INK} />
    </>
  ),
  // mắt tiền, lưỡi thè
  tien: (
    <>
      <text x={68} y={104} textAnchor="middle" fontFamily="Goldman, sans-serif" fontWeight={700} fontSize={52} fill="#1E8A3A" stroke={INK} strokeWidth={2}>$</text>
      <text x={132} y={104} textAnchor="middle" fontFamily="Goldman, sans-serif" fontWeight={700} fontSize={52} fill="#1E8A3A" stroke={INK} strokeWidth={2}>$</text>
      <path d="M58 128 Q100 160 142 128" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M86 140 Q86 178 104 176 Q120 174 116 142z" fill={C.redHi} stroke={INK} strokeWidth={5} />
    </>
  ),
  // gật gù "chuẩn": mắt cười cong, má hồng, miệng cười
  gat: (
    <>
      <path d="M48 92 Q68 70 88 92" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M112 92 Q132 70 152 92" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <ellipse cx={48} cy={122} rx={16} ry={10} fill="#FF8A8A" opacity={0.8} />
      <ellipse cx={152} cy={122} rx={16} ry={10} fill="#FF8A8A" opacity={0.8} />
      <path d="M64 128 Q100 166 136 128" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
    </>
  ),
  // nhướng mày nghi ngờ
  nghi: (
    <>
      <path d="M46 62 Q66 46 88 58" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M112 74 h40" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {eye(68, 92, 14)}
      {eye(132, 94, 11)}
      <path d="M72 146 h40 q14 0 20 -8" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
    </>
  ),
};

/** tiếng mặc định theo kiểu mặt (đổi bằng react.sfx — chỉ khi thật cần) */
const REACT_SFX: Record<VinReactKind, keyof typeof SFX> = {
  cuoi: 'cheering', khoc: 'crying', soc: 'shocked', liec: 'quack', tim: 'cheering', tien: 'cheering', gat: 'boing', nghi: 'quack',
};

/** mặt cảm xúc (hoặc ảnh meme) + nhãn chữ xé, bật lò xo rồi lắc lư */
const ReactSticker: React.FC<{kind?: VinReactKind; image?: string; text?: string; at: number; seed: string; size?: number; maxH?: number}> = ({kind = 'cuoi', image, text, at, seed, size = 220, maxH}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame - at;
  if (t < 0) return null;
  const s = spring({frame: t, fps, config: {damping: 8, stiffness: 220, mass: 0.7}});
  const wob = Math.sin(t * 0.55) * 9 * Math.exp(-t / 22) + Math.sin(t * 0.12) * 3;
  const sc = s * (1 + 0.03 * Math.sin(t * 0.3));
  const side = random(seed) > 0.5 ? 1 : -1;
  return (
    <div style={{width: size, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${sc}) rotate(${image ? side * 2.5 + wob * 0.4 : side * 8 + wob}deg)`, transformOrigin: '50% 60%'}}>
      {image ? (
        <TornPaper seed={`${seed}-img`} paper="#FFFFFF" rim={C.cream} pad="12px" style={{width: '100%'}}>
          <Img src={image} style={{display: 'block', width: '100%', maxHeight: maxH || size * 1.05, objectFit: 'cover'}} />
        </TornPaper>
      ) : (
        <svg viewBox="0 0 200 200" width={size} height={size} style={{filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.55))', overflow: 'visible'}}>
          <circle cx={100} cy={100} r={92} fill={C.cream} />
          <circle cx={100} cy={100} r={84} fill={C.yellow} stroke={C.red} strokeWidth={8} />
          <ellipse cx={74} cy={46} rx={26} ry={12} fill="#fff" opacity={0.45} transform="rotate(-25 74 46)" />
          {FACE[kind]}
        </svg>
      )}
      {text ? (
        <div style={{marginTop: -26, transform: `scale(${interpolate(t, [4, 12], [0.3, 1], clamp)})`, opacity: interpolate(t, [4, 8], [0, 1], clamp)}}>
          <Sticker text={text} bg={C.red} ink={C.yellow} size={34} seed={`${seed}-txt`} rot={side * -5} />
        </div>
      ) : null}
    </div>
  );
};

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
  // nhóm thẻ trả lời đang hiện + sticker phản ứng của thẻ hiện tại
  const kNow = inOutro ? replies.length - 1 : cur - 1;
  const g = kNow >= 0 ? groupStart(replies, kNow) : 0;
  const topicH = cardHeight(ep.topic, dims, true);
  const segNow = kNow >= 0 ? tl.segs[kNow + 1] : undefined;
  const reactNow = !inOutro && kNow >= 0 ? replies[kNow].react : undefined;
  const reactAt = reactNow && segNow ? segNow.reactAt : -1;
  const sinceReact = frame - reactAt;
  // rung màn nhẹ đúng lúc sticker bật
  const shake = reactNow && sinceReact >= 0 && sinceReact < 12 ? Math.sin(sinceReact * 2.6) * 9 * (1 - sinceReact / 12) : 0;
  const stackBottom = STACK_TOP + k * (topicH + STACK_GAP + (kNow >= 0 ? stackHeight(replies, g, kNow, dims) : 0));
  // sticker đè nhẹ mép dưới thẻ (vùng nút Trả lời/Thích) — không che chữ bình luận; thẻ quá cao thì đè góc ảnh
  const REACT_SIZE = reactNow?.image ? 330 : 250; // ảnh meme to hơn mặt vẽ cho rõ
  let reactTop = Math.min(stackBottom - 70, SAFE.bottom - REACT_SIZE - 56);
  let reactW = REACT_SIZE;
  let reactLeft = SAFE.right - REACT_SIZE + 6;
  let memeMaxH = 0;
  if (reactNow?.image) {
    // meme: đặt DƯỚI bình luận, phóng to lấp hết chỗ trống tới đáy vùng an toàn, căn giữa
    const [iw, ih] = dims[reactNow.image] ?? [1, 1];
    reactTop = stackBottom + 6;
    memeMaxH = Math.max(160, SAFE.bottom - reactTop - 24 - 52); // trừ viền giấy + phần nhãn chữ thò xuống
    reactW = Math.min(SAFE_W - 40, (memeMaxH * iw) / ih) + 24;
    reactLeft = SAFE.left + (SAFE_W - reactW) / 2;
  }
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
            opacity: 1 - exit, transformOrigin: '50% 0', transform: `translate(${shake}px, ${-exit * 80 + shake * 0.4}px) scale(${k})`,
          }}
        >
          <Pop at={2}>
            <PostCard card={ep.topic} date={ep.date} seed={`${ep.id}-topic`} topic epId={ep.id} width={ep.topic.shot && shotWidth(ep.topic, dims, true) < SAFE_W - 40 ? shotWidth(ep.topic, dims, true) : undefined} />
          </Pop>
          {kNow >= 0
            ? replies.slice(g, kNow + 1).map((c, i) => {
                const j = g + i;
                return (
                  <Pop key={j} at={inOutro && j === kNow ? 0 : tl.segs[j + 1].from}>
                    <PostCard card={c} date={ep.date} seed={`${ep.id}-c${j}`} epId={ep.id} index={j < n ? `${j + 1}/${n}` : undefined} />
                  </Pop>
                );
              })
            : null}
        </div>
      ) : null}

      {inOutro ? (
        <Sequence from={tl.outroFrom}>
          <Outro />
        </Sequence>
      ) : null}

      {reactNow ? (
        <div key={`r${kNow}`} style={{position: 'absolute', top: reactTop, left: reactLeft, width: reactW}}>
          <ReactSticker kind={reactNow.kind} image={reactNow.image ? shotSrc(ep.id, reactNow.image) : undefined} text={reactNow.text} at={reactAt} seed={`${ep.id}-r${kNow}`} size={reactW} maxH={memeMaxH} />
        </div>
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
      {/* thẻ xuất hiện KHÔNG có tiếng (kênh yêu cầu) — chỉ sticker phản ứng + màn kết có hiệu ứng */}
      {replies.map((c, j) =>
        c.react ? <SfxAt key={`rs${j}`} name={c.react.sfx ?? (c.react.image ? 'quack' : REACT_SFX[c.react.kind ?? 'cuoi'])} at={tl.segs[j + 1].reactAt} volume={c.react.volume ?? 0.7} dur={5} /> : null,
      )}
      <SfxAt name="whoosh" at={tl.outroFrom} volume={0.5} />
      <SfxAt name="impact" at={tl.outroFrom + 8} volume={0.5} />
      <SfxAt name="pop" at={tl.outroFrom + 16} volume={0.5} />
      <SfxAt name="ding" at={tl.outroFrom + 30} volume={0.45} />
    </AbsoluteFill>
  );
};
