/**
 * Nhận diện kênh Vũ Trụ Bất Động Sản (Golden Sea Studio).
 * Logo gốc: public/bds/brand/logo-source.png · Icon G: public/bds/brand/icon-g.png
 * Font: Goldman (Google Fonts, OFL) — đúng font của wordmark logo, hỗ trợ đủ dấu tiếng Việt.
 * Đổi màu / tên / handle ở ĐÂY — mọi tập tự cập nhật theo.
 */
import {staticFile} from 'remotion';
import type {Series} from './types';

export const BRAND = {
  name: 'VŨ TRỤ BĐS', // bản rút gọn cho logo góc màn hình
  full: 'VŨ TRỤ BẤT ĐỘNG SẢN',
  studio: 'GOLDEN SEA STUDIO',
  icon: 'bds/brand/icon-g.png',
  handle: '@vutrubatdongsan', // TODO: chốt handle thật
  cta: 'THEO DÕI ĐỂ KHÔNG LỠ TIN NHÀ ĐẤT',
};

/** Bảng màu lấy từ logo: đỏ nền + vàng chữ + vàng gold icon */
export const COLOR = {
  red: '#A01E18', // nền logo
  mid: '#B8281F', // đỏ sáng hơn cho gradient
  deep: '#5E0F0B', // đỏ thẫm
  yellow: '#FFD700', // chữ wordmark
  gold: '#D9A85B', // icon G / dòng GOLDEN SEA STUDIO
  outline: '#5A3D00', // viền chữ wordmark
  white: '#FFFFFF',
};

/** Nhãn + màu nhấn cho từng mạch nội dung (đều nằm trong họ màu logo) */
export const SERIES: Record<Series, {tag: string; accent: string}> = {
  news: {tag: 'TIN NÓNG BĐS', accent: COLOR.yellow},
  analysis: {tag: 'PHÂN TÍCH NHÀ Ở', accent: COLOR.white},
  celeb: {tag: 'NHÀ CỦA SAO', accent: COLOR.gold},
};

export const FONT = '"Goldman", sans-serif';

export const fontCss = () => `
@font-face { font-family: "Goldman"; src: url("${staticFile('bds/fonts/Goldman-400.ttf')}") format("truetype"); font-weight: 400; }
@font-face { font-family: "Goldman"; src: url("${staticFile('bds/fonts/Goldman-700.ttf')}") format("truetype"); font-weight: 700 900; }
* { box-sizing: border-box; margin: 0; padding: 0; }
`;

/** Chữ vàng viền nâu giống wordmark logo */
export const WORDMARK_STYLE = {
  color: COLOR.yellow,
  WebkitTextStroke: `3px ${COLOR.outline}`,
  paintOrder: 'stroke fill',
} as const;

export const FPS = 30;
