/**
 * 3 tập DEMO, mỗi mạch nội dung một tập, dùng để xem layout.
 * Nội dung là mẫu: số liệu trong [ngoặc vuông] là chỗ trống, KHÔNG đăng nguyên văn.
 * Copy file này thành epXXX.ts khi ra tập thật.
 */
import type {Episode} from '../types';

// Mạch 1: TIN NÓNG BĐS (giống clip tin Nvidia: title card → footage band, có voice đọc)
export const demoNews: Episode = {
  id: 'demo-news',
  series: 'news',
  date: '01/12/2026',
  source: ['Nguồn: [Tên báo]', 'Hình ảnh tổng hợp'],
  title: {
    headline: ['Giá chung cư Hà Nội', 'tăng [X]% trong quý 4:', 'người mua ở thực', 'xoay xở ra sao?'],
  },
  segments: [
    {media: {kind: 'video', src: '', hint: 'Flycam khu chung cư'}, sec: 5},
    {
      media: {kind: 'image', src: '', hint: 'Ảnh dự án / bảng giá'},
      sec: 5,
      facts: [
        {label: 'GIÁ TB', value: '[XX] TRIỆU/M²'},
        {label: 'SO VỚI Q3', value: '+[X]%'},
      ],
    },
    {media: {kind: 'video', src: '', hint: 'Cảnh đường phố / dự án'}, sec: 5},
  ],
  voice: '',
  music: '',
};

// Mạch 2: PHÂN TÍCH NHÀ Ở (giống clip chuyên gia: footage full màn, phụ đề in hoa, thẻ tên)
export const demoAnalysis: Episode = {
  id: 'demo-analysis',
  series: 'analysis',
  date: '01/12/2026',
  source: ['*Chuyên gia chia sẻ'],
  title: {
    headline: ['Lương 20 triệu', 'có nên vay mua nhà', 'hay tiếp tục đi thuê?'],
    note: '*Chuyên gia chia sẻ',
  },
  segments: [
    {
      media: {kind: 'video', src: '', hint: 'Clip chuyên gia nói (dọc 9:16)'},
      sec: 6,
      fit: 'full',
      lowerThird: {name: '[Tên chuyên gia]', lines: ['[Chức danh 1]', '[Đơn vị công tác]']},
      captions: [
        {text: 'Nguyên tắc đầu tiên là tiền trả nợ', from: 0.3, to: 3},
        {text: 'không nên vượt quá 40% thu nhập', from: 3, to: 6},
      ],
    },
    {
      media: {kind: 'video', src: '', hint: 'Clip chuyên gia nói (dọc 9:16)'},
      sec: 6,
      fit: 'full',
      captions: [
        {text: 'Nếu thu nhập chưa ổn định', from: 0, to: 3},
        {text: 'thì đi thuê và tích luỹ vẫn là lựa chọn an toàn', from: 3, to: 6},
      ],
    },
  ],
};

// Mạch 3: NHÀ CỦA SAO (footage band + thẻ số liệu: giá, diện tích, vị trí)
export const demoCeleb: Episode = {
  id: 'demo-celeb',
  series: 'celeb',
  date: '01/12/2026',
  source: ['Nguồn: [Tên báo nước ngoài]', 'Hình ảnh tổng hợp'],
  title: {
    headline: ['Bên trong biệt thự', '200 triệu USD của', 'Beyoncé & Jay-Z ở Malibu'],
  },
  segments: [
    {
      media: {kind: 'image', src: '', hint: 'Ảnh mặt tiền biệt thự'},
      sec: 5,
      facts: [
        {label: 'GIÁ MUA', value: 'KHOẢNG 200 TRIỆU USD'},
        {label: 'KIẾN TRÚC SƯ', value: 'TADAO ANDO'},
      ],
    },
    {
      media: {kind: 'image', src: '', hint: 'Ảnh nội thất / view biển'},
      sec: 5,
      captions: [
        {text: 'Căn nhà đắt nhất từng giao dịch', from: 0.2, to: 2.6},
        {text: 'tại bang California', from: 2.6, to: 5},
      ],
    },
  ],
};

export const DEMOS = [demoNews, demoAnalysis, demoCeleb];
