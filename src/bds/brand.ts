/**
 * Nhận diện kênh Vũ Trụ Bất Động Sản.
 * Đổi màu / tên / handle ở ĐÂY — mọi tập tự cập nhật theo.
 */
import type {Series} from './types';

export const BRAND = {
  name: 'VŨ TRỤ BĐS',
  full: 'Vũ Trụ Bất Động Sản',
  mark: 'VT', // chữ trong logo tròn
  handle: '@vutrubatdongsan', // TODO: chốt handle thật
  cta: 'THEO DÕI ĐỂ KHÔNG LỠ TIN NHÀ ĐẤT',
};

/** Bảng màu — navy + vàng gold (khác hẳn xanh lá của kênh mẫu) */
export const COLOR = {
  navy: '#0B2545',
  navyMid: '#13315C',
  navyDeep: '#061A33',
  gold: '#F2C14E',
  goldDeep: '#D99A1E',
  white: '#FFFFFF',
  ink: '#0A1628',
};

/** Nhãn + màu riêng cho từng mạch nội dung */
export const SERIES: Record<Series, {tag: string; accent: string}> = {
  news: {tag: 'TIN NÓNG BĐS', accent: '#F2C14E'},
  analysis: {tag: 'PHÂN TÍCH NHÀ Ở', accent: '#5BC0EB'},
  celeb: {tag: 'NHÀ CỦA SAO', accent: '#FF8FA3'},
};

export const FPS = 30;
