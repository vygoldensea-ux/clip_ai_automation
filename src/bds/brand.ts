/**
 * Nhận diện kênh Vũ Trụ Bất Động Sản (Golden Sea Studio).
 * Logo (12/2026): khối đỏ + chữ vàng 2 dòng "VŨ TRỤ / BẤT ĐỘNG SẢN" (font Goldman), không còn icon G.
 *   Ảnh tham chiếu: public/bds/brand/logo-ref-2026.png (dấu trong ảnh bị lệch → video luôn GÕ chữ bằng font).
 *   File logo chuẩn xuất từ code: public/bds/brand/logo.png (composition `Bds-Logo`, xem CHANNEL.md).
 * Font: Goldman (Google Fonts, OFL) — hỗ trợ đủ dấu tiếng Việt.
 * Đổi màu / tên / handle ở ĐÂY — mọi tập tự cập nhật theo.
 */
import {staticFile} from 'remotion';
import type {Series} from './types';

export const BRAND = {
  name: 'VŨ TRỤ BĐS', // bản rút gọn cho logo góc màn hình
  full: 'VŨ TRỤ BẤT ĐỘNG SẢN',
  studio: 'GOLDEN SEA STUDIO',
  /** 2 dòng chữ trong logo */
  logo: ['VŨ TRỤ', 'BẤT ĐỘNG SẢN'] as const,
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
 * Bảng màu — lấy theo mẫu UI giấy xé (đỏ / kem / vàng) + vàng gold của icon G.
 */
export const COLOR = {
  red: '#A31215', // đỏ khung / nhãn
  mid: '#B51A1D',
  deep: '#960C12', // đỏ thẫm (giấy đỏ)
  yellow: '#FDCD00', // giấy vàng / chữ wordmark
  gold: '#D9A85B', // icon G
  outline: '#7A0A0E', // viền chữ wordmark
  cream: '#F8F4EB', // giấy kem
  white: '#FFFFFF',
};

/** Màu logo — lấy mẫu từ logo 12/2026 */
export const LOGO = {
  bg: '#A01E18', // nền đỏ
  ink: '#FFD600', // chữ vàng
  stroke: '#764103', // viền chữ nâu thẫm
};

/** Theme giấy xé cho từng mạch nội dung */
export type Theme = {
  tag: string;
  paper: string; // màu giấy nền
  ink: string; // màu chữ trên giấy
  frame: string; // màu khung xé quanh video
  rim: string; // viền sợi giấy ở mép xé
  stickerBg: string; // nhãn dán
  stickerInk: string;
  accent: string; // nhãn thẻ số liệu
};

export const SERIES: Record<Series, Theme> = {
  // giống mẫu "TIN NỘI KHU": giấy kem, khung đỏ, nhãn đỏ chữ trắng
  news: {tag: 'TIN NÓNG BĐS', paper: COLOR.cream, ink: COLOR.red, frame: COLOR.red, rim: '#FFFFFF', stickerBg: COLOR.red, stickerInk: COLOR.white, accent: COLOR.yellow},
  // giống mẫu "TỔNG HỢP": giấy vàng, khung đỏ, nhãn đỏ chữ trắng
  analysis: {tag: 'PHÂN TÍCH NHÀ Ở', paper: COLOR.yellow, ink: COLOR.deep, frame: COLOR.red, rim: '#FDE5CD', stickerBg: COLOR.red, stickerInk: COLOR.white, accent: COLOR.cream},
  // giống mẫu "MEME": giấy đỏ, khung kem, nhãn vàng chữ đỏ
  celeb: {tag: 'NHÀ CỦA SAO', paper: COLOR.deep, ink: COLOR.cream, frame: COLOR.cream, rim: '#FFFFFF', stickerBg: COLOR.yellow, stickerInk: COLOR.deep, accent: COLOR.yellow},
};

export const FONT = '"Goldman", sans-serif';

export const fontCss = () => `
@font-face { font-family: "Goldman"; src: url("${staticFile('bds/fonts/Goldman-400.ttf')}") format("truetype"); font-weight: 400; }
@font-face { font-family: "Goldman"; src: url("${staticFile('bds/fonts/Goldman-700.ttf')}") format("truetype"); font-weight: 700 900; }
* { box-sizing: border-box; margin: 0; padding: 0; }
`;

/** Chữ vàng viền đỏ thẫm (giống wordmark logo + mẫu UI) */
export const WORDMARK_STYLE = {
  color: COLOR.yellow,
  WebkitTextStroke: `5px ${COLOR.outline}`,
  paintOrder: 'stroke fill',
  textShadow: `0 4px 0 ${COLOR.outline}`,
} as const;

export const FPS = 30;
