/**
 * Bản đồ VECTOR Việt Nam cho mở đầu zoom (hookMap) — dữ liệu sinh bởi `python3 scripts/bds-vnmap.py`.
 * Vẽ bằng SVG, camera = viewBox theo toạ độ Web Mercator (km) → zoom từ cả nước xuống cấp phường vẫn sắc nét.
 * Luôn thể hiện quần đảo Hoàng Sa, Trường Sa (Việt Nam).
 * Không dùng filter / drop-shadow / mask trên lớp lớn (Chrome render đa luồng bị lặp ô).
 */
import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

import {COLOR, FONT} from './brand';
import {clamp} from './parts';
import {VN_MAP} from './maps/vn-map';

const R = 6371;
/** [kinh độ, vĩ độ] → toạ độ Mercator km (khớp scripts/bds-vnmap.py) */
export const project = ([lon, lat]: [number, number]): [number, number] => [
  (R * lon * Math.PI) / 180,
  -R * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)),
];

const W = 1080;
const H = 1920;

/** Khung nhìn: tâm (Mercator km) + bề ngang (km) */
export type MapView = {c: [number, number]; span: number};

/** Toạ độ màn hình (px) của 1 điểm [lon, lat] trong khung nhìn */
export const toScreen = (view: MapView, ll: [number, number]): [number, number] => {
  const [x, y] = project(ll);
  const k = W / view.span;
  return [W / 2 + (x - view.c[0]) * k, H / 2 + (y - view.c[1]) * k];
};

