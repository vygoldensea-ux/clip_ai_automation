/**
 * Mạch PHÂN TÍCH NHÀ Ở — dạng kinetic nền sáng (chữ gõ, highlight vàng, ảnh sticker halftone, nét vẽ tay).
 * Mã tập: pt001, pt002… → composition Bds-pt001. Làm tập mới: lệnh /phantichnhao.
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
  source: ['Nguồn: The Investor, VOV, SGGP', 'Tiền Phong · sàn môi giới'],
  voice: 'bds/pt001/voice.wav', // VieNeu clone giọng bds-news-voice — npm run voice:vieneu -- --episode pt001 --speed 1.0 (bản 3: nhịp chậm)
  voiceSec: 84.3,
  sfx: 'light', // bản 3: bớt sound effect — chỉ còn bay vào bản đồ, nhà dựng xong, logo màn kết, chuông chốt
  title: {
    headline: ['Blanca City', '37.000 tỷ bên biển:', 'bên trong có gì?'],
    sec: 8.1, // hết câu hook 7.46s + ~0,65s để đọc tiêu đề (đoạn 1 rút tương ứng) — mở đầu zoom bản đồ (bản 3, chậm) cần ≥ 7,6s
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
  // Công thức (bản 2, theo kênh): hook hành trình + con số → dự án là gì (quy mô, vị trí phố–biển)
  // → ĐẶC ĐIỂM (thành phố trắng, kiến trúc, 3 kiểu nhà) → TIỆN ÍCH (đã mở / theo quy hoạch) → MÔI TRƯỜNG SỐNG (biển, cư dân, hạ tầng)
  // → giá (theo môi giới) → cú lật "nhiều tiện ích còn trên bản vẽ" + điều cần xem kỹ → câu chốt 2 vế → "thông tin tham khảo" → câu hỏi.
  script:
    '[chậm] Một bãi đất trống sát biển Vũng Tàu. // Chưa đầy hai năm sau, nó thành một thành phố trắng… ba mươi bảy nghìn tỷ đồng. ' +
    '[thường] Đó là Blanca City của Sun Group, rộng khoảng chín mươi sáu héc ta. Một mặt là phố Ba Tháng Hai, một mặt là biển Bãi Sau. ' +
    '[thường] Đặc điểm dễ nhận ra nhất: màu trắng. Theo chủ đầu tư, kiến trúc giao thoa Pháp, Bồ Đào Nha và Việt Nam, lấy cảm hứng từ văn hoá hàng hải. ' +
    '[nhanh] Có ba kiểu nhà. Sáu tòa tháp căn hộ Blanca, cao ba mươi tư đến bốn mươi tầng. Tòa Beacon. Và nhà phố, biệt thự Casa, với hơn hai trăm mẫu thiết kế. ' +
    '[thường] Tiện ích lớn nhất đã mở cửa từ tháng hai: công viên nước Sun World, rộng khoảng mười lăm héc ta, hồ tạo sóng khoảng sáu nghìn mét vuông, gần một trăm làn trượt. ' +
    '[nhanh] Theo quy hoạch, còn có trung tâm thương mại mặt biển khoảng năm héc ta, khách sạn, trường học, trung tâm y tế, công viên và phố đi bộ. ' +
    '[thường] Còn môi trường sống? Biển ngay trước nhà, dự kiến khoảng mười ba nghìn cư dân. ' +
    '[thường] Cao tốc Biên Hòa, Vũng Tàu đã thông xe từ tháng năm. Và Vũng Tàu giờ là một phần của Thành phố Hồ Chí Minh. ' +
    '[thường] Giá thì sao? Theo các sàn môi giới, căn studio chào từ khoảng ba tỷ đồng. Hai phòng ngủ khoảng sáu đến bảy tỷ. ' +
    '[chậm] Nhưng… nhiều tiện ích vẫn còn trên bản vẽ. ' +
    '[thường] Trước khi xuống tiền, hãy xem kỹ thời hạn sở hữu từng loại căn, mốc bàn giao ghi trong hợp đồng, và chuyện hàng nghìn căn cùng cho thuê một lúc. ' +
    '[chậm] Biển thì đẹp quanh năm. // Còn hợp đồng… thì phải đọc thật kỹ. ' +
    '[thường] Thông tin chỉ để tham khảo, không phải lời khuyên đầu tư. // Bạn thích tiện ích nào nhất ở đây? Bình luận cho mình biết nhé!',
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
    // Bản 2 — đặc điểm / tiện ích / môi trường:
    // Kiến trúc giao thoa Pháp, Bồ Đào Nha, Việt Nam, cảm hứng văn hoá hàng hải; 5 ha TTTM mặt biển, 15 ha công viên nước; móng biệt thự ven biển xong gần nửa (VOV)
    'https://vov.vn/doanh-nghiep/doanh-nghiep-24h/blanca-city-ve-lai-dien-mao-bien-vung-tau-post1330677.vov',
    // Casa: phong cách Iberia (Pháp – Bồ Đào Nha – Việt), Aedas phối hợp thiết kế, hơn 200 mẫu nhà phố, biệt thự (SGGP, Tuổi Trẻ — bài doanh nghiệp)
    'https://www.sggp.org.vn/sun-group-ra-mat-phan-khu-thap-tang-casa-thuoc-thanh-pho-trang-blanca-city-post803059.html',
    'https://tuoitre.vn/casa-bieu-tuong-song-moi-trong-he-sinh-thai-nghi-duong-sun-group-20260129161232355.htm',
    // Công viên nước: khoảng 15 ha, 20 trò chơi lớn, gần 100 làn trượt, hồ tạo sóng khoảng 6.000 m², 2 kỷ lục WorldKings, mở 12/02/2026
    'https://nguoiquansat.vn/cong-trinh-lon-bac-nhat-dong-nam-bo-xac-lap-2-ky-luc-the-gioi-hoan-thanh-than-toc-sau-7-thang-so-huu-gan-100-lan-truot-nuoc-toc-do-cao-299131.html',
    'https://sungroup.com.vn/en/tin-tuc/sun-groups-world-record-holding-water-park-officially-opens-in-vung-tau-9751',
    // Tiện ích theo quy hoạch (chủ đầu tư): TTTM, khách sạn, trường liên cấp, trung tâm y tế, công viên, đại lộ hoa, phố đi bộ; 1 mặt đường 3/2, 1 mặt Bãi Sau
    'https://stg-spg.sungroup.com.vn/en/luxury-real-estate-500/blanca-city-the-largest-all-in-one-coastal-urban-icon-in-vung-tau-ho-chi-minh-city-8778',
    'https://www.sggp.org.vn/toan-canh-dai-cong-truong-sieu-do-thi-96ha-tai-vung-tau-van-hanh-cong-vien-sau-chua-day-mot-nam-thi-cong-post855958.html',
  ],
  // sec = khoảng giữa 2 mốc kết thúc câu của voice bản 3 (VieNeu --speed 1.0, 84.3s):
  // 2.22 7.46 | 11.61 14.66 | 16.93 22.3 | 23.53 26.71 27.53 30.54 | 38.67 | 45.03 | 46.32 49.35 | 52.31 55.32 | 56.3 59.89 62.06 | 65.35 | 72.81 | 74.53 77.67 | 80.87 82.92 84.44
  // Clip màu từ video ref kênh gửi (public/bds/pt001/ref-*.mp4, xem CREDITS.md) — đã làm chậm cho dài hơn đoạn ~0,5s
  segments: [
    {
      media: {kind: 'image', src: 'bds/pt001/blanca-aerial.jpg', credit: 'Phối cảnh Blanca City · Ảnh: tổng hợp'},
      sec: 6.56,
      kinetic: 'Blanca City · Sun Group\n# ==96 ha==\nphố 3/2 · biển Bãi Sau',
      facts: [{label: 'VỐN', value: 'KHOẢNG 37.000 TỶ'}],
    },
    {
      media: {kind: 'video', src: 'bds/pt001/ref-plaza.mp4', credit: 'Phim phối cảnh quảng trường (không phải ảnh thật) · Video: tổng hợp'},
      sec: 7.64,
      kinetic: '# Thành phố ==trắng==\nPháp · Bồ Đào Nha · Việt Nam\ncảm hứng hàng hải',
      doodle: 'circle',
    },
    {
      media: {kind: 'video', src: 'bds/pt001/ref-skyline.mp4', credit: 'Phim phối cảnh các toà tháp (không phải ảnh thật) · Video: tổng hợp'},
      sec: 8.24,
      kinetic: '# 3 kiểu nhà\ntháp Blanca ==34–40 tầng==\ntòa Beacon · Casa 200+ mẫu',
      doodle: 'arrow',
    },
    {
      media: {kind: 'video', src: 'bds/pt001/ref-aqua.mp4', credit: 'Phối cảnh, không phải ảnh thật · Tổng hợp'},
      sec: 8.13,
      kinetic: 'Công viên nước Sun World\n# ==15 ha== · mở 2/2026\nhồ sóng khoảng 6.000 m²',
      facts: [{label: 'LÀN TRƯỢT', value: 'GẦN 100'}],
    },
    {
      media: {kind: 'video', src: 'bds/pt001/ref-mall.mp4', credit: 'Phim phối cảnh TTTM mặt biển (không phải ảnh thật) · Video: tổng hợp'},
      sec: 6.36,
      kinetic: '# Theo quy hoạch\nTTTM biển ==khoảng 5 ha==\ntrường · y tế · phố đi bộ',
      doodle: 'underline',
    },
    {
      media: {kind: 'video', src: 'bds/pt001/ref-vungtau.mp4', credit: 'Núi Nhỏ, biển Vũng Tàu · Video: tổng hợp · Minh hoạ'},
      sec: 4.32,
      kinetic: '# Biển trước nhà\nkhoảng ==13.000 cư dân==',
      doodle: 'arrow',
    },
    {
      media: {kind: 'image', src: 'bds/pt001/cao-toc-bien-hoa-vung-tau.jpg', credit: 'Hướng tuyến cao tốc Biên Hòa – Vũng Tàu · Đồ hoạ: Dân Trí', focus: '50% 45%'},
      sec: 5.97,
      kinetic: 'Cao tốc Biên Hòa – Vũng Tàu\n# ==thông xe== 5/2026\nVũng Tàu nay thuộc TP.HCM',
      doodle: 'arrow',
    },
    {
      media: {kind: 'image', src: 'bds/pt001/casa-render.jpg', credit: 'Phối cảnh phân khu Casa · Ảnh: tổng hợp', focus: '70% 50%'},
      sec: 6.74,
      kinetic: '# Giá bao nhiêu?\nstudio từ ==khoảng 3 tỷ==\n2 phòng ngủ: 6–7 tỷ',
      facts: [{label: 'MÔI GIỚI', value: 'KHOẢNG 94 TRIỆU/M²'}],
    },
    {
      media: {kind: 'image', src: '', hint: ''},
      sec: 3.29,
      kinetic: '# Nhưng…\nnhiều tiện ích\n==còn trên bản vẽ==',
    },
    {
      media: {kind: 'image', src: 'bds/pt001/bai-sau-2.jpg', credit: 'Bãi Sau, Vũng Tàu · Balou46, CC BY-SA 3.0 · Ảnh minh hoạ'},
      sec: 7.46,
      kinetic: '# Xem kỹ hợp đồng\n==thời hạn sở hữu==\nmốc bàn giao · cho thuê',
      doodle: 'circle',
    },
    {
      media: {kind: 'image', src: 'bds/pt001/vung-tau-beach-vertical.jpg', credit: 'Biển Vũng Tàu · Nh.Nguyen, CC BY-SA 4.0 · Ảnh minh hoạ'},
      sec: 4.86,
      kinetic: 'Biển thì đẹp quanh năm\n# Hợp đồng\n==đọc thật kỹ==',
      doodle: 'underline',
    },
    {
      media: {kind: 'image', src: '', hint: ''},
      sec: 7.23,
      kinetic: 'Thông tin tham khảo,\n# ==không phải==\n# lời khuyên đầu tư',
    },
  ],
};

export const SEASON_PT: Episode[] = [pt001];
