/**
 * Nhận diện kênh Vũ Trụ Bất Động Sản (Golden Sea Studio).
 * Logo (12/2026): VINIVERS — dải ruy băng vàng hình chữ "V" + chữ "VINIVERS" kem vân cũ.
 *   Trong video dùng bản NỀN TRONG SUỐT: public/bds/brand/logo-vinivers.png (BRAND.logoImg).
 *   Ảnh gốc nền đỏ (avatar kênh): public/bds/brand/logo.png (= logo-vinivers-ref.jpg).
 * Tông ĐEN – TRẮNG – VÀNG (12/2026): nền đen liền, ảnh tràn sát mép, cạnh thẳng (không còn giấy xé), nhấn vàng.
 * Font: Goldman (Google Fonts, OFL) — hỗ trợ đủ dấu tiếng Việt.
 * Đổi màu / tên / handle ở ĐÂY — mọi tập tự cập nhật theo.
 */
import {staticFile} from 'remotion';
import type {Series} from './types';

export const BRAND = {
  name: 'VŨ TRỤ BĐS', // bản rút gọn cho logo góc màn hình
  full: 'VŨ TRỤ BẤT ĐỘNG SẢN',
  studio: 'GOLDEN SEA STUDIO',
  /** Logo Vinivers nền trong suốt (tách nền từ logo-vinivers-ref.jpg) */
  logoImg: 'bds/brand/logo-vinivers.png',
  /** Bản chữ VINIVERS đen — dùng trên nền sáng (Phân tích), không cần ô nền */
  logoImgDark: 'bds/brand/logo-vinivers-dark.png',
  handle: '@vutrubatdongsan', // TODO: chốt handle thật
  cta: 'THEO DÕI ĐỂ KHÔNG LỠ TIN NHÀ ĐẤT',
  /** Nhạc nền mặc định của kênh (tạo bằng scripts/gen-bds-audio.py) — tập có thể ghi đè bằng `music`.
   *  soft-bed = piano/pad êm 117 BPM (học không khí video mẫu 28News); news-bed = bản tin có trống 112 BPM */
  music: 'bds/music/soft-bed.mp3',
  /** Âm lượng nhạc dưới giọng đọc — 0.16 ≈ thấp hơn giọng ~15 dB (video mẫu: 11–19 dB) */
  musicUnderVoice: 0.16,
};

/** Hiệu ứng âm thanh (tạo bằng scripts/gen-bds-audio.py — kênh sở hữu 100%) */
export const SFX = {
  whoosh: 'bds/sfx/whoosh.wav',
  impact: 'bds/sfx/impact.wav',
  pop: 'bds/sfx/pop.wav',
  tear: 'bds/sfx/tear.wav',
  ding: 'bds/sfx/ding.wav',
} as const;

/**
 * Bảng màu (12/2026): ĐEN – TRẮNG – VÀNG cho cả kênh. Không còn giấy xé.
 * Vàng lấy theo ruy băng chữ "V" của logo VINIVERS.
 */
/**
 * Safe zone TikTok trên khung 1080×1920 (Reels/Shorts rộng hơn → vừa luôn):
 * trên 250px · dưới 450px · phải 140px từ y=370 (cột icon) · trái 60px.
 * Mọi chữ, số, logo, nhãn phải nằm trong x 60–940, y 250–1470. Kiểm tra: scripts/bds-safezone.py
 */
export const SAFE = {top: 250, bottom: 450, left: 60, right: 140, iconTop: 370} as const;
/** y cuối cùng chữ được phép chạm tới (1920 − 450) */
export const SAFE_Y = 1920 - SAFE.bottom;
/** bề rộng vùng an toàn (1080 − 60 − 140) */
export const SAFE_W = 1080 - SAFE.left - SAFE.right;

export const COLOR = {
  black: '#0A0A0A', // nền chính
  panel: '#151515', // khối nền phụ
  line: '#2A2A2A', // đường kẻ mảnh trên nền đen
  gold: '#F2C230', // vàng nhấn (logo V)
  goldDeep: '#C8971C', // vàng đậm (viền, bóng)
  goldGlow: '#FFD866', // vàng sáng (nét 3D phát sáng)
  white: '#FFFFFF',
  grey: '#BDBDBD',
  paperLight: '#F1F1EF', // nền sáng mạch Phân tích
  highlight: '#FFE033', // dải highlight vàng (mạch Phân tích)
};

/** Theme cho từng mạch nội dung — cùng tông đen/trắng/vàng, khác nhau ở nhãn series */
export type Theme = {
  tag: string;
  bg: string; // nền
  ink: string; // chữ trên nền
  accent: string; // màu nhấn (đường kẻ, dòng tiêu đề cuối, nhãn thẻ số liệu)
  labelBg: string; // nhãn series
  labelInk: string;
  labelBorder: string;
  valueBg: string; // ô giá trị thẻ số liệu
  valueInk: string;
};

export const SERIES: Record<Series, Theme> = {
  // Tin nóng (12/2026): cùng bộ edit kinetic nền sáng như Phân tích — nhãn trắng viền đen để phân biệt
  news: {tag: 'TIN NÓNG BĐS', bg: COLOR.paperLight, ink: COLOR.black, accent: COLOR.highlight, labelBg: COLOR.white, labelInk: COLOR.black, labelBorder: COLOR.black, valueBg: COLOR.black, valueInk: COLOR.white},
  // Phân tích: NỀN SÁNG (giấy trắng xám + lưới), chữ đen, highlight vàng — theo video mẫu kinetic typography
  analysis: {tag: 'PHÂN TÍCH NHÀ Ở', bg: COLOR.paperLight, ink: COLOR.black, accent: COLOR.highlight, labelBg: COLOR.black, labelInk: COLOR.highlight, labelBorder: COLOR.black, valueBg: COLOR.black, valueInk: COLOR.white},
  celeb: {tag: 'NHÀ CỦA SAO', bg: COLOR.black, ink: COLOR.white, accent: COLOR.gold, labelBg: COLOR.gold, labelInk: COLOR.black, labelBorder: COLOR.gold, valueBg: COLOR.white, valueInk: COLOR.black},
};

export const FONT = '"Goldman", sans-serif';

export const fontCss = () => `
@font-face { font-family: "Goldman"; src: url("${staticFile('bds/fonts/Goldman-400.ttf')}") format("truetype"); font-weight: 400; }
@font-face { font-family: "Goldman"; src: url("${staticFile('bds/fonts/Goldman-700.ttf')}") format("truetype"); font-weight: 700 900; }
* { box-sizing: border-box; margin: 0; padding: 0; }
`;

export const FPS = 30;
