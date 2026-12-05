/**
 * MÙA 1 · NHÀ CỦA SAO — 7 tập về bất động sản của người nổi tiếng nước ngoài.
 * Kịch bản đầy đủ + nguồn + shot list: src/bds/series/s1-nha-cua-sao.md
 *
 * Quy đổi VND dùng tỷ giá tham khảo ~26.000 VND/USD, ~30.000 VND/EUR, làm tròn xuống ("hơn", "gần").
 * KIỂM TRA LẠI tỷ giá ngày đăng nếu muốn ghi số chính xác.
 *
 * Mỗi segment: media.hint = cảnh cần tìm. Đặt file vào public/bds/epXXX/ rồi điền src.
 * voice: tạo bằng `npm run voice:bds "<script>" bds/epXXX/voice.wav` rồi điền đường dẫn.
 */
import type {Episode} from '../types';

const SRC = ['Nguồn: báo chí quốc tế', 'Hình ảnh tổng hợp'];

const img = (hint: string) => ({kind: 'image' as const, src: '', hint});
const vid = (hint: string) => ({kind: 'video' as const, src: '', hint});

// ─── TẬP 1 · RONALDO ────────────────────────────────────────────────────────
export const ep001: Episode = {
  id: 'ep001',
  series: 'celeb',
  date: '01/12/2026',
  source: ['Nguồn: idealista, báo chí', 'Bồ Đào Nha · Ảnh tổng hợp'],
  title: {
    headline: ['Xây xong biệt thự', '35 triệu euro,', 'Ronaldo lại muốn bán?'],
    sec: 6.59, // = hết 2 câu hook (giọng 1,3×) — mở đầu 3D cần ≥ 3,2s, tiêu đề hiện từ ~3,1s
    media: {kind: 'image', src: 'bds/ep001/villa-aerial.jpg', credit: 'Biệt thự của Ronaldo ở Cascais · Ảnh: tổng hợp', focus: '50% 45%'},
  },
  // Ảnh bìa 0,2s (thumbnail) — bộ edit ep003: số to vàng + ngôi sao xoá nền + tên to
  cover: {
    media: {kind: 'image', src: 'bds/ep001/villa-aerial.jpg', focus: '50% 50%'},
    big: '1.000',
    over: ['TỶ', 'ĐỒNG'],
    kicker: 'Biệt thự khoảng 35 triệu euro',
    name: 'Cristiano Ronaldo',
    place: 'Cascais, Bồ Đào Nha',
    cutout: 'bds/ep001/ronaldo-cutout.png',
    cutoutH: 780,
  },
  // Mở đầu mô hình 3D: ảnh phối cảnh ngang → ảnh dọc (scripts/bds-vertical.py) → nét vàng (bds-lineart.py --keep 0.08)
  hook3d: {
    media: {kind: 'image', src: 'bds/ep001/villa-render-vertical.jpg', credit: 'Phối cảnh thiết kế biệt thự · Nguồn: tổng hợp'},
    lines: 'bds/ep001/villa-render-vertical-lines.png',
    outline: [[10, 49], [97, 45], [98, 57], [14, 61]],
    labels: [
      {text: 'CASCAIS', at: [30, 26]},
      {text: 'GARA KHOẢNG 30 XE', at: [52, 68]},
      {text: 'CÁCH BIỂN KHOẢNG 200 M', at: [55, 75]},
    ],
  },
  // Kịch bản kể chuyện (công thức Rick's Clips): nghịch lý mở đầu → bối cảnh → đội vốn → cú lật → chốt bỏ ngỏ.
  // [chậm]/[nhanh]/[thường] và // là dấu nhấn nhá cho scripts/vieneu-voice.py (không đọc thành tiếng).
  script:
    '[chậm] Ronaldo vừa xây xong một trong những căn nhà đắt nhất Bồ Đào Nha. // Nhưng chỉ vài tuần sau, báo chí đưa tin… anh muốn bán nó. ' +
    '[thường] Căn biệt thự nằm ở Quinta da Marinha, thị trấn Cascais, cách bờ Đại Tây Dương chỉ khoảng hai trăm mét. ' +
    '[nhanh] Gara chứa khoảng ba mươi chiếc xe. Hồ bơi trong nhà. Hồ bơi ngoài trời. Phòng chiếu phim riêng. ' +
    '[thường] Đây được cho là nơi Ronaldo sẽ sống sau khi giải nghệ. ' +
    'Nhưng công trình cứ đội vốn. // Chi phí ước tính lên tới khoảng ba mươi lăm triệu euro, hơn một nghìn tỷ đồng. ' +
    '[chậm] Rồi khi căn nhà gần xong, một vấn đề lộ ra. ' +
    '[thường] Từ những khu đất xung quanh, người ta có thể nhìn vào bên trong. ' +
    '[nhanh] Theo báo idealista, Ronaldo tìm cách mua lại các khu đất bên cạnh. Nhưng không phải chủ đất nào cũng chịu bán. ' +
    '[chậm] Và căn nhà ba mươi lăm triệu euro… được cho là đang được rao bán. ' +
    '[thường] Tiền mua được gara ba mươi chiếc xe. // Nhưng chưa chắc mua được sự riêng tư. ' +
    'Tập sau, mình xem Messi chọn nhà ở Mỹ ra sao nhé.',
  refs: [
    'https://www.idealista.pt/en/news/luxury-real-estate-in-portugal/2026/01/14/73335-cristiano-ronaldo-s-eu35-million-cascais-mansion-finally-ready-far-above',
    'https://www.idealista.pt/en/news/node/73401',
    'https://www.idealista.pt/en/news/luxury-real-estate-in-portugal/2026/01/21/73517-cristiano-ronaldo-puts-his-eu35-million-cascais-mansion-up-for-sale-over',
    'https://www.portugal.com/news/ronaldo-lists-e35-million-cascais-mansion-just-weeks-after-completion-over-privacy-concerns/',
  ],
  // Ảnh căn biệt thự: flycam (villa-aerial) + 2 ảnh phối cảnh thiết kế (render) — nguồn tổng hợp.
  // Ảnh Ronaldo: Wikimedia Commons (bắt buộc ghi tác giả). Chi tiết: public/bds/ep001/CREDITS.md
  // sec = khoảng giữa 2 mốc kết thúc câu của voice (VieNeu --speed 1.3, 40.5s):
  // 3.12 6.59 | 11.24 | 12.52 13.26 14.13 14.92 | 17.48 | 18.7 21.97 | 24.43 27.21 | 29.97 31.45 | 34.85 | 36.58 38.12 40.58
  segments: [
    {
      media: {kind: 'image', src: 'bds/ep001/villa-aerial.jpg', credit: 'Biệt thự của Ronaldo ở Cascais · Ảnh: tổng hợp', focus: '50% 60%', zoom: 1.25},
      sec: 4.65,
      facts: [{label: 'VỊ TRÍ', value: 'CASCAIS · BỒ ĐÀO NHA'}, {label: 'CÁCH BIỂN', value: 'KHOẢNG 200 M'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep001/villa-render-couple.jpg', credit: 'Ảnh phối cảnh thiết kế · Nguồn: tổng hợp', focus: '85% 60%'},
      sec: 3.68,
      facts: [{label: 'GARA', value: 'KHOẢNG 30 XE'}, {label: 'TIỆN ÍCH', value: '2 HỒ BƠI · RẠP PHIM'}],
    },
    {media: {kind: 'image', src: 'bds/ep001/ronaldo-portrait-2.jpg', credit: 'Cristiano Ronaldo, 2023 · Mehdi Marizad / CC BY 4.0', focus: '50% 30%'}, sec: 2.56},
    {
      media: {kind: 'image', src: 'bds/ep001/villa-render-front.jpg', credit: 'Ảnh phối cảnh thiết kế · Nguồn: tổng hợp', focus: '35% 50%'},
      sec: 4.49,
      facts: [{label: 'CHI PHÍ', value: 'KHOẢNG 35 TRIỆU EURO'}, {label: 'QUY ĐỔI', value: 'HƠN 1.000 TỶ ĐỒNG'}],
    },
    // "nhìn vào từ xung quanh" → soi vào toà nhà hàng xóm góc trên phải ảnh flycam
    {media: {kind: 'image', src: 'bds/ep001/villa-aerial.jpg', credit: 'Biệt thự của Ronaldo ở Cascais · Ảnh: tổng hợp', focus: '100% 0%', zoom: 1.9}, sec: 5.24},
    {
      // "mua lại các khu đất bên cạnh" → soi vào khu đất / bãi xe phía sau
      media: {kind: 'image', src: 'bds/ep001/villa-aerial.jpg', credit: 'Biệt thự của Ronaldo ở Cascais · Ảnh: tổng hợp', focus: '30% 0%', zoom: 1.6},
      sec: 4.24,
      facts: [{label: 'NGUỒN', value: 'IDEALISTA · 01/2026'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep001/villa-render-front.jpg', credit: 'Ảnh phối cảnh thiết kế · Nguồn: tổng hợp', focus: '85% 50%'},
      sec: 3.4,
      facts: [{label: 'TÌNH TRẠNG', value: 'ĐƯỢC CHO LÀ RAO BÁN'}],
    },
    {media: {kind: 'image', src: 'bds/ep001/ronaldo-portrait.jpg', credit: 'Cristiano Ronaldo, 2023 · Mehrdad Esfahani / SNN (Commons)', focus: '50% 25%'}, sec: 5.73},
  ],
  voice: 'bds/ep001/voice.wav', // VieNeu giọng bds-news-voice — npm run voice:vieneu -- --episode ep001 --speed 1.3 (kênh chọn nhịp nhanh hơn)
  voiceSec: 40.5,
};

// ─── TẬP 2 · MESSI ──────────────────────────────────────────────────────────
// Ảnh: public/bds/ep002/CREDITS.md. Kiểm chứng số liệu: xem refs + ghi chú cuối file CREDITS.
export const ep002: Episode = {
  id: 'ep002',
  series: 'celeb',
  date: '03/12/2026',
  source: ['Nguồn: Ara, Periódico de Ibiza,', 'AFP, CBS · Ảnh tổng hợp'],
  title: {
    headline: ['Messi chi hơn 300 tỷ', 'mua biệt thự Ibiza', 'rồi gặp rắc rối gì?'],
    sec: 6.0, // = hết 3 câu hook (giọng 1,3×) — mở đầu 3D cần ≥ 3,2s, tiêu đề hiện từ ~3,1s
    media: {kind: 'image', src: 'bds/ep002/messi-inter-miami.jpg', credit: 'Lionel Messi · Ảnh: tổng hợp', focus: '55% 30%'},
  },
  // Ảnh bìa 0,2s (thumbnail) — bộ edit ep003: số to vàng + ngôi sao xoá nền + tên to
  cover: {
    media: {kind: 'image', src: 'bds/ep002/ibiza-messi-villa-aerial.jpg', focus: '40% 35%'},
    big: '300',
    over: ['TỶ', 'ĐỒNG'],
    kicker: 'Biệt thự Cala Tarida · Ibiza',
    name: 'Lionel Messi',
    place: 'Ibiza, Tây Ban Nha',
    cutout: 'bds/ep002/messi-cutout.png',
    cutoutH: 780,
  },
  // Mở đầu mô hình 3D: flycam biệt thự → ảnh dọc (scripts/bds-vertical.py) → nét vàng (bds-lineart.py --keep 0.08)
  hook3d: {
    media: {kind: 'image', src: 'bds/ep002/ibiza-villa-vertical.jpg', credit: 'Biệt thự của Messi ở Ibiza (theo báo chí) · Ảnh: tổng hợp'},
    lines: 'bds/ep002/ibiza-villa-vertical-lines.png',
    outline: [[4, 25], [96, 29], [97, 57], [1, 52]],
    labels: [
      {text: 'NHÀ CHÍNH KHOẢNG 568 M²', at: [40, 19]},
      {text: 'HỒ BƠI KHOẢNG 92 M²', at: [66, 63]},
    ],
  },
  // Công thức kể chuyện: hook nghịch lý có số → mức cược → bối cảnh → cú lật "Nhưng" (~45%) → leo thang → câu chốt → liệt kê nhanh → câu hỏi + tập sau.
  script:
    '[chậm] Tám Quả bóng Vàng. Một chức vô địch World Cup. ' +
    '// Và một căn nhà hơn ba trăm tỷ đồng… từng không được cấp phép để ở. ' +
    '[thường] Năm hai nghìn không trăm hai mươi hai, Messi mua một biệt thự khoảng mười một triệu euro ở Cala Tarida, bờ tây đảo Ibiza, Tây Ban Nha. ' +
    'Ibiza là hòn đảo nghỉ dưỡng nổi tiếng bậc nhất Địa Trung Hải, nơi giới siêu giàu tìm đến để trốn khỏi ống kính. ' +
    'Gia đình Messi rất kín tiếng. Bên trong căn nhà gần như chưa từng được công khai. ' +
    '[chậm] Nhưng mua xong, rắc rối mới bắt đầu. ' +
    '[thường] Theo báo chí Tây Ban Nha, chính quyền địa phương từ chối cấp giấy phép cuối cùng, vì có những phòng xây thêm trong gara, không có trong bản thiết kế được duyệt. ' +
    '[nhanh] Rồi tháng tám năm hai nghìn không trăm hai mươi tư, một nhóm hoạt động khí hậu phun sơn đỏ và đen lên khắp bức tường trắng. ' +
    'Họ gọi đây là biệt thự trái phép, và phản đối lượng khí thải của giới siêu giàu. ' +
    '[chậm] Tiền mua được sự riêng tư. // Nhưng chưa chắc mua được sự yên bình. ' +
    '[nhanh] Và đó chưa phải tất cả. Ở Mỹ, Messi có dinh thự khoảng mười phẩy bảy lăm triệu đô ở Fort Lauderdale, cách sân Inter Miami chừng tám cây số. ' +
    'Một căn hộ ở tòa tháp Porsche Design, nơi thang máy chở cả ô tô lên tận cửa nhà. ' +
    'Và ngôi nhà ở Castelldefels, gắn bó suốt thời khoác áo Barca. ' +
    '[thường] Theo bạn, căn nào đẹp nhất: Ibiza, Miami hay Barcelona? // Comment ngay, và follow để xem tập sau: căn penthouse của Beckham!',
  refs: [
    // Ibiza: mua 02/2022, khoảng 11 triệu euro, Cala Tarida (Sant Josep); bị từ chối giấy phép cuối vì phòng xây thêm trong gara
    'https://es.ara.cat/gente/messi-compra-finca-legalizar-ibiza-11-millones-euros_1_4479820.html',
    'https://periodicodeibiza.es/pitiusas/ibiza-news/2022/09/07/1787759/messi-buys-mansion-for-million-ibiza-without-legalisation.html',
    'https://www.lanacion.com.ar/propiedades/casas-y-departamentos/a-un-mes-del-mundial-messi-compro-una-mega-casa-en-ibiza-pero-un-problema-no-lo-deja-habitarla-en-nid20102022/',
    // Nhà chính khoảng 568 m², hồ bơi khoảng 92 m² (theo La Nación 08/2024, ảnh từ portfolio Romano Arquitectura)
    'https://www.lanacion.com.ar/propiedades/casas-y-departamentos/como-es-la-mansion-de-messi-que-vandalizaron-en-ibiza-nid06082024/',
    // Phun sơn: 06/08/2024, nhóm Futuro Vegetal, sơn đỏ + đen, gọi là "biệt thự trái phép", dẫn báo cáo Oxfam về khí thải của 1% giàu nhất
    'https://www.thelocal.es/20240806/climate-activists-target-messis-mansion-in-spains-ibiza',
    'https://www.news24.com/business/climate-future/news/climate-activists-target-messis-mansion-in-spains-ibiza-20240806',
    // Fort Lauderdale: 10,75 triệu USD, deed 01/09/2023, Bay Colony, 8 phòng ngủ, ~5 dặm tới sân Inter Miami
    'https://www.cbsnews.com/miami/news/messi-buys-10-75-million-dollar-mansion-in-fort-lauderdale-officially-a-south-florida-resident',
    'https://www.nbcmiami.com/news/local/lionel-messi-buys-10-75-million-waterfront-mansion-in-fort-lauderdale/3109709/',
    // Porsche Design Tower (Sunny Isles Beach): mua 2019 khoảng 5 triệu USD; sau rao khoảng 7,75 triệu USD — clip KHÔNG nêu giá vì nguồn lệch nhau
    'https://www.carproperty.com/soccer-legend-lionel-messi-porsche-design-tower-co-ad13934516.htm',
    // Castelldefels (khu Bellamar), vẫn giữ sau khi rời Barca
    'https://housing.com/news/lionel-messis-house-barcelona',
    // 8 Quả bóng Vàng (2023 là lần thứ 8; 2024 Rodri, 2025 Dembélé, 2026 Kane) · World Cup 2022 (2026 thua Tây Ban Nha ở chung kết)
    'https://ballondor.com/winners',
    'https://en.wikipedia.org/wiki/2026_FIFA_World_Cup_final',
  ],
  // sec = khoảng giữa 2 mốc kết thúc câu của voice (VieNeu --speed 1.3, 56.0s):
  // 0.84 2.37 5.97 | 12.02 | 16.8 (chia đôi) | 18.12 20.05 | 21.99 | 28.49 | 32.55 35.28 | 36.75 38.58 | 39.79 44.45 | 47.35 | 50.21 | 53.03 56.08
  segments: [
    {
      media: {kind: 'image', src: 'bds/ep002/ibiza-iss.jpg', credit: 'Đảo Ibiza nhìn từ trạm ISS · Ảnh: NASA (public domain)', focus: '50% 50%'},
      sec: 6.02,
      facts: [{label: 'GIÁ MUA', value: 'KHOẢNG 11 TRIỆU EURO'}, {label: 'VỊ TRÍ', value: 'CALA TARIDA · IBIZA'}],
    },
    // "nơi giới siêu giàu tìm đến" → Villa Solstice (biệt thự cho thuê ở Ibiza, KHÔNG phải nhà Messi) → bắt buộc ghi "minh hoạ"
    {media: {kind: 'image', src: 'bds/ep002/ibiza-villa-solstice.jpg', credit: 'Villa Solstice, Ibiza · Ảnh minh hoạ', focus: '40% 40%'}, sec: 2.39},
    {media: {kind: 'image', src: 'bds/ep002/ibiza-villa-solstice.jpg', credit: 'Villa Solstice, Ibiza · Ảnh minh hoạ', focus: '85% 85%', zoom: 1.7}, sec: 2.39},
    {
      media: {kind: 'image', src: 'bds/ep002/ibiza-messi-villa-aerial.jpg', credit: 'Biệt thự của Messi ở Ibiza (theo báo chí) · Ảnh: tổng hợp', focus: '50% 35%'},
      sec: 3.25,
      facts: [{label: 'NHÀ CHÍNH', value: 'KHOẢNG 568 M²'}],
    },
    {media: {kind: 'image', src: 'bds/ep002/ibiza-vandalised.jpg', credit: 'Biệt thự của Messi ở Ibiza · Ảnh: Futuro Vegetal / báo chí', focus: '50% 15%', zoom: 1.5}, sec: 1.94},
    {
      media: {kind: 'image', src: 'bds/ep002/ibiza-vandalised.jpg', credit: 'Biệt thự của Messi ở Ibiza · Ảnh: Futuro Vegetal / báo chí', focus: '0% 30%', zoom: 1.3},
      sec: 6.5,
      facts: [{label: 'GIẤY PHÉP CUỐI', value: 'BỊ TỪ CHỐI (2022)'}, {label: 'LÝ DO', value: 'XÂY THÊM TRONG GARA'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep002/ibiza-vandalised.jpg', credit: 'Ảnh: Futuro Vegetal / báo chí · 08/2024', focus: '50% 60%'},
      sec: 6.79,
      facts: [{label: 'BIẾN CỐ', value: '08/2024 · BỊ PHUN SƠN'}],
    },
    {media: {kind: 'image', src: 'bds/ep002/messi-portrait-021.jpg', credit: 'Lionel Messi, 2025 · Bryan Berlin / CC BY-SA 4.0', focus: '35% 22%'}, sec: 3.3},
    {
      media: {kind: 'image', src: 'bds/ep002/fort-lauderdale-aerial.jpg', credit: 'Dinh thự ở Fort Lauderdale, Florida · Ảnh: tổng hợp', focus: '35% 60%'},
      sec: 5.87,
      facts: [{label: 'FLORIDA · MỸ', value: 'KHOẢNG 10,75 TRIỆU USD'}, {label: 'MUA', value: '09/2023 · 8 PHÒNG NGỦ'}],
    },
    // TODO: đổi sang ảnh thang máy chở xe / căn hộ Porsche Design Tower khi có file (porsche-tower-*.jpg)
    {
      media: {kind: 'image', src: 'bds/ep002/messi-inter-miami.jpg', credit: 'Lionel Messi · Inter Miami · Ảnh: tổng hợp', focus: '60% 30%'},
      sec: 2.9,
      facts: [{label: 'MIAMI · MỸ', value: 'PORSCHE DESIGN TOWER'}],
    },
    // Có ảnh nhà Castelldefels (castelldefels-house.jpg) thì có thể đổi
    {
      media: {kind: 'image', src: 'bds/ep002/messi-barca-shirt.jpg', credit: 'Messi thời khoác áo Barca · Ảnh: tổng hợp', focus: '50% 30%'},
      sec: 2.86,
      facts: [{label: 'BARCELONA', value: 'CASTELLDEFELS'}],
    },
    {media: {kind: 'image', src: 'bds/ep002/messi-family-copa.jpg', credit: 'Messi và gia đình · Ảnh: tổng hợp', focus: '50% 40%'}, sec: 5.87},
  ],
  voice: 'bds/ep002/voice.wav', // VieNeu giọng bds-news-voice — npm run voice:vieneu -- --episode ep002 --speed 1.3 (kênh chọn nhịp nhanh hơn)
  voiceSec: 56.0,
};

// ─── TẬP 3 · BECKHAM ────────────────────────────────────────────────────────
// Ảnh: public/bds/ep003/CREDITS.md (Wikimedia Commons, ghi tác giả + giấy phép). Kiểm chứng số liệu: refs + bảng cuối CREDITS.
export const ep003: Episode = {
  id: 'ep003',
  series: 'celeb',
  date: '05/12/2026',
  source: ['Nguồn: NY Post, báo Anh', 'Hình ảnh tổng hợp'],
  title: {
    headline: ['Beckham bán penthouse', 'Zaha Hadid ở Miami,', 'chênh gần 5 triệu đô'],
    sec: 5.02, // = hết câu hook đầu tiên
  },
  // Ảnh bìa 0,2s (thumbnail) — mẫu: số to vàng + tên to + nhãn địa điểm
  cover: {
    media: {kind: 'image', src: 'bds/ep003/otm-night.jpg', focus: '45% 50%'},
    big: '24,6',
    over: ['TRIỆU', 'USD'],
    kicker: 'Penthouse Zaha Hadid · tầng 59',
    name: 'David Beckham',
    place: 'Miami, Mỹ',
    cutout: 'bds/ep003/beckham-unicef-cutout.png',
  },
  // Mở đầu mô hình 3D: đường bao vàng quanh các tầng trên cùng → nét vàng của tháp → ảnh thật
  hook3d: {
    media: {kind: 'image', src: 'bds/ep003/otm-night.jpg', credit: 'Tòa One Thousand Museum, Miami · Rob Olivera / CC BY 2.0', focus: '45% 50%'},
    lines: 'bds/ep003/otm-night-lines.png',
    outline: [[39.6, 20.6], [52.4, 21.4], [54.2, 26.5], [37.9, 26.5]],
    labels: [
      {text: 'TẦNG 59', at: [46, 15.5]},
      {text: 'KHOẢNG 855 M²', at: [66, 28]},
      {text: '62 TẦNG', at: [22, 46]},
    ],
  },
  // Công thức kể chuyện: hook có hành trình + con số → bối cảnh (mua 2020) → chi tiết nhanh → nối Inter Miami / tập Messi
  // → cú lật "Nhưng" (~45%: vô địch xong 2 tháng thì bán) → các căn khác → chuyện bên lề (cái hồ ở Cotswolds) → câu chốt → câu hỏi + tập sau.
  script:
    '[chậm] Từ cậu bé đá bóng ở Đông London… đến ông chủ một câu lạc bộ vô địch nước Mỹ. ' +
    '// Và căn penthouse Beckham chọn giữa Miami… vừa được bán, chênh gần năm triệu đô. ' +
    '[thường] Năm hai nghìn không trăm hai mươi, công ty của nhà Beckham mua nguyên tầng năm mươi chín tòa One Thousand Museum, khoảng mười chín phẩy tám triệu đô. ' +
    'Tòa tháp sáu mươi hai tầng do kiến trúc sư Zaha Hadid thiết kế. ' +
    '[nhanh] Năm phòng ngủ. Và trên nóc tòa nhà… có cả sân đỗ trực thăng. ' +
    '[thường] Cùng năm đó, Inter Miami, đội bóng Beckham đồng sở hữu, đá mùa giải MLS đầu tiên. ' +
    'Rồi Messi tới, như tập trước mình đã kể. Tháng mười hai năm ngoái, Inter Miami vô địch MLS Cup. ' +
    '[chậm] Nhưng chỉ hai tháng sau chức vô địch… căn penthouse được bán. ' +
    '[thường] Giá khoảng hai mươi tư phẩy sáu triệu đô. Chênh khoảng bốn phẩy tám triệu, chưa trừ chi phí. ' +
    '[nhanh] Ở London, căn nhà phố Holland Park mua năm hai nghìn không trăm mười ba, theo báo Anh khoảng ba mươi mốt phẩy năm triệu bảng. ' +
    'Ở vùng quê Cotswolds, trang trại mua năm hai nghìn không trăm mười sáu, khoảng sáu phẩy mười lăm triệu bảng. ' +
    '[thường] Ở đó, họ xin đào một hồ nhân tạo. Hàng xóm gọi là quái vật, hội đồng địa phương từ chối lần đầu. ' +
    'Lần sau mới được duyệt, kèm điều kiện xây hầm trú đông cho động vật hoang dã. ' +
    '[chậm] Bán nhà ở Miami thì chênh vài triệu đô. // Còn ở quê nhà nước Anh… đào cái hồ cũng phải xin hai lần. ' +
    '[thường] Theo bạn, căn nào đáng sống nhất? // Comment ngay, và follow để xem tập sau: biệt thự ven biển của Taylor Swift!',
  refs: [
    // Penthouse: Beckham Brand Limited mua 2020 khoảng 19,8 triệu USD (hồ sơ nhà đất, theo NY Post); bán 02/2026 khoảng 24,6 triệu USD (24,625 triệu);
    // nguyên tầng 59, 5 phòng ngủ, 6,5 phòng tắm, khoảng 9.200 sqft (~855 m²) — có báo ghi 11.046 sqft (gồm sân hiên?) → dùng "khoảng"
    'https://therealdeal.com/miami/2026/02/06/david-victoria-beckham-sell-miami-penthouse-for-25-million',
    'https://hauteliving.com/realestate/celebrity-news/beckham-25m-penthouse-sale-one-thousand-museum',
    'https://e.vnexpress.net/news/sports/football/david-beckham-sells-miami-penthouse-for-24-6m-5040038.html',
    'https://www.hellomagazine.com/homes/883031/david-beckham-sells-198-million-miami-penthouse/',
    'https://www.cladglobal.com/CLADnews/architecture-design/Beckhams-sell-penthouse-in-Zaha-Hadids-One-Thousand-Museum-as-Miami-luxury-residential-market-continues-to-boom/362337',
    'https://tribune.com.pk/story/2594014/david-and-victoria-beckham-sell-miami-penthouse-for-25m-net-48m-profit',
    // Tòa One Thousand Museum: 62 tầng, 83 căn, sân đỗ trực thăng trên nóc; tòa nhà ở chọc trời đầu tiên & cuối cùng của Zaha Hadid ở Tây bán cầu; hoàn thành 2019–2020
    'https://www.designboom.com/architecture/one-thousand-museum-zaha-hadid-residential-skyscraper-miami-07-02-2019/',
    'https://archinect.com/news/article/150206068/zaha-hadid-s-one-thousand-museum-miami-tower-officially-completed',
    'https://en.wikipedia.org/wiki/One_Thousand_Museum',
    // Inter Miami: mùa MLS đầu tiên 2020; vô địch MLS Cup 06/12/2025 (thắng Vancouver 3–1); Beckham đồng sở hữu cùng Jorge & Jose Mas
    'https://www.aljazeera.com/sports/2025/12/7/lionel-messi-inter-miami-defeat-vancouver-to-win-first-mls-cup-title',
    'https://www.si.com/soccer/david-beckham-unprecedented-feat-lionel-messi-inter-miami-mls-cup',
    'https://en.wikipedia.org/wiki/Inter_Miami_CF',
    // Beckham sinh ở Leytonstone (Đông London)
    'https://en.wikipedia.org/wiki/David_Beckham',
    // Holland Park: mua 2013, khoảng 31,5 triệu bảng (báo Anh; giá các báo lệch nhau 24–31,5 triệu) · Cotswolds (gần Great Tew): mua 12/2016, khoảng 6,15 triệu bảng
    'https://www.padmagazine.co.uk/celebrities/david-beckham-house-inside-his-cotswolds-retreat-and-london-home/',
    'https://www.loveproperty.com/gallerylist/147134/at-home-with-the-beckhams-the-familys-incredible-property-portfolio',
    // Hồ nhân tạo (2020): hội đồng West Oxfordshire từ chối lần đầu (bảo vệ động vật hoang dã), sau duyệt kèm điều kiện xây hibernacula (hầm trú đông);
    // vài hàng xóm gọi là "monstrous". (03/2026 lại có hàng xóm phàn nàn kế hoạch giăng đèn quanh hồ — không đưa vào voice.)
    'https://www.hellomagazine.com/homes/2020072293945/david-victoria-beckham-home-plans-for-lake-rejected/',
    'https://www.hellomagazine.com/homes/369755/david-victoria-beckham-planning-permission-lake-cotswolds-house',
    'https://www.banburyguardian.co.uk/news/people/beckhams-win-consent-91m-lake-their-great-tew-home-and-they-can-have-fish-after-all-2951406',
    'https://www.rte.ie/entertainment/2026/0327/1565560-neighbour-complains-about-beckhams-plans-for-lighting',
  ],
  // sec = mốc kết thúc câu của voice (tăng tốc 1,10×): 5.02 10.12 16.85 19.96 20.91 23.58 28.24 30.51 33.87 37.68 39.76 42.05 46.75 51.03 52.99 56.24 59.95 62.45 66.41 68.42 72.34 (+0.6 đệm)
  segments: [
    {media: {kind: 'image', src: 'bds/ep003/otm-sky.jpg', credit: 'Tòa One Thousand Museum, Miami · Phillip Pessar / CC BY 2.0', focus: '50% 50%'}, sec: 5.1},
    {
      media: {kind: 'image', src: 'bds/ep003/otm-street.jpg', credit: 'One Thousand Museum · Teoamez / CC BY-SA 4.0', focus: '50% 0%'},
      sec: 6.73,
      facts: [{label: 'MUA', value: '2020 · KHOẢNG 19,8 TRIỆU USD'}, {label: 'QUY ĐỔI', value: 'HƠN 500 TỶ ĐỒNG'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep003/otm-base.jpg', credit: 'One Thousand Museum · Teoamez / CC BY-SA 4.0', focus: '50% 45%'},
      sec: 3.11,
      facts: [{label: 'KIẾN TRÚC SƯ', value: 'ZAHA HADID · 62 TẦNG'}],
    },
    // Ảnh kênh gửi: không gian bên trong tòa (có vẻ là khu tiện ích chung, không chắc là căn tầng 59) → bắt buộc ghi "minh hoạ"
    {
      media: {kind: 'image', src: 'bds/ep003/one-thousand-museum-interior.jpg', credit: 'Bên trong tòa One Thousand Museum · Ảnh minh hoạ', focus: '50% 50%'},
      sec: 3.62,
      facts: [{label: 'TẦNG 59', value: '5 PHÒNG NGỦ · KHOẢNG 855 M²'}, {label: 'TRÊN NÓC', value: 'SÂN ĐỖ TRỰC THĂNG'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep003/nu-stadium.jpg', credit: 'Sân Nu Stadium của Inter Miami · Cuban Boy / CC0', focus: '50% 50%'},
      sec: 4.66,
      facts: [{label: 'INTER MIAMI', value: 'MÙA MLS ĐẦU TIÊN: 2020'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep003/beckham-messi-mls-cup.jpg', credit: 'Jorge Mas, Jose Mas, Messi, Beckham · Ảnh: tổng hợp', focus: '72% 35%'},
      sec: 5.63,
      facts: [{label: 'MLS CUP 2025', value: 'VÔ ĐỊCH · 12/2025'}],
    },
    {media: {kind: 'image', src: 'bds/ep003/otm-tower-white.jpg', credit: 'One Thousand Museum · Rob Olivera / CC BY 2.0', focus: '50% 30%'}, sec: 3.81},
    {
      media: {kind: 'image', src: 'bds/ep003/miami-skyline-bay.jpg', credit: 'Miami nhìn từ vịnh Biscayne · Ảnh minh hoạ · Wilfredo Rodríguez / CC0', focus: '60% 50%'},
      sec: 4.37,
      facts: [{label: 'BÁN', value: '02/2026 · KHOẢNG 24,6 TRIỆU USD'}, {label: 'CHÊNH LỆCH', value: 'KHOẢNG 4,8 TRIỆU USD (CHƯA TRỪ PHÍ)'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep003/holland-park-street.jpg', credit: 'Phố Holland Park, London · Ảnh minh hoạ · David Anstiss / CC BY-SA 2.0', focus: '50% 50%'},
      sec: 4.7,
      facts: [{label: 'LONDON · MUA 2013', value: 'KHOẢNG 31,5 TRIỆU BẢNG'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep003/great-tew-cottages.jpg', credit: 'Làng Great Tew, Cotswolds · Ảnh minh hoạ · Derek Harper / CC BY-SA 2.0', focus: '50% 50%'},
      sec: 4.28,
      facts: [{label: 'COTSWOLDS · MUA 2016', value: 'KHOẢNG 6,15 TRIỆU BẢNG'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep003/great-tew-parkland.jpg', credit: 'Đồng quê Great Tew · Ảnh minh hoạ · Derek Harper / CC BY-SA 2.0', focus: '50% 50%'},
      sec: 5.21,
      facts: [{label: 'HỒ NHÂN TẠO (2020)', value: 'BỊ TỪ CHỐI LẦN ĐẦU'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep003/great-tew-parkland.jpg', credit: 'Đồng quê Great Tew · Ảnh minh hoạ · Derek Harper / CC BY-SA 2.0', focus: '30% 60%', zoom: 1.5},
      sec: 3.71,
      facts: [{label: 'ĐIỀU KIỆN', value: 'HẦM TRÚ ĐÔNG CHO ĐỘNG VẬT'}],
    },
    {media: {kind: 'image', src: 'bds/ep003/beckham-unicef.jpg', credit: 'David Beckham · Soccer Aid for Unicef / CC BY 3.0', focus: '50% 30%'}, sec: 6.46},
    {media: {kind: 'image', src: 'bds/ep003/beckham-victoria-mls-cup.jpg', credit: 'David & Victoria Beckham · MLS Cup 2025 · Ảnh: tổng hợp', focus: '70% 30%'}, sec: 6.53},
  ],
  voice: 'bds/ep003/voice.wav', // VieNeu giọng bds-news-voice (ref-5s) + tăng tốc 1,10× — BẢN THỬ, chờ kênh nghe duyệt phát âm
  voiceSec: 72.2,
};

// ─── TẬP 4 · TAYLOR SWIFT ───────────────────────────────────────────────────
// Ảnh: public/bds/ep004/CREDITS.md (Wikimedia Commons, ghi tác giả + giấy phép). Kiểm chứng số liệu: refs + bảng cuối CREDITS.
export const ep004: Episode = {
  id: 'ep004',
  series: 'celeb',
  date: '07/12/2026',
  source: ['Nguồn: Boston Globe, NHPR,', 'báo Mỹ · Ảnh tổng hợp'],
  title: {
    headline: ['Taylor Swift mua nhà', 'hơn 460 tỷ tiền mặt,', '“Thuế Taylor Swift”?'],
    sec: 6.08, // = hết 3 câu hook (giọng 1,3×) — mở đầu 3D cần ≥ 3,2s
  },
  // Ảnh bìa 0,2s — số to vàng + ngôi sao xoá nền + tên to (bộ edit ep003)
  cover: {
    media: {kind: 'image', src: 'bds/ep004/holiday-house.jpg', focus: '12% 45%'},
    big: '17,75',
    over: ['TRIỆU', 'USD'],
    kicker: 'High Watch · trả tiền mặt',
    name: 'Taylor Swift',
    place: 'Rhode Island, Mỹ',
    cutout: 'bds/ep004/swift-cutout.png',
  },
  // Mở đầu mô hình 3D: ảnh thật (căn trắng trên đồi) → ảnh dọc (bds-vertical.py) → nét vàng (bds-lineart.py --keep 0.08)
  hook3d: {
    media: {kind: 'image', src: 'bds/ep004/high-watch-vertical.jpg', credit: 'Biệt thự High Watch (căn trắng trên đồi) · JJBers / CC BY 2.0'},
    lines: 'bds/ep004/high-watch-vertical-lines.png',
    outline: [[17, 30.5], [61, 29], [61, 39.5], [17, 40]],
    labels: [
      {text: 'KHOẢNG 2 HA · ĐỈNH ĐỒI', at: [40, 23]},
      {text: 'XÂY KHOẢNG 1930', at: [26, 47]},
      {text: 'HƠN 200 M BỜ BIỂN', at: [62, 64]},
    ],
  },
  // Công thức: hook số + nghịch lý → bối cảnh (2013, tiền mặt) → chi tiết nhanh → nối tập Beckham → chủ cũ Harkness + bài hát (đố)
  // → cú lật "Nhưng" (~55%: "thuế Taylor Swift" 2026) → vụ kiện → câu chốt 2 vế → câu đố + tập sau.
  script:
    '[chậm] Mười bảy phẩy bảy lăm triệu đô. Trả bằng tiền mặt. ' +
    '// Và căn nhà của Taylor Swift… từng khiến cả thị trấn bàn tán. ' +
    '[thường] Năm hai nghìn không trăm mười ba, Taylor Swift mua biệt thự High Watch ở Watch Hill, bang Rhode Island, bờ đông nước Mỹ. ' +
    'Theo báo Mỹ, cô trả toàn bộ bằng tiền mặt, hơn bốn trăm sáu mươi tỷ đồng. ' +
    'Đây được xem là căn nhà riêng đắt nhất bang Rhode Island. ' +
    '[nhanh] Khu đất khoảng hai héc ta trên đỉnh đồi. Hơn hai trăm mét bờ biển. Nhà rộng hơn một nghìn mét vuông, xây từ khoảng năm một nghìn chín trăm ba mươi. ' +
    '[thường] Tập trước, Beckham bán penthouse chênh gần năm triệu đô. Còn Taylor giữ căn này đã hơn mười ba năm. ' +
    'Căn nhà có một chủ cũ rất đặc biệt. ' +
    'Giữa thế kỷ trước, nhà Harkness, gia đình thừa kế dầu mỏ Standard Oil, mua lại căn nhà. ' +
    'Bà Rebekah Harkness mở tiệc xa hoa, mời cả đoàn ba lê về tập suốt mùa hè. ' +
    'Taylor Swift viết hẳn một bài hát về bà. Còn chuyện hồ bơi đổ đầy sâm panh, đến nay vẫn chỉ là lời đồn. ' +
    '[chậm] Nhưng năm nay, căn nhà lại lên báo… vì thuế. ' +
    '[thường] Từ tháng bảy, Rhode Island đánh thuế mới với nhà trên một triệu đô, nếu chủ ở chưa tới nửa năm. Báo Mỹ gọi luôn là thuế Taylor Swift. ' +
    'Theo ước tính, căn của cô có thể phải đóng khoảng một trăm ba mươi sáu nghìn đô mỗi năm, hơn ba tỷ rưỡi đồng. ' +
    '[nhanh] Hơn bốn mươi chủ nhà đã kiện luật này, và Taylor không có tên trong vụ kiện. ' +
    '[chậm] Mua nhà, trả tiền mặt một lần là xong. // Còn thuế… năm nào cũng tới. ' +
    '[thường] Đố bạn: bài hát Taylor viết về bà chủ cũ tên là gì? // Comment đáp án, và follow để xem tập sau: biệt thự Malibu của Beyoncé và Jay-Z!',
  refs: [
    // High Watch (tên gốc Holiday House): xây 1929–1930 cho nhà Snowden; Swift mua 04/2013 khoảng 17,75 triệu USD, báo Mỹ ghi trả tiền mặt (chuyển khoản một lần, không vay);
    // khu đất khoảng 5 mẫu Anh (~2 ha), hơn 700 ft (~210 m) bờ biển, nhà khoảng 11.000–12.700 sqft (~1.000+ m²); được xem là nhà riêng đắt nhất Rhode Island.
    // Số phòng ngủ các báo lệch (7 / 8) → KHÔNG nêu.
    'https://en.wikipedia.org/wiki/High_Watch',
    'https://www.hellomagazine.com/homes/514523/inside-taylor-swift-13million-rhode-sland-house-house',
    'https://www.marieclaire.com/celebrity/a21700/taylor-swift-rhode-island-neighbors/',
    // Nhà Harkness: William Hale Harkness (thừa kế Standard Oil) mua (1948 hay 1954 tuỳ nguồn → nói "giữa thế kỷ trước"); vợ Rebekah Harkness;
    // đoàn Joffrey Ballet tập mùa hè ở đây 1962. Bài "The Last Great American Dynasty" (album folklore, 2020) kể về bà.
    // Hồ bơi đổ sâm panh, nhuộm xanh con vật của hàng xóm: CHƯA kiểm chứng được — NHPR 01/12/2026 → nói "lời đồn".
    'https://www.nhpr.org/2026-12-01/taylor-swift-sang-about-a-notorious-rhode-island-heiress-we-explore-the-facts-and-the-folklore',
    'https://newenglandhistoricalsociety.com/rebekah-harkness-the-scorned-socialite-of-watch-hill-r-i/',
    // "Thuế Taylor Swift" (Non-Owner Occupied Property Tax): hiệu lực 01/07/2026; 2,50 USD / 500 USD giá trị định giá vượt 1 triệu USD,
    // với nhà chủ không ở ≥ 183 ngày/năm; tiền vào quỹ nhà ở giá rẻ. Ước tính khoảng 136.000 USD/năm cho nhà Swift (định giá khoảng 28 triệu USD).
    'https://www.bostonglobe.com/2026/08/12/real-estate/rhode-island-taylor-swift-tax-vacation-homes/',
    'https://www.csmonitor.com/Business/2026/0910/taylor-swift-wealth-tax-rhode-island',
    'https://www.wpri.com/target-12/taylor-swift-tax-goes-into-effect-in-rhode-island-heres-how-many-could-pay/amp/',
    // Vụ kiện Adams v. Rhode Island: nộp 19/08/2026, hơn 40 chủ nhà; Swift không tham gia
    'https://news.bloomberglaw.com/daily-tax-report/taylor-swift-tax-draws-first-suit-from-rhode-island-homeowners',
    // (không đưa vào voice) sửa nhà: giấy phép khoảng 1,7 triệu USD đầu 2025, xây thêm khoảng 400 sqft
    'https://www.yahoo.com/lifestyle/taylor-swift-reportedly-spending-1-175616089.html',
    'https://www.golocalprov.com/business/exclusive-photo-of-construction-on-taylor-swifts-watch-hill-estate',
  ],
  // sec = khoảng giữa 2 mốc kết thúc câu của voice (VieNeu --speed 1.3, 65.7s):
  // 1.48 2.61 6.08 | 10.79 | 14.09 16.52 | 18.11 19.17 | 21.68 | 24.05 26.02 | 27.73 31.62 | 35.2 | 36.98 39.85 | 42.32 | 46.49 48.01 | 52.47 | 55.33 | 57.3 59.34 | 61.82 65.75 (+0.6 đệm)
  segments: [
    {
      media: {kind: 'image', src: 'bds/ep004/holiday-house.jpg', credit: 'Biệt thự High Watch (căn trắng trên đồi) · JJBers / CC BY 2.0', focus: '25% 45%'},
      sec: 4.71,
      facts: [{label: 'MUA', value: '2013 · 17,75 TRIỆU USD'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep004/holiday-house.jpg', credit: 'Biệt thự High Watch · JJBers / CC BY 2.0', focus: '20% 45%', zoom: 1.6},
      sec: 5.73,
      facts: [{label: 'THANH TOÁN', value: 'TIỀN MẶT (THEO BÁO MỸ)'}, {label: 'QUY ĐỔI', value: 'HƠN 460 TỶ ĐỒNG'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep004/napatree.jpg', credit: 'Bờ biển Napatree Point, Watch Hill · Ảnh minh hoạ · Jemrija / CC BY 4.0', focus: '50% 50%'},
      sec: 2.65,
      facts: [{label: 'KHU ĐẤT', value: 'KHOẢNG 2 HA · ĐỈNH ĐỒI'}, {label: 'BỜ BIỂN', value: 'HƠN 200 M'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep004/high-watch-vertical.jpg', credit: 'Biệt thự High Watch · JJBers / CC BY 2.0', focus: '40% 33%', zoom: 1.3},
      sec: 2.51,
      facts: [{label: 'NHÀ', value: 'HƠN 1.000 M²'}, {label: 'XÂY', value: 'KHOẢNG NĂM 1930'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep004/watch-hill-lighthouse.jpg', credit: 'Hải đăng Watch Hill · Ảnh minh hoạ · Timothy Burling / CC BY 2.0', focus: '60% 50%'},
      sec: 4.34,
      facts: [{label: 'ĐÃ GIỮ NHÀ', value: 'HƠN 13 NĂM'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep004/watch-hill-postcard.jpg', credit: 'Watch Hill, bưu thiếp khoảng 1930–1945 · Ảnh minh hoạ · Public domain', focus: '60% 45%', zoom: 1.2},
      sec: 5.6,
      facts: [{label: 'CHỦ CŨ', value: 'GIA ĐÌNH HARKNESS'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep004/harkness-ballet-1965.jpg', credit: 'Bà Rebekah Harkness và George Skibine, 1965 · Roger Pic / BnF', focus: '30% 35%'},
      sec: 3.58,
      facts: [{label: 'BÀ CHỦ CŨ', value: 'REBEKAH HARKNESS'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep004/swift-folklore.jpg', credit: 'Taylor Swift hát phần folklore · Ronald Woan / CC BY-SA 2.0', focus: '55% 40%'},
      sec: 4.65,
      facts: [{label: 'HỒ SÂM PANH', value: 'CHƯA KIỂM CHỨNG'}],
    },
    {media: {kind: 'image', src: 'bds/ep004/ri-state-house.jpg', credit: 'Toà nhà Quốc hội bang Rhode Island · Frank Schulenburg / CC BY-SA 4.0', focus: '50% 40%'}, sec: 2.47},
    {
      media: {kind: 'image', src: 'bds/ep004/ri-state-house.jpg', credit: 'Toà nhà Quốc hội bang Rhode Island · Frank Schulenburg / CC BY-SA 4.0', focus: '50% 25%', zoom: 1.4},
      sec: 5.69,
      facts: [{label: 'TỪ 07/2026', value: 'NHÀ TRÊN 1 TRIỆU USD'}, {label: 'ÁP DỤNG', value: 'CHỦ Ở CHƯA TỚI NỬA NĂM'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep004/holiday-house.jpg', credit: 'Biệt thự High Watch · JJBers / CC BY 2.0', focus: '30% 50%', zoom: 1.2},
      sec: 4.46,
      facts: [{label: 'ƯỚC TÍNH', value: 'KHOẢNG 136.000 USD/NĂM'}, {label: 'TIỀN THUẾ', value: 'VÀO QUỸ NHÀ Ở GIÁ RẺ'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep004/watch-hill-village.jpg', credit: 'Watch Hill, Rhode Island · Ảnh minh hoạ · Juliancolton / Public domain', focus: '50% 50%'},
      sec: 2.86,
      facts: [{label: 'VỤ KIỆN', value: '08/2026 · HƠN 40 CHỦ NHÀ'}],
    },
    {media: {kind: 'image', src: 'bds/ep004/watch-hill-cove-fog.jpg', credit: 'Vịnh Watch Hill lúc bình minh · Ảnh minh hoạ · Juliancolton / CC BY-SA 4.0', focus: '50% 50%'}, sec: 4.01},
    {media: {kind: 'image', src: 'bds/ep004/swift-eras-589.jpg', credit: 'Taylor Swift, Eras Tour 2023 · Paolo V / CC BY 2.0', focus: '68% 30%'}, sec: 7.01},
  ],
  voice: 'bds/ep004/voice.wav', // VieNeu giọng bds-news-voice — npm run voice:vieneu -- --episode ep004 --speed 1.3
  voiceSec: 65.7,
};

// ─── TẬP 5 · BEYONCÉ & JAY-Z ────────────────────────────────────────────────
export const ep005: Episode = {
  id: 'ep005',
  series: 'celeb',
  date: '09/12/2026',
  source: ['Nguồn: TMZ, The Hollywood Reporter', 'Hình ảnh tổng hợp'],
  title: {headline: ['Căn nhà đắt nhất', 'lịch sử California', 'của Beyoncé & Jay-Z']},
  script:
    'Năm hai nghìn không trăm hai mươi ba, Beyoncé và Jay-Z chi khoảng hai trăm triệu đô la Mỹ, hơn năm nghìn tỷ đồng, để mua một căn biệt thự ở Malibu. ' +
    'Báo chí Mỹ gọi đây là giao dịch nhà ở đắt nhất từng ghi nhận tại bang California. ' +
    'Căn nhà do kiến trúc sư người Nhật Tadao Ando, chủ nhân giải Pritzker danh giá, thiết kế với phong cách bê tông trần đặc trưng. ' +
    'Nhà rộng khoảng ba nghìn bảy trăm mét vuông, nằm trên khu đất hơn ba héc ta ở Paradise Cove, nhìn thẳng ra Thái Bình Dương, có hồ bơi vô cực chỉ cách biển vài bước chân. ' +
    'Điều thú vị là căn nhà chưa từng được rao bán công khai, giao dịch diễn ra hoàn toàn kín. ' +
    'Với hai trăm triệu đô, bạn sẽ mua một căn như thế này, hay đầu tư vào thứ khác?',
  refs: [
    'https://www.hollywoodreporter.com/lifestyle/real-estate/beyonce-jay-z-buy-200-million-malibu-house-tadao-ando-1235497731/',
    'https://news.artnet.com/art-world/beyonce-jay-z-malibu-house-tadao-ando-2310303',
    'https://www.homesandgardens.com/news/beyonce-and-jay-zs-tadao-ando-designed-mansion',
  ],
  segments: [
    {media: vid('Beyoncé & Jay-Z'), sec: 4},
    {media: img('Biệt thự Malibu nhìn từ biển'), sec: 7, facts: [{label: 'GIÁ MUA', value: 'KHOẢNG 200 TRIỆU USD'}, {label: 'QUY ĐỔI', value: 'HƠN 5.000 TỶ ĐỒNG'}]},
    {media: img('Toàn cảnh bờ biển Malibu'), sec: 5, facts: [{label: 'KỶ LỤC', value: 'ĐẮT NHẤT CALIFORNIA'}]},
    {media: img('Kiến trúc bê tông Tadao Ando'), sec: 7, facts: [{label: 'KIẾN TRÚC SƯ', value: 'TADAO ANDO'}]},
    {media: img('Hồ bơi vô cực nhìn ra Thái Bình Dương'), sec: 9, facts: [{label: 'DIỆN TÍCH', value: 'KHOẢNG 3.700 M²'}, {label: 'KHU ĐẤT', value: 'KHOẢNG 3,2 HA'}]},
    {media: img('Ảnh biệt thự từ xa'), sec: 5, facts: [{label: 'GIAO DỊCH', value: 'KÍN · KHÔNG RAO BÁN'}]},
    {media: vid('Beyoncé / cảnh kết'), sec: 5},
  ],
};

// ─── TẬP 6 · MARK ZUCKERBERG ────────────────────────────────────────────────
export const ep006: Episode = {
  id: 'ep006',
  series: 'celeb',
  date: '11/12/2026',
  source: ['Nguồn: Wired, Fortune, Bloomberg', 'Hình ảnh tổng hợp'],
  title: {headline: ['Khu nghỉ 270 triệu USD', 'của Zuckerberg', 'ở Hawaii có gì?']},
  script:
    'Ông chủ Facebook Mark Zuckerberg bắt đầu mua đất trên đảo Kauai, Hawaii từ năm hai nghìn không trăm mười bốn. ' +
    'Đến nay, khu Ko-o-lau Ranch rộng khoảng một nghìn bốn trăm mẫu Anh, hơn năm trăm sáu mươi héc ta. ' +
    'Theo điều tra của tạp chí Wired, tiền đất khoảng một trăm bảy mươi triệu đô, chi phí xây dựng khoảng một trăm triệu đô, tổng cộng khoảng hai trăm bảy mươi triệu đô la Mỹ, khoảng bảy nghìn tỷ đồng. ' +
    'Khu này được thiết kế để tự cung tự cấp, có bồn nước riêng, hệ thống tự sản xuất thực phẩm, phòng tập, nhà khách và tới mười một ngôi nhà trên cây. ' +
    'Gây tò mò nhất là một không gian ngầm rộng khoảng bốn trăm sáu mươi mét vuông, có cả lối thoát hiểm. ' +
    'Báo chí gọi đó là hầm trú ẩn, nhưng Zuckerberg nói nó chỉ là một tầng hầm nhỏ. ' +
    'Bạn tin phiên bản nào?',
  refs: [
    'https://fortune.com/2024/01/29/mark-zuckerberg-underground-bunker-hawaii/',
    'https://time.com/6551188/mark-zuckerberg-underground-bunker-hawaii-report-reaction',
    'https://www.hollywoodreporter.com/lifestyle/lifestyle-news/mark-zuckerberg-massive-bunker-hawaii-little-shelter-1236092305/',
  ],
  segments: [
    {media: vid('Mark Zuckerberg'), sec: 5},
    {media: vid('Flycam đảo Kauai, Hawaii'), sec: 6, facts: [{label: 'DIỆN TÍCH', value: 'KHOẢNG 1.400 MẪU ANH'}, {label: 'QUY ĐỔI', value: 'HƠN 560 HA'}]},
    {media: img('Ảnh khu Ko\'olau Ranch'), sec: 10, facts: [{label: 'TIỀN ĐẤT', value: 'KHOẢNG 170 TRIỆU USD'}, {label: 'XÂY DỰNG', value: 'KHOẢNG 100 TRIỆU USD'}, {label: 'TỔNG', value: 'KHOẢNG 270 TRIỆU USD'}]},
    {media: img('Thiên nhiên / trang trại trên đảo'), sec: 8, facts: [{label: 'NHÀ TRÊN CÂY', value: '11'}]},
    {media: img('Minh hoạ không gian ngầm'), sec: 6, facts: [{label: 'KHÔNG GIAN NGẦM', value: 'KHOẢNG 465 M²'}]},
    {media: vid('Zuckerberg trả lời phỏng vấn'), sec: 5},
    {media: vid('Cảnh kết đảo Kauai'), sec: 3},
  ],
};

// ─── TẬP 7 · ELON MUSK (cú twist kết mùa) ───────────────────────────────────
export const ep007: Episode = {
  id: 'ep007',
  series: 'celeb',
  date: '13/12/2026',
  source: ['Nguồn: The Real Deal, Insider, Twitter/X', 'Hình ảnh tổng hợp'],
  title: {headline: ['Tỷ phú Elon Musk', 'bán sạch biệt thự', 'ở nhà 50.000 USD?']},
  script:
    'Năm hai nghìn không trăm hai mươi, Elon Musk tuyên bố sẽ bán gần như toàn bộ nhà cửa. ' +
    'Và ông làm thật: lần lượt bán các biệt thự ở California, căn cuối cùng ở vùng vịnh San Francisco được báo chí đưa tin bán khoảng ba mươi đến ba mươi bảy phẩy năm triệu đô. ' +
    'Năm hai nghìn không trăm hai mươi mốt, Musk viết trên Twitter rằng nhà chính của ông chỉ là một căn khoảng năm mươi nghìn đô ở Boca Chica, Texas, thuê lại của SpaceX. ' +
    'Nhiều báo cho rằng đó là mẫu nhà lắp ghép của hãng Boxabl, rộng chỉ khoảng ba mươi lăm mét vuông, dù hãng này chưa từng xác nhận. ' +
    'Musk vẫn giữ lại một ngôi nhà ở vùng vịnh để tổ chức sự kiện. ' +
    'Từ biệt thự hai trăm triệu đô của Beyoncé đến căn nhà năm mươi nghìn đô của tỷ phú, mỗi người một cách sống. ' +
    'Đây là tập cuối mùa một Nhà của sao. Mùa sau bạn muốn xem nhà của ai?',
  refs: [
    'https://therealdeal.com/2021/07/04/elon-musk-says-hes-living-in-a-375-sf-prefab-casita',
    'https://theweek.com/elon-musk/1002076/elon-musk-apparently-lives-in-a-little-box-on-the-texas-coast',
    'https://www.homesandgardens.com/news/elon-musks-property-portfolio',
  ],
  segments: [
    {media: vid('Elon Musk'), sec: 5},
    {media: img('Biệt thự cũ của Musk ở California'), sec: 9, facts: [{label: 'CĂN CUỐI BÁN', value: '30–37,5 TRIỆU USD'}]},
    {media: img('Ảnh chụp tweet năm 2021 của Musk'), sec: 8, facts: [{label: 'NHÀ CHÍNH (2021)', value: 'KHOẢNG 50.000 USD'}, {label: 'VỊ TRÍ', value: 'BOCA CHICA · TEXAS'}]},
    {media: img('Nhà lắp ghép Boxabl Casita'), sec: 7, facts: [{label: 'DIỆN TÍCH', value: 'KHOẢNG 35 M²'}]},
    {media: img('Vùng vịnh San Francisco'), sec: 3},
    {media: img('Ghép: biệt thự Beyoncé vs nhà Boxabl'), sec: 7},
    {media: vid('Cảnh kết mùa / montage 7 căn nhà'), sec: 6},
  ],
};

export const SEASON1 = [ep001, ep002, ep003, ep004, ep005, ep006, ep007];
