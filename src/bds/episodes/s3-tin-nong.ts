/**
 * Mạch TIN NÓNG BĐS — dựng cùng bộ edit kinetic nền sáng của Phân tích nhà ở (12/2026, kênh chọn):
 * zoom bản đồ vector → ghim thành phố → ảnh toàn cảnh → toà nhà dựng 3D → thân bài chữ gõ + sticker halftone.
 * Mã tập: tn001, tn002… → composition Bds-tn001.
 *
 * Tin nóng: 1 tin chính, số liệu từ báo cáo (CBRE, Savills, One Housing, VARS…) qua báo chính thống VN.
 * Giọng trung lập, không khuyên mua/bán; luôn có câu "thông tin tham khảo, không phải lời khuyên đầu tư".
 * Nhiều đơn vị ra số khác nhau → luôn nói rõ "theo <đơn vị>".
 */
import type {Episode} from '../types';

// ─── TN001 · GIÁ CHUNG CƯ CŨ HÀ NỘI, TP.HCM VỀ QUANH 60 TRIỆU/M² ─────────────
// Ảnh: public/bds/tn001/CREDITS.md. Kiểm chứng: refs + bảng cuối CREDITS.
export const tn001: Episode = {
  id: 'tn001',
  series: 'news',
  date: '08/12/2026',
  source: ['Nguồn: CBRE quý III/2026', 'qua Dân Trí, Tiền Phong'],
  voice: 'bds/tn001/voice.wav', // VieNeu clone giọng nam dẫn tin (video mẫu kênh gửi 07/12) — npm run voice:vieneu -- --episode tn001 --ref voice-presets/bds-tin-nong-voice/segments/ref-10_76-17_42.wav --speed 1.05
  voiceSec: 54.6,
  sfx: 'light', // bộ edit Phân tích: chỉ còn bay vào bản đồ, nhà dựng xong, logo màn kết, chuông chốt
  title: {
    headline: ['Giá chung cư cũ', 'Hà Nội, TP.HCM', 'về quanh 60 triệu/m²'],
    sec: 8.45, // hết câu hook 7.78s + ~0,65s đọc tiêu đề — zoom bản đồ cần ≥ 7,6s
    media: {kind: 'image', src: 'bds/tn001/hanoi-night-vertical.jpg', credit: 'Hà Nội lúc hoàng hôn, núi Ba Vì phía xa · Quangnlnhe182394 / CC0', focus: '50% 45%'},
  },
  // Mở đầu: bản đồ VN → ghim Hà Nội → toàn cảnh Hà Nội nở ra từ ghim → các toà căn hộ dựng 3D (nét vàng → ảnh thật)
  hookMap: {
    map: {
      vector: true,
      startAt: [108.6, 15.6],
      at: [105.84, 21.03],
      spanKm: [1700, 45],
      label: 'HÀ NỘI',
      sub: 'VÀ TP.HCM',
    },
    site: {
      media: {kind: 'image', src: 'bds/tn001/hanoi-skyline-nks.jpg'},
      size: [1280, 720],
      at: [50, 36],
      zoom: [0.3, 2.2],
      label: 'CĂN HỘ THỨ CẤP',
      sub: 'KHOẢNG 60 TRIỆU/M²',
    },
    build: {
      media: {kind: 'image', src: 'bds/tn001/hanoi-night-vertical.jpg', credit: 'Hà Nội lúc hoàng hôn · Ảnh minh hoạ · Quangnlnhe182394 / CC0', focus: '50% 50%'},
      lines: 'bds/tn001/hanoi-night-vertical-lines.png',
      outline: [[8, 61], [33, 61], [36, 64], [5, 64]],
      labels: [{text: 'HÀ NỘI · TP.HCM', at: [50, 18]}],
    },
  },
  cover: {
    media: {kind: 'image', src: 'bds/tn001/hanoi-skyline-ba-vi.jpg', focus: '62% 50%'},
    big: '60',
    over: ['TRIỆU', '/ M²'],
    kicker: 'Giá căn hộ thứ cấp · CBRE quý III',
    name: 'Hà Nội · TP.HCM',
    place: 'Việt Nam',
  },
  // Công thức tin nóng (bộ edit Phân tích): hook con số → tin chính (thứ cấp 2 thành phố) → sơ cấp → vì sao (giao dịch, lãi vay)
  // → cú lật "Nhưng… giá bình quân giảm ≠ căn bạn nhắm rẻ đi" → giải thích cơ cấu nguồn cung + nội đô → câu chốt 2 vế → "tham khảo" + câu hỏi.
  script:
    '[chậm] Sáu mươi triệu đồng một mét vuông. // Đó là giá chung cư cũ bình quân… ở cả Hà Nội lẫn Thành phố Hồ Chí Minh. Và con số này đang đi xuống. ' +
    '[thường] Theo báo cáo quý ba của CBRE, giá rao bán căn hộ thứ cấp ở Hà Nội giảm năm phần trăm so với quý trước, và tám phần trăm so với cùng kỳ năm ngoái. ' +
    'Ở Thành phố Hồ Chí Minh, giảm bốn phần trăm theo quý, gần như đi ngang so với năm ngoái. ' +
    '[nhanh] Còn nhà mới mở bán? Hà Nội khoảng tám mươi sáu triệu, giảm chín phần trăm. Thành phố Hồ Chí Minh khoảng bảy mươi lăm triệu. ' +
    '[thường] Người mua đang chậm lại. Quý ba, Hà Nội bán được khoảng ba nghìn chín trăm căn hộ, giảm sáu mươi sáu phần trăm so với cùng kỳ. Lãi vay cao được nhắc đến như một áp lực lớn. ' +
    '[chậm] Nhưng… giá bình quân giảm, không có nghĩa là căn bạn đang nhắm sẽ rẻ đi. ' +
    '[thường] Con số trung bình còn phụ thuộc quý đó dự án nào mở bán, ở nội đô hay vùng ven. Riêng nội đô Hà Nội, giá nhà mới vẫn khoảng một trăm lẻ hai triệu một mét vuông. ' +
    '[chậm] Báo cáo thì ghi giảm. // Còn giá trên hợp đồng… vẫn phải tự mặc cả. ' +
    '[thường] Thông tin chỉ để tham khảo, không phải lời khuyên đầu tư. // Chỗ bạn ở, giá nhà đang lên hay xuống? Bình luận cho mình biết nhé!',
  refs: [
    // CBRE quý III/2026 — thứ cấp: Hà Nội khoảng 60 triệu/m² (giảm 5% theo quý, 8% theo năm); TP.HCM khoảng 60 triệu/m² (giảm 4% theo quý, gần như đi ngang theo năm)
    // nguyên nhân: sức mua yếu, người mua thận trọng, chi phí vay vốn là áp lực lớn (báo đăng 30/11–01/12/2026)
    'https://dantri.com.vn/bat-dong-san/gia-can-ho-thu-cap-ha-noi-tphcm-cung-giam-ve-60-trieu-dongm2-20261130151510397.htm',
    'https://tienphong.vn/gia-binh-quan-can-ho-thu-cap-ha-noi-tphcm-giam-ve-60-trieum2-post1898829.tpo',
    'https://doanhnghieptiepthi.vn/suc-mua-suy-yeu-gia-can-ho-thu-cap-tai-hai-do-thi-lon-ve-quanh-muc-60-trieu-dong-m2-161261201075206162.htm',
    // CBRE quý III/2026 — sơ cấp Hà Nội khoảng 86 triệu/m² thông thuỷ (giảm 9% theo quý, 6% theo năm), nội đô khoảng 102 triệu/m²;
    // mở bán mới khoảng 6.200 căn (giảm 40% so với cùng kỳ); bán được hơn 3.900 căn (giảm 33% theo quý, 66% so với cùng kỳ 2025)
    'https://doanhnhan.baophapluat.vn/nguon-cung-can-ho-ha-noi-quy-iii-2026-giam-40-thanh-khoan-di-xuong.html',
    'https://cafef.vn/chung-cu-giam-gia-nguoi-mua-van-de-dat-188261031202149232.chn',
    // CBRE quý III/2026 — sơ cấp TP.HCM khoảng 75 triệu/m² thông thuỷ, chưa VAT, phí bảo trì (giảm 2,3% theo quý, tăng 1% theo năm)
    'https://nguoiquansat.vn/gia-chung-cu-tp-hcm-giam-ve-muc-binh-quan-75-trieu-dong-m2-chu-dau-tu-day-manh-uu-dai-329317.html',
    // Đơn vị khác ra số khác (Cushman & Wakefield: sơ cấp Hà Nội khoảng 108 triệu/m²; VARS IRE: 79,3 / 88,3 triệu) → clip chỉ dùng CBRE, nói "theo CBRE".
    // Giá bình quân giảm một phần do thay đổi cơ cấu nguồn cung (dự án nào mở bán trong quý) — Dân Trí
    'https://index.vn/tin-tuc/chung-cu-ha-noi-gia-so-cap-108-trieu-dong-m2-nguoi-mua-chun-buoc',
    // Quý II/2026: lần đầu sau khoảng 4 năm giá thứ cấp Hà Nội giảm theo quý (không đưa vào voice)
    'https://cafebiz.vn/dien-bien-la-tren-thi-truong-can-ho-thu-cap-tai-ha-noi-176260708164922942.chn',
  ],
  // sec = khoảng giữa 2 mốc kết thúc câu của voice (clone bds-tin-nong-voice --speed 1.05, 54.6s):
  // 1.63 6.02 7.78 | 15.31 | 19.61 | 20.66 23.05 24.71 | 25.87 30.52 32.72 | 37.11 | 40.98 44.59 | 46.25 49.04 | 51.64 53.49 54.68 (+0.6 đệm)
  // B-roll màu (broll-hn-*.mp4): cắt từ video flycam Hà Nội kênh gửi 07/12, làm chậm cho dài hơn đoạn ~0,5s (xem CREDITS.md)
  segments: [
    {
      media: {kind: 'video', src: 'bds/tn001/broll-hn-day.mp4', credit: 'Flycam Hà Nội · Video: kênh gửi'},
      sec: 6.86,
      kinetic: 'Thứ cấp Hà Nội\n# ==khoảng 60 triệu/m²==\n−5% theo quý · −8% theo năm',
      facts: [{label: 'NGUỒN', value: 'CBRE QUÝ III/2026'}],
    },
    {
      media: {kind: 'image', src: 'bds/tn001/hcmc-panorama-2019.jpg', credit: 'TP.HCM lúc hoàng hôn · Ảnh minh hoạ · Lê Minh Phát / CC BY 2.0'},
      sec: 4.3,
      kinetic: 'Thứ cấp TP.HCM\n# ==khoảng 60 triệu/m²==\n−4% theo quý · gần đi ngang',
      doodle: 'circle',
    },
    {
      media: {kind: 'video', src: 'bds/tn001/broll-hn-tower.mp4', credit: 'Flycam Hà Nội · Video: kênh gửi'},
      sec: 5.1,
      kinetic: 'Nhà mới mở bán\n# Hà Nội ==86 triệu==\nTP.HCM khoảng 75 triệu/m²',
      facts: [{label: 'HÀ NỘI', value: 'GIẢM 9% THEO QUÝ'}],
    },
    {
      media: {kind: 'video', src: 'bds/tn001/broll-hn-bridge.mp4', credit: 'Flycam Hà Nội · Video: kênh gửi'},
      sec: 8.01,
      kinetic: 'Quý III · Hà Nội bán được\n# ==3.900 căn==\n−66% so với cùng kỳ',
      facts: [{label: 'ÁP LỰC', value: 'LÃI VAY CAO'}],
      doodle: 'underline',
    },
    {media: {kind: 'image', src: '', hint: ''}, sec: 4.39, kinetic: '# Nhưng…\ngiá ==bình quân== giảm\n≠ căn bạn nhắm rẻ đi'},
    {
      media: {kind: 'video', src: 'bds/tn001/broll-hn-hoan-kiem.mp4', credit: 'Flycam Hồ Gươm, nội đô Hà Nội · Video: kênh gửi'},
      sec: 7.48,
      kinetic: 'Tuỳ dự án mở bán trong quý\n# Nội đô Hà Nội\nnhà mới ==khoảng 102 triệu/m²==',
      doodle: 'arrow',
    },
    {
      media: {kind: 'image', src: 'bds/tn001/q7-tan-hung.jpg', credit: 'Phường Tân Hưng (Quận 7 cũ), TP.HCM · Ảnh minh hoạ · trungydang / CC BY 3.0'},
      sec: 4.45,
      kinetic: 'Báo cáo ghi giảm\n# Giá hợp đồng\n==tự mặc cả==',
      doodle: 'circle',
    },
    {media: {kind: 'image', src: '', hint: ''}, sec: 6.24, kinetic: 'Thông tin tham khảo\n# Không phải\n==lời khuyên đầu tư=='},
  ],
};

