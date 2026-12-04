/**
 * Mạch PHÂN TÍCH NHÀ Ở — dạng kinetic nền sáng (chữ gõ, highlight vàng, ảnh sticker halftone, nét vẽ tay).
 * Mã tập: pt001, pt002… → composition Bds-pt001. Làm tập mới: lệnh /phantich.
 *
 * Giọng: trung lập, dễ hiểu, KHÔNG khuyên mua/bán; luôn có câu "thông tin tham khảo, không phải lời khuyên đầu tư".
 * Giá từ môi giới → nói rõ "theo các sàn môi giới"; số từ chủ đầu tư → "theo chủ đầu tư".
 */
import type {Episode} from '../types';

// ─── PT001 · BLANCA CITY VŨNG TÀU ───────────────────────────────────────────
// Ảnh: public/bds/pt001/CREDITS.md. Kiểm chứng: refs + bảng cuối CREDITS.
export const pt001: Episode = {
  id: 'pt001',
  series: 'analysis',
  date: '06/12/2026',
  source: ['Nguồn: The Investor, SGGP', 'Tiền Phong · sàn môi giới'],
  voice: 'bds/pt001/voice.wav', // VieNeu clone giọng bds-news-voice — npm run voice:vieneu -- --episode pt001 --speed 1.1
  voiceSec: 65.8,
  title: {
    headline: ['Blanca City', '37.000 tỷ bên biển:', 'người mua cần biết gì?'],
    sec: 7.6, // hết câu hook 6.73s + ~0,85s để đọc tiêu đề (đoạn 1 rút tương ứng) — mở đầu zoom bản đồ cần ≥ 6,4s
    media: {kind: 'image', src: 'bds/pt001/casa-villa.jpg', credit: 'Nhà mẫu phân khu Casa · Ảnh: tổng hợp', focus: '33% 50%'},
  },
  // Mở đầu: bản đồ VN → ghim Vũng Tàu → phối cảnh Blanca City nở ra từ ghim, zoom vào khu thấp tầng → căn villa dựng 3D từ đất
  hookMap: {
    // bản đồ vector (scripts/bds-vnmap.py): cả nước + Hoàng Sa, Trường Sa → Vũng Tàu → khu Blanca City (đường 3/2, Bãi Sau)
    map: {
      vector: true,
      startAt: [108.6, 15.6],
      at: [107.125, 10.365],
      spanKm: [1700, 6],
      label: 'VŨNG TÀU',
      sub: 'NAY THUỘC TP.HCM',
    },
    site: {
      media: {kind: 'image', src: 'bds/pt001/blanca-aerial.jpg'},
      size: [1700, 956],
      at: [69, 36],
      zoom: [0.3, 5],
      label: 'BLANCA CITY',
      sub: 'KHOẢNG 96 HA',
    },
    build: {
      media: {kind: 'image', src: 'bds/pt001/casa-villa.jpg', credit: 'Nhà mẫu phân khu Casa · Ảnh: tổng hợp', focus: '33% 50%'},
      lines: 'bds/pt001/casa-villa-lines.png',
      outline: [[6, 70], [62, 70], [70, 76], [2, 78]],
      labels: [{text: 'PHÂN KHU CASA', at: [50, 18]}],
    },
  },
  cover: {
    media: {kind: 'image', src: 'bds/pt001/blanca-aerial.jpg', focus: '50% 50%'},
    big: '37.000',
    over: ['TỶ', 'ĐỒNG'],
    kicker: 'Đô thị biển khoảng 96 ha · Sun Group',
    name: 'Blanca City',
    place: 'Vũng Tàu, TP.HCM',
  },
  // Công thức phân tích: hook có hành trình + con số → dự án là gì (quy mô, vốn, tiến độ) → hạ tầng vừa đổi
  // → giá (theo môi giới) → cú lật "Nhưng" 3 điều cần xem kỹ (thời hạn sở hữu · mốc bàn giao · cạnh tranh cho thuê)
  // → câu chốt 2 vế → "thông tin tham khảo" → câu hỏi kéo bình luận.
  script:
    '[chậm] Một bãi đất trống sát biển Vũng Tàu. // Chưa đầy hai năm sau, nó thành một thành phố trắng… ba mươi bảy nghìn tỷ đồng. ' +
    '[thường] Đó là Blanca City của Sun Group, trên đường Ba Tháng Hai, sát biển Bãi Sau. Rộng khoảng chín mươi sáu héc ta, khởi công tháng năm năm ngoái. ' +
    '[nhanh] Công viên nước Sun World đã mở cửa từ tháng hai. Sáu tòa tháp Blanca cao ba mươi tư đến bốn mươi tầng đang mọc lên. Dự kiến khoảng mười ba nghìn cư dân. ' +
    '[thường] Hạ tầng cũng vừa đổi khác. Cao tốc Biên Hòa, Vũng Tàu thông xe toàn tuyến từ tháng năm. Và Vũng Tàu giờ là một phần của Thành phố Hồ Chí Minh. ' +
    '[thường] Giá thì sao? Theo các sàn môi giới, căn studio chào từ khoảng ba tỷ đồng. Hai phòng ngủ khoảng sáu đến bảy tỷ. ' +
    '[chậm] Nhưng trước khi xuống tiền… có ba điều cần xem kỹ. ' +
    '[thường] Một. Theo thông tin bán hàng, căn hộ Blanca sở hữu năm mươi năm. Sở hữu lâu dài là phân khu Beacon và nhà thấp tầng Casa. ' +
    '[thường] Hai. Dự án vẫn đang xây, mỗi trang bán hàng báo một mốc bàn giao. Hãy hỏi mốc ghi trong hợp đồng. ' +
    '[nhanh] Ba. Hàng nghìn căn sẽ xong gần như cùng lúc. Mua để cho thuê, bạn sẽ cạnh tranh với chính hàng xóm của mình. ' +
    '[chậm] Biển thì đẹp quanh năm. // Còn hợp đồng… thì phải đọc thật kỹ. ' +
    '[thường] Thông tin chỉ để tham khảo, không phải lời khuyên đầu tư. // Bạn sẽ mua nhà biển để ở, hay để cho thuê? Bình luận cho mình biết nhé!',
  refs: [
    // Quy mô 96 ha (The Investor) / 96,6 ha (VnExpress, Sun Group); vốn khoảng 37.000 tỷ (~1,43 tỷ USD); khởi công 16/5/2025;
    // khoảng 13.000 cư dân, tối đa 11.000 khách/ngày khi hoàn thành. Phường 10, 11 cũ → nay phường Rạch Dừa / Phước Thắng, TP.HCM
    'https://theinvestor.vn/vietnams-property-major-sun-group-starts-143-bln-urban-project-in-southern-vietnam-d15698.html',
    'https://vnexpress.net/sun-group-ra-mat-thanh-pho-trang-blanca-city-ben-bien-vung-tau-4893574.html',
    'https://cafeland.vn/tin-tuc/sun-group-khoi-cong-khu-do-thi-bien-37000-ty-dong-lon-bac-nhat-vung-tau-138433.html',
    // Phân khu Blanca: 6 tòa tháp 34–40 tầng, ra mắt 06/2025, kiến trúc Aedas; thấp tầng Casa ra mắt 07/2025
    'https://vtcnews.vn/sun-group-ra-mat-cac-toa-thap-blanca-tam-diem-dau-tu-va-nghi-duong-vung-tau-ar949751.html',
    'https://diendandoanhnghiep.vn/sun-group-ra-mat-cac-toa-thap-blanca-dau-tien-ben-bien-vung-tau-10156230.html',
    // Công viên nước Sun World Vũng Tàu Aqua Adventure khai trương 12/02/2026 (khoảng 15 ha; trang khác ghi 19 ha → không nêu diện tích)
    'https://www.sggp.org.vn/khai-truong-cong-vien-nuoc-sun-world-vung-tau-aqua-adventure-post838448.html',
    // Cao tốc Biên Hòa – Vũng Tàu thông xe toàn tuyến 18/5/2026 (khai thác tạm thành phần 1), dài gần 54 km
    'https://tienphong.vn/thong-xe-toan-tuyen-cao-toc-bien-hoa-vung-tau-post1844264.tpo',
    // Giá: TRANG MÔI GIỚI, không phải bảng giá chính thức — studio từ khoảng 2,8–3,4 tỷ; 2PN khoảng 5,8–7,5 tỷ; đơn giá hay dẫn khoảng 94 triệu/m²
    'https://sunmiennam.vn/bang-gia-can-ho-blanca-city-vung-tau-moi-nhat/',
    'https://smartrealtors.vn/gia-ban-blanca-city-bao-nhieu-dat-hay-re/',
    'https://nitiland.vn/gia-ban-blanca-city/',
    // Thời hạn sở hữu: nhiều trang bán hàng ghi căn hộ Blanca 50 năm; Beacon + Casa lâu dài (có trang ghi Casa Villa 50 năm → chỉ nói "theo thông tin bán hàng")
    'https://sungroupsr.vn/can-ho-blanca-city/',
    'https://anninhthudo.vn/nhung-yeu-to-dua-beacon-tower-vao-tam-ngam-cua-gioi-tinh-hoa-post657468.antd',
    // Bàn giao: trang ghi Q4/2026, trang ghi từ 2027; Beacon 04/2026 còn làm móng (CafeLand) → không nêu mốc, khuyên đọc hợp đồng
    'https://cafeland.vn/du-an/phan-khu-can-ho-beacon-tower-blanca-city-tai-tphcm-5376.html',
  ],
  // sec = khoảng giữa 2 mốc kết thúc câu của voice (VieNeu --speed 1.1, 65.8s):
  // 2.03 6.73 | 11.1 13.95 | 16.05 | 19.03 20.6 | 22.12 25.14 27.92 | 28.79 32.45 34.47 | 37.94 | 38.51 41.5 44.62 | 45.17 48.07 49.71 | 50.2 51.97 54.76 | 56.21 58.95 | 61.97 64.45 65.88
  segments: [
    {
      media: {kind: 'image', src: 'bds/pt001/blanca-aerial.jpg', credit: 'Phối cảnh Blanca City · Ảnh: tổng hợp'},
      sec: 6.35,
      kinetic: 'Blanca City · Sun Group\n# ==96 ha== sát biển\nkhởi công 5/2025',
      facts: [{label: 'VỐN', value: 'KHOẢNG 37.000 TỶ'}],
    },
    {
      media: {kind: 'image', src: 'bds/pt001/sun-world-aqua.jpg', credit: 'Công viên nước Sun World Vũng Tàu · Ảnh: tổng hợp', focus: '45% 50%'},
      sec: 2.1,
      kinetic: 'Công viên nước\n# ==Sun World==\nmở cửa 2/2026',
      doodle: 'circle',
    },
    {
      media: {kind: 'image', src: 'bds/pt001/blanca-aerial.jpg', credit: 'Phối cảnh Blanca City · Ảnh: tổng hợp', focus: '50% 15%'},
      sec: 4.55,
      kinetic: '# 6 tòa tháp\ncao ==34–40 tầng==\nkhoảng 13.000 cư dân',
    },
    {
      media: {kind: 'image', src: 'bds/pt001/cao-toc-bien-hoa-vung-tau.jpg', credit: 'Hướng tuyến cao tốc Biên Hòa – Vũng Tàu · Đồ hoạ: Dân Trí', focus: '50% 45%'},
      sec: 7.3,
      doodle: 'arrow',
      kinetic: 'Cao tốc Biên Hòa – Vũng Tàu\n# ==thông xe== 5/2026\nVũng Tàu nay thuộc TP.HCM',
    },
    {
      media: {kind: 'image', src: 'bds/pt001/casa-render.jpg', credit: 'Phối cảnh phân khu Casa · Ảnh: tổng hợp'},
      sec: 6.55,
      kinetic: '# Giá bao nhiêu?\nstudio từ ==khoảng 3 tỷ==\n2 phòng ngủ: 6–7 tỷ',
      facts: [{label: 'MÔI GIỚI', value: 'KHOẢNG 94 TRIỆU/M²'}],
    },
    {
      media: {kind: 'image', src: '', hint: ''},
      sec: 3.45,
      kinetic: '# Nhưng…\ncó ==3 điều==\ncần xem kỹ',
    },
    {
      media: {kind: 'image', src: 'bds/pt001/casa-villa.jpg', credit: 'Nhà mẫu phân khu Casa · Ảnh: tổng hợp'},
      sec: 6.7,
      kinetic: '# 1 · Thời hạn sở hữu\nBlanca: ==50 năm==\nBeacon, Casa: lâu dài',
      doodle: 'circle',
    },
    {
      media: {kind: 'image', src: 'bds/pt001/casa-render.jpg', credit: 'Phối cảnh (không phải ảnh thật) · Ảnh: tổng hợp', focus: '70% 50%'},
      sec: 5.1,
      kinetic: '# 2 · Mốc bàn giao\nđọc ==trong hợp đồng==\nkhông phải tờ rơi',
      doodle: 'underline',
    },
    {
      media: {kind: 'image', src: 'bds/pt001/bai-sau-2.jpg', credit: 'Bãi Sau, Vũng Tàu · Balou46, CC BY-SA 3.0 · Ảnh minh hoạ'},
      sec: 5.05,
      kinetic: '# 3 · Cho thuê\ncạnh tranh với\n==chính hàng xóm==',
      doodle: 'arrow',
    },
    {
      media: {kind: 'image', src: 'bds/pt001/vung-tau-beach-vertical.jpg', credit: 'Biển Vũng Tàu · Nh.Nguyen, CC BY-SA 4.0 · Ảnh minh hoạ'},
      sec: 4.2,
      kinetic: 'Biển thì đẹp quanh năm\n# Hợp đồng\n==đọc thật kỹ==',
      doodle: 'underline',
    },
    {
      media: {kind: 'image', src: '', hint: ''},
      sec: 6.95,
      kinetic: 'Thông tin tham khảo,\n# ==không phải==\n# lời khuyên đầu tư',
    },
  ],
};

export const SEASON_PT: Episode[] = [pt001];
