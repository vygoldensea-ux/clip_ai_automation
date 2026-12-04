/**
 * MẠCH PHÂN TÍCH NHÀ Ở — mùa 1.
 * Công thức kể: src/bds/STYLE-DAN-CHUYEN.md (hook nghịch lý → điểm cộng → "Nhưng" → rủi ro có số → câu hỏi mở).
 * Giọng trung lập, KHÔNG khuyên mua/bán; luôn có câu "thông tin tham khảo".
 * Giá trên trang môi giới không thống nhất → chỉ nêu khoảng + ghi rõ nguồn là trang môi giới.
 */
import type {Episode} from '../types';

const img = (hint: string) => ({kind: 'image' as const, src: '', hint});

// ─── PT001 · BLANCA CITY (SUN GROUP, VŨNG TÀU) ──────────────────────────────
export const pt001: Episode = {
  id: 'pt001',
  series: 'analysis',
  date: '04/12/2026',
  source: ['Nguồn: Tiền Phong, VOV, SGGP', 'trang phân phối dự án'],
  title: {
    headline: ['Blanca City 96 ha', 'gần 37.000 tỷ bên biển', 'ai sẽ mua?'],
    note: '*Thông tin tham khảo',
  },
  script:
    '[chậm] Một khu đất trống ngay trung tâm Vũng Tàu, sát biển. // Giờ đang thành một đô thị gần ba mươi bảy nghìn tỷ đồng. ' +
    '[thường] Đó là Blanca City của Sun Group, rộng khoảng chín mươi sáu héc ta, nằm trên đường Ba Tháng Hai. ' +
    '[chậm] Câu hỏi là: // giá có đắt không, và ai sẽ mua? ' +
    '[nhanh] Điểm cộng thứ nhất: vị trí. Phố ở sau lưng. Biển ở trước mặt. Trong dự án có cả công viên Sun World. ' +
    '[thường] Điểm cộng thứ hai: hạ tầng. Tháng năm vừa rồi, cao tốc Biên Hòa Vũng Tàu đã thông xe tạm toàn tuyến, dài khoảng năm mươi tư cây số. ' +
    '[chậm] Nhưng có ba điều cần biết. ' +
    '[thường] Một: cao tốc hiện mới cho xe dưới chín chỗ. Theo báo Tiền Phong, mục tiêu khai thác chính thức là trước ngày hai mươi tháng mười hai. ' +
    'Hai: giá rao trên các trang môi giới khoảng bảy mươi đến một trăm mười triệu đồng một mét vuông căn hộ. // Mỗi nơi ghi một kiểu. ' +
    'Ba: theo các đơn vị phân phối, nhà thấp tầng dự kiến bàn giao năm hai nghìn không trăm hai mươi bảy, căn hộ cao tầng muộn hơn. ' +
    '[chậm] Vậy câu hỏi thật sự không phải là đẹp hay không. // Mà là: bạn mua để ở, để nghỉ dưỡng, hay để cho thuê? ' +
    '[thường] Mỗi mục đích là một bài toán dòng tiền khác nhau. Thông tin chỉ để tham khảo, không phải lời khuyên đầu tư. ' +
    'Bạn muốn mình phân tích dự án nào tiếp theo?',
  refs: [
    'https://vov.vn/doanh-nghiep/doanh-nghiep-24h/blanca-city-ve-lai-dien-mao-bien-vung-tau-post1330677.vov',
    'https://www.sggp.org.vn/du-an-sun-group-giu-vi-the-can-thi-can-bien-hiem-hoi-giua-trung-tam-vung-tau-post805265.html',
    'https://plo.vn/chinh-thuc-thong-xe-toan-tuyen-cao-toc-bien-hoa-vung-tau-post909032.html',
    'https://www.1thegioi.vn/cao-toc-bien-hoa-vung-tau-thong-xe-toc-do-toi-da-80-km-h-251843.html',
    'https://tienphong.vn/cao-toc-bien-hoa-vung-tau-sap-don-xe-khach-xe-tai-post1899185.tpo',
    'https://smartrealtors.vn/du-an-blanca-city-vung-tau-sun-group/',
    'https://batdongsan.com.vn/ban-can-ho-chung-cu-blanca-city',
    'https://betaviet.vn/chung-cu-blanca-city-vung-tau/',
  ],
  // sec ước tính — tạo voice xong canh lại theo mốc câu in ra (npm run voice:vieneu -- --episode pt001)
  segments: [
    {media: img('Flycam toàn cảnh Blanca City / phối cảnh tổng thể'), sec: 3},
    {
      media: img('Phối cảnh tổng thể dự án'),
      sec: 5,
      facts: [{label: 'CHỦ ĐẦU TƯ', value: 'SUN GROUP'}, {label: 'QUY MÔ', value: 'KHOẢNG 96 HA'}],
    },
    {media: img('Ảnh bãi biển Vũng Tàu trước dự án'), sec: 4},
    {
      media: img('Ảnh dự án nhìn ra biển, công viên Sun World'),
      sec: 6,
      facts: [{label: 'VỊ TRÍ', value: 'ĐƯỜNG 3/2 · VŨNG TÀU'}, {label: 'TIỆN ÍCH', value: 'CÔNG VIÊN SUN WORLD'}],
    },
    {
      media: img('Ảnh cao tốc Biên Hòa – Vũng Tàu'),
      sec: 7,
      facts: [{label: 'THÔNG XE TẠM', value: '18/05/2026'}, {label: 'CHIỀU DÀI', value: 'KHOẢNG 54 KM'}],
    },
    {media: img('Ảnh cao tốc / biển báo'), sec: 2},
    {
      media: img('Ảnh cao tốc hiện tại'),
      sec: 7,
      facts: [{label: 'HIỆN CHO', value: 'XE DƯỚI 9 CHỖ'}, {label: 'MỤC TIÊU', value: 'KHAI THÁC TRƯỚC 20/12'}],
    },
    {
      media: img('Ảnh tòa căn hộ / phối cảnh cao tầng'),
      sec: 7,
      facts: [{label: 'GIÁ RAO CĂN HỘ', value: '70–110 TRIỆU/M²'}, {label: 'NGUỒN', value: 'TRANG MÔI GIỚI'}],
    },
    {
      media: img('Ảnh tiến độ thi công'),
      sec: 6,
      facts: [{label: 'THẤP TẦNG', value: 'DỰ KIẾN 2027'}, {label: 'CAO TẦNG', value: 'MUỘN HƠN'}],
    },
    {
      media: img('Ảnh căn hộ mẫu / nội thất'),
      sec: 6,
      facts: [{label: 'MỤC ĐÍCH 1', value: 'ĐỂ Ở'}, {label: 'MỤC ĐÍCH 2', value: 'NGHỈ DƯỠNG'}, {label: 'MỤC ĐÍCH 3', value: 'CHO THUÊ'}],
    },
    {media: img('Flycam dự án lúc hoàng hôn'), sec: 6},
  ],
};

export const PHAN_TICH = [pt001];