// ─── TN002 · TỪ 1/7/2027, 4 TRƯỜNG HỢP BỊ THU HỒI SỔ ĐỎ ─────────────────────
// Kênh gửi link Vietnamnet (07/12/2026); máy chủ không mở được báo → kiểm chứng qua trích đoạn Đại biểu Nhân dân, Thanh Niên,
// Đời sống & Pháp luật, Công lý, Người Quan Sát (xem refs + CREDITS). Kênh yêu cầu ảnh đất đai + khung ảnh to hơn → mediaSize 'large'.
export const tn002: Episode = {
  // Kênh 07/12: bỏ nhãn [chậm] — đọc đều tốc độ thường
  id: 'tn002',
  series: 'news',
  date: '09/12/2026',
  source: ['Nguồn: Luật Đất đai sửa đổi', 'qua báo ĐBND, Thanh Niên'],
  voice: 'bds/tn002/voice.wav', // clone giọng nam dẫn tin --ref voice-presets/bds-tin-nong-voice/segments/ref-10_76-17_42.wav --speed 1.05
  voiceSec: 57.2,
  sfx: 'light',
  mediaSize: 'large',
  mediaColor: true, // kênh 07/12: ảnh có màu, bỏ hiệu ứng đen trắng
  title: {
    headline: ['Từ 1/7/2027', '4 trường hợp', 'bị thu hồi sổ đỏ'],
    sec: 7.6, // hết câu hook 6.01s — zoom bản đồ cần ≥ 7,6s (đoạn 1 rút phần chênh)
    media: {kind: 'image', src: 'bds/tn002/ruong-bac-thang-sa-pa.jpg', credit: 'Ruộng bậc thang Sa Pa · Ảnh minh hoạ · Vivu Vietnam / CC BY-SA 4.0'},
  },
  // Mở đầu: bản đồ VN → ghim Hà Nội (Quốc hội thông qua luật) → toàn cảnh → toà nhà dựng 3D (dùng lại ảnh tn001)
  hookMap: {
    map: {vector: true, startAt: [108.6, 15.6], at: [105.84, 21.03], spanKm: [1700, 45], label: 'HÀ NỘI', sub: 'QUỐC HỘI THÔNG QUA LUẬT'},
    site: {media: {kind: 'image', src: 'bds/tn001/hanoi-skyline-nks.jpg'}, size: [1280, 720], at: [50, 36], zoom: [0.3, 2.2], label: 'LUẬT ĐẤT ĐAI', sub: 'HIỆU LỰC 1/7/2027'},
    build: {
      media: {kind: 'image', src: 'bds/tn001/hanoi-night-vertical.jpg', credit: 'Hà Nội · Ảnh minh hoạ · Quangnlnhe182394 / CC0', focus: '50% 50%'},
      lines: 'bds/tn001/hanoi-night-vertical-lines.png',
      outline: [[8, 61], [33, 61], [36, 64], [5, 64]],
      labels: [{text: 'ÁP DỤNG TOÀN QUỐC', at: [50, 18]}],
    },
  },
  cover: {
    media: {kind: 'image', src: 'bds/tn002/ruong-bac-thang-mu-cang-chai.jpg', focus: '28% 50%'},
    big: '4',
    over: ['TRƯỜNG', 'HỢP'],
    kicker: 'Bị thu hồi sổ đỏ · từ 1/7/2027',
    name: 'Luật Đất đai sửa đổi',
    place: 'Việt Nam',
  },
  // Công thức tin nóng: hook con số → tin chính (luật thông qua, 6 → 4 trường hợp) → 4 trường hợp → hệ quả không nộp sổ
  // → cú lật "Nhưng… bị thu hồi sổ chưa chắc là mất đất" → giải thích (đã sang tên đúng luật · cấp lại) → câu chốt 2 vế → "tham khảo" + câu hỏi.
  script: `Bốn trường hợp… sổ đỏ đã cấp vẫn có thể bị thu hồi. Quy định này áp dụng từ ngày một tháng bảy năm hai nghìn không trăm hai mươi bảy.
[thường] Ngày hai mươi mốt tháng mười một, Quốc hội thông qua Luật Đất đai sửa đổi, với bốn trăm sáu mươi sáu trên bốn trăm bảy mươi chín đại biểu tán thành. Luật hiện hành liệt kê sáu trường hợp thu hồi sổ, luật mới còn bốn.
[thường] Thứ nhất: Nhà nước thu hồi toàn bộ diện tích đất ghi trên sổ.
[thường] Thứ hai: sổ được cấp không đúng quy định, và có quyết định thu hồi của cơ quan có thẩm quyền.
[nhanh] Thứ ba: sổ bị Tòa án hoặc cơ quan có thẩm quyền tuyên hủy, thu hồi.
[thường] Thứ tư: đất bị đấu giá, giao cho người khác theo yêu cầu của Tòa án hay cơ quan thi hành án, mà người phải thi hành án không nộp lại sổ. Không giao nộp, cơ quan có thẩm quyền sẽ quyết định hủy sổ đã cấp.
Nhưng… bị thu hồi sổ, chưa chắc đã là mất đất.
[thường] Với sổ cấp sai, nếu người được cấp đã chuyển nhượng đúng quy định, thì không thuộc diện thu hồi. Thu hồi xong, cơ quan có thẩm quyền phải cấp lại sổ cho người có quyền sử dụng đất.
Tờ sổ thì có thể bị thu hồi. Còn thông tin trên sổ… nên kiểm tra ngay từ bây giờ.
[thường] Thông tin chỉ để tham khảo, không phải tư vấn pháp lý. Bạn đã từng kiểm tra lại thông tin trên sổ đỏ nhà mình chưa?`,
  refs: [
    // Bài kênh gửi (máy chủ cloud không mở được vietnamnet.vn — chưa đọc toàn văn)
    'https://vietnamnet.vn/tu-2027-4-truong-hop-bi-thu-hoi-so-do-2582316.html',
    // khoản 1 Điều 70 Luật Đất đai (sửa đổi): 4 trường hợp thu hồi GCN từ 1/7/2027; khoản 3 không nộp → hủy; khoản 4 cấp lại
    'https://daibieunhandan.vn/luat-dat-dai-sua-doi-4-truong-hop-thu-hoi-giay-chung-nhan-dat-dai-tu-1-7-2027-10444954.html',
    // Trường hợp thứ tư: đấu giá, giao QSDĐ theo yêu cầu Tòa án / thi hành án mà người phải thi hành án không nộp GCN
    'https://doisongphapluat.com.vn/4-truong-hop-thu-hoi-so-do-tu-1-7-2027-theo-luat-dat-dai-sua-doi-moi-nhat-a739972.html',
    'https://thanhnien.vn/nguoi-dan-can-luu-y-4-truong-hop-se-bi-thu-hoi-so-hong-185261207165522983.htm',
    'https://congly.vn/4-truong-hop-bi-nha-nuoc-thu-hoi-so-do-549026.html',
    // Thông qua 21/11/2026, 466/479 đại biểu (93,39%), 13 chương 112 điều, hiệu lực 1/7/2027
    'https://www.vietnamplus.vn/quoc-hoi-chinh-thuc-thong-qua-luat-dat-dai-sua-doi-voi-nhieu-diem-moi-post1149780.vnp',
    'https://moj.gov.vn/portal/tin-tuc/chi-tiet/quoc-hoi-thong-qua-luat-at-ai-sua-oi-toy2sz6bde.html',
    // Luật Đất đai 2024 hiện hành: 6 trường hợp thu hồi GCN (khoản 2 Điều 152)
    'https://hatinh.gov.vn/vi/bai-viet/6-truong-hop-so-do-se-bi-thu-hoi-tu-nam-2025',
    'https://dansinh.dantri.com.vn/dien-dan-dan-sinh/6-truong-hop-bi-thu-hoi-so-do-theo-luat-dat-dai-nam-2024-20240519120437937.htm',
  ],
  // sec = khoảng giữa 2 mốc kết thúc câu (clone --speed 1.05, 57.2s; dòng trống = +0,2s):
  // 2.84 6.01 | 12.46 15.7 15.9 | 18.85 19.06 | 23.39 23.6 | 26.7 26.88 | 33.36 36.54 | 39.16 39.37 | 43.45 47.29 | 48.94 51.7 51.91 | 54.63 57.3 (+0.6 đệm)
  segments: [
    {
      media: {kind: 'image', src: 'bds/tn002/quoc-hoi.jpg', credit: 'Nhà Quốc hội · Christophe95 / CC BY-SA 4.0'},
      sec: 8.3,
      kinetic: 'Thông qua 21/11/2026\n# ==Luật Đất đai==\n466/479 đại biểu tán thành',
      facts: [{label: 'LUẬT 2024', value: '6 TRƯỜNG HỢP THU HỒI SỔ'}],
    },
    {media: {kind: 'image', src: 'bds/tn002/ruong-bac-thang-mu-cang-chai.jpg', credit: 'Ruộng bậc thang Mù Cang Chải · Ảnh minh hoạ · Mebayluon Paragliding / CC BY-SA 4.0'}, sec: 3.16, kinetic: 'Trường hợp 1\n# ==Thu hồi toàn bộ==\ndiện tích đất ghi trên sổ'},
    {media: {kind: 'image', src: 'bds/tn002/khu-do-thi-ha-tien.jpg', credit: 'Đất trống ở Hà Tiên · Ảnh minh hoạ · Trương Thành Ý / CC BY 4.0'}, sec: 4.54, kinetic: 'Trường hợp 2\n# Cấp ==không đúng==\nquy định của pháp luật'},
    {media: {kind: 'image', src: 'bds/tn002/toa-an-ha-noi.jpg', credit: 'Toà án nhân dân TP Hà Nội · Ioe2015 / CC BY-SA 4.0'}, sec: 3.28, kinetic: 'Trường hợp 3 · Toà án\n# Bị ==tuyên hủy==\nhoặc bị cơ quan thu hồi'},
    {
      media: {kind: 'image', src: 'bds/tn002/dat-nen-cityland.jpg', credit: 'Minh hoạ · Lê Thanh Giảng / CC BY-SA 4.0'},
      sec: 9.72,
      kinetic: 'Trường hợp 4 · đấu giá\n# ==Không nộp lại sổ==\nngười phải thi hành án',
      facts: [{label: 'KHÔNG NỘP', value: 'CƠ QUAN QUYẾT ĐỊNH HỦY SỔ'}],
    },
    {media: {kind: 'image', src: '', hint: ''}, sec: 2.77, kinetic: '# Nhưng…\nbị thu hồi sổ\n≠ chắc chắn mất đất'},
    {
      media: {kind: 'image', src: 'bds/tn002/ruong-bac-thang-sa-pa.jpg', credit: 'Sa Pa · Ảnh minh hoạ · Vivu Vietnam / CC BY-SA 4.0'},
      sec: 7.92,
      kinetic: 'Sổ cấp sai nhưng đã sang tên\n# ==Không thu hồi==\ncấp sai → cấp lại đúng người',
    },
    {media: {kind: 'image', src: 'bds/tn001/hoang-mai-apartments.jpg', credit: 'Khu dân cư Hoàng Mai, Hà Nội · Ảnh minh hoạ · Vuong Tri Binh / CC BY-SA 4.0'}, sec: 4.62, kinetic: 'Tờ sổ có thể bị thu hồi\n# Thông tin trên sổ\n==kiểm tra ngay=='},
    {media: {kind: 'image', src: '', hint: ''}, sec: 5.89, kinetic: 'Thông tin tham khảo\n# Không phải\n==tư vấn pháp lý=='},
  ],
};

export const SEASON_TN: Episode[] = [tn001, tn002];