/** Lưới kinh vĩ mờ (mỗi 2°) */
const graticule = (() => {
  let d = '';
  for (let lon = 96; lon <= 124; lon += 2) {
    const [x, y1] = project([lon, 0]);
    const [, y2] = project([lon, 28]);
    d += `M${x.toFixed(1)} ${y1.toFixed(1)}L${x.toFixed(1)} ${y2.toFixed(1)}`;
  }
  for (let lat = 0; lat <= 28; lat += 2) {
    const [x1, y] = project([96, lat]);
    const [x2] = project([124, lat]);
    d += `M${x1.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
})();

const NS = 'non-scaling-stroke' as const;

/** Lớp hình (không đổi giữa các khung) — memo để mỗi khung chỉ đổi viewBox */
const Shapes: React.FC = React.memo(() => (
  <>
    <path d={graticule} fill="none" stroke="#FFFFFF" strokeOpacity={0.06} strokeWidth={1.5} vectorEffect={NS} />
    {VN_MAP.neighbors.map((s) => (
      <path key={`n-${s.name}`} d={s.d} fill="#1A1A1A" stroke="#3A3A3A" strokeWidth={1.2} vectorEffect={NS} />
    ))}
    {VN_MAP.provinces.map((s) => (
      <path
        key={`p-${s.name}`}
        d={s.d}
        fill={s.hcm ? undefined : '#2C2C2C'}
        style={s.hcm ? {fill: 'var(--hcm)'} : undefined}
        stroke={s.hcm ? COLOR.gold : '#585858'}
        strokeWidth={s.hcm ? 1.6 : 1}
        vectorEffect={NS}
      />
    ))}
    {VN_MAP.districts.map((s, i) => (
      <path
        key={`d-${i}`}
        d={s.d}
        fill={s.hcm ? undefined : '#2C2C2C'}
        style={s.hcm ? {fill: 'var(--hcm)'} : undefined}
        stroke={s.hcm ? 'rgba(242,194,48,0.65)' : '#585858'}
        strokeWidth={1}
        vectorEffect={NS}
      />
    ))}
    {/* đảo xa bờ: đảo rất nhỏ → nét không co giãn để vẫn thấy chấm vàng khi nhìn cả nước */}
    <path d={VN_MAP.islands} fill={COLOR.goldGlow} stroke={COLOR.goldGlow} strokeWidth={3} strokeLinejoin="round" vectorEffect={NS} />
  </>
));
Shapes.displayName = 'Shapes';

type MapLabel = {text: string; ll: [number, number]; kind: 'country' | 'sea' | 'islands' | 'city'; align?: 'left' | 'right' | 'center'};

/** Nhãn khi nhìn cả nước (mờ dần khi zoom sâu) */
const LABELS: MapLabel[] = [
  {text: 'TRUNG QUỐC', ll: [106.2, 23.6], kind: 'country'},
  {text: 'LÀO', ll: [103.2, 18.4], kind: 'country'},
  {text: 'CAMPUCHIA', ll: [104.6, 12.9], kind: 'country'},
  {text: 'BIỂN ĐÔNG', ll: [112.6, 14.3], kind: 'sea'},
  {text: 'QĐ. HOÀNG SA', ll: [111.4, 17.35], kind: 'islands'},
  {text: 'QĐ. TRƯỜNG SA', ll: [112.6, 9.0], kind: 'islands', align: 'right'},
  {text: 'HÀ NỘI', ll: [105.85, 21.03], kind: 'city'},
];

const LABEL_STYLE: Record<MapLabel['kind'], React.CSSProperties> = {
  country: {fontSize: 30, color: '#8A8A8A', letterSpacing: 6},
  sea: {fontSize: 30, color: '#6F6F6F', letterSpacing: 10, fontStyle: 'italic'},
  islands: {fontSize: 26, color: COLOR.goldGlow, letterSpacing: 2},
  city: {fontSize: 28, color: COLOR.white, letterSpacing: 2},
};

export const VectorMap: React.FC<{view: MapView}> = ({view}) => {
  const h = (view.span * H) / W;
  const vb = `${view.c[0] - view.span / 2} ${view.c[1] - h / 2} ${view.span} ${h}`;
  // nhãn cả nước chỉ hiện khi nhìn rộng
  const labelOp = interpolate(Math.log(view.span), [Math.log(900), Math.log(1500)], [0, 1], clamp);
  // viền quốc gia là bản giản lược (≈300 m) → tắt dần khi zoom sâu; vùng TP.HCM vàng nhạt dần để nhìn rõ bờ biển
  const outlineOp = interpolate(Math.log(view.span), [Math.log(60), Math.log(250)], [0, 1], clamp);
  const hcm = interpolate(Math.log(view.span), [Math.log(8), Math.log(120)], [0.12, 0.3], clamp);
  const shapes = useMemo(() => <Shapes />, []);
  return (
    <AbsoluteFill style={{background: COLOR.black}}>
      <svg width={W} height={H} viewBox={vb} style={{position: 'absolute', inset: 0, ['--hcm' as string]: `rgba(242,194,48,${hcm})`}}>
        {shapes}
        {outlineOp > 0 ? (
          <g opacity={outlineOp}>
            {/* viền quốc gia: quầng vàng mờ + nét vàng (không dùng filter) */}
            <path d={VN_MAP.outline} fill="none" stroke={COLOR.gold} strokeOpacity={0.22} strokeWidth={9} strokeLinejoin="round" vectorEffect={NS} />
            <path d={VN_MAP.outline} fill="none" stroke={COLOR.goldGlow} strokeWidth={2.6} strokeLinejoin="round" vectorEffect={NS} />
          </g>
        ) : null}
      </svg>
      {labelOp > 0
        ? LABELS.map((l) => {
            const [x, y] = toScreen(view, l.ll);
            const align = l.align ?? 'center';
            const tx = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0';
            return (
              <div
                key={l.text}
                style={{
                  position: 'absolute',
                  left: x,
                  top: y,
                  transform: `translate(${tx}, -50%)`,
                  fontFamily: FONT,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  opacity: labelOp,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  ...LABEL_STYLE[l.kind],
                }}
              >
                {l.kind === 'city' ? <div style={{width: 14, height: 14, borderRadius: '50%', background: COLOR.white}} /> : null}
                {l.text}
              </div>
            );
          })
        : null}
    </AbsoluteFill>
  );
};
