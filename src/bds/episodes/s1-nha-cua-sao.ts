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
  source: ['Nguồn: idealista, báo chí Bồ Đào Nha', 'Hình ảnh tổng hợp'],
  title: {
    headline: ['Xây xong biệt thự', '35 triệu euro,', 'Ronaldo lại muốn bán?'],
    sec: 4.0, // = hết câu hook đầu tiên
    media: {kind: 'image', src: 'bds/ep001/villa-aerial.jpg', credit: 'Biệt thự của Ronaldo ở Cascais · Ảnh: tổng hợp', focus: '50% 45%'},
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
  // sec = thời lượng từng đoạn, canh theo mốc kết thúc câu của voice; voiceSec tự co giãn khi đổi giọng
  segments: [
    {media: {kind: 'image', src: 'bds/ep001/villa-render-couple.jpg', credit: 'Ảnh phối cảnh thiết kế · Nguồn: tổng hợp', focus: '0% 50%'}, sec: 4.5},
    {
      media: {kind: 'image', src: 'bds/ep001/villa-aerial.jpg', credit: 'Biệt thự của Ronaldo ở Cascais · Ảnh: tổng hợp', focus: '50% 60%', zoom: 1.25},
      sec: 6.0,
      facts: [{label: 'VỊ TRÍ', value: 'CASCAIS · BỒ ĐÀO NHA'}, {label: 'CÁCH BIỂN', value: 'KHOẢNG 200 M'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep001/villa-render-couple.jpg', credit: 'Ảnh phối cảnh thiết kế · Nguồn: tổng hợp', focus: '85% 60%'},
      sec: 5.1,
      facts: [{label: 'GARA', value: 'KHOẢNG 30 XE'}, {label: 'TIỆN ÍCH', value: '2 HỒ BƠI · RẠP PHIM'}],
    },
    {media: {kind: 'image', src: 'bds/ep001/ronaldo-3.jpg', credit: 'Cristiano Ronaldo · Mehrdad Esfahani / SNN', focus: '80% 35%'}, sec: 3.2},
    {
      media: {kind: 'image', src: 'bds/ep001/villa-render-front.jpg', credit: 'Ảnh phối cảnh thiết kế · Nguồn: tổng hợp', focus: '35% 50%'},
      sec: 5.6,
      facts: [{label: 'CHI PHÍ', value: 'KHOẢNG 35 TRIỆU EURO'}, {label: 'QUY ĐỔI', value: 'HƠN 1.000 TỶ ĐỒNG'}],
    },
    // "nhìn vào từ xung quanh" → soi vào toà nhà hàng xóm góc trên phải ảnh flycam
    {media: {kind: 'image', src: 'bds/ep001/villa-aerial.jpg', credit: 'Biệt thự của Ronaldo ở Cascais · Ảnh: tổng hợp', focus: '100% 0%', zoom: 1.9}, sec: 6.7},
    {
      // "mua lại các khu đất bên cạnh" → soi vào khu đất / bãi xe phía sau
      media: {kind: 'image', src: 'bds/ep001/villa-aerial.jpg', credit: 'Biệt thự của Ronaldo ở Cascais · Ảnh: tổng hợp', focus: '30% 0%', zoom: 1.6},
      sec: 5.4,
      facts: [{label: 'NGUỒN', value: 'IDEALISTA · 01/2026'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep001/villa-render-front.jpg', credit: 'Ảnh phối cảnh thiết kế · Nguồn: tổng hợp', focus: '85% 50%'},
      sec: 4.6,
      facts: [{label: 'TÌNH TRẠNG', value: 'ĐƯỢC CHO LÀ RAO BÁN'}],
    },
    {media: {kind: 'image', src: 'bds/ep001/ronaldo-3.jpg', credit: 'Cristiano Ronaldo · Mehrdad Esfahani / SNN', focus: '60% 35%'}, sec: 7.8},
  ],
  voice: 'bds/ep001/voice.wav', // VieNeu-TTS clone giọng dẫn tin — python3 scripts/vieneu-voice.py --episode ep001
  voiceSec: 52.3,
};

// ─── TẬP 2 · MESSI ──────────────────────────────────────────────────────────
// Ảnh: public/bds/ep002/CREDITS.md. Kiểm chứng số liệu: xem refs + ghi chú cuối file CREDITS.
export const ep002: Episode = {
  id: 'ep002',
  series: 'celeb',
  date: '03/12/2026',
  source: ['Nguồn: Ara, Periódico de Ibiza, AFP, CBS', 'Hình ảnh tổng hợp'],
  title: {
    headline: ['Messi chi hơn 300 tỷ', 'mua biệt thự Ibiza', 'rồi gặp rắc rối gì?'],
    sec: 3.6, // = hết câu "Một chức vô địch World Cup"
    media: {kind: 'image', src: 'bds/ep002/messi-inter-miami.jpg', credit: 'Lionel Messi · Ảnh: tổng hợp', focus: '55% 30%'},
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
  // sec = mốc kết thúc câu của voice (npm run voice:vieneu -- --episode ep002 --speed 1.1): 3.6 8.41 15.96 21.73 26.24 28.79 36.88 46.38 50.72 58.84 62.94 66.68 74.5 (+0.6 đệm)
  segments: [
    {
      media: {kind: 'image', src: 'bds/ep002/messi-family-copa.jpg', credit: 'Messi và gia đình · Copa América 2024 · Ảnh: tổng hợp', focus: '50% 30%'},
      sec: 4.81,
      facts: [{label: 'GIÁ MUA', value: 'KHOẢNG 11 TRIỆU EURO'}, {label: 'QUY ĐỔI', value: 'HƠN 300 TỶ ĐỒNG'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep002/ibiza-iss.jpg', credit: 'Đảo Ibiza nhìn từ trạm ISS · Ảnh: NASA (public domain)', focus: '50% 50%'},
      sec: 7.55,
      facts: [{label: 'MUA', value: 'NĂM 2022'}, {label: 'VỊ TRÍ', value: 'CALA TARIDA · IBIZA'}],
    },
    // "nơi giới siêu giàu tìm đến" → Villa Solstice (biệt thự cho thuê ở Ibiza, KHÔNG phải nhà Messi) → bắt buộc ghi "minh hoạ"
    {media: {kind: 'image', src: 'bds/ep002/ibiza-villa-solstice.jpg', credit: 'Villa Solstice, Ibiza · Ảnh minh hoạ', focus: '40% 40%'}, sec: 2.88},
    {media: {kind: 'image', src: 'bds/ep002/ibiza-villa-solstice.jpg', credit: 'Villa Solstice, Ibiza · Ảnh minh hoạ', focus: '85% 85%', zoom: 1.7}, sec: 2.89},
    {
      media: {kind: 'image', src: 'bds/ep002/ibiza-messi-villa-aerial.jpg', credit: 'Biệt thự của Messi ở Ibiza (theo báo chí) · Ảnh: tổng hợp', focus: '50% 35%'},
      sec: 4.51,
      facts: [{label: 'NHÀ CHÍNH', value: 'KHOẢNG 568 M²'}],
    },
    {media: {kind: 'image', src: 'bds/ep002/ibiza-vandalised.jpg', credit: 'Biệt thự của Messi ở Ibiza · Ảnh: Futuro Vegetal / báo chí', focus: '50% 15%', zoom: 1.5}, sec: 2.55},
    {
      media: {kind: 'image', src: 'bds/ep002/ibiza-vandalised.jpg', credit: 'Biệt thự của Messi ở Ibiza · Ảnh: Futuro Vegetal / báo chí', focus: '0% 30%', zoom: 1.3},
      sec: 8.09,
      facts: [{label: 'GIẤY PHÉP CUỐI', value: 'BỊ TỪ CHỐI (2022)'}, {label: 'LÝ DO', value: 'XÂY THÊM TRONG GARA'}],
    },
    {
      media: {kind: 'image', src: 'bds/ep002/ibiza-vandalised.jpg', credit: 'Ảnh: Futuro Vegetal / báo chí · 08/2024', focus: '50% 60%'},
      sec: 9.5,
      facts: [{label: 'BIẾN CỐ', value: '08/2024 · BỊ PHUN SƠN'}],
    },
    {media: {kind: 'image', src: 'bds/ep002/messi-family-copa.jpg', credit: 'Messi và gia đình · Ảnh: tổng hợp', focus: '50% 60%'}, sec: 4.34},
    {
      media: {kind: 'image', src: 'bds/ep002/fort-lauderdale-aerial.jpg', credit: 'Dinh thự ở Fort Lauderdale, Florida · Ảnh: tổng hợp', focus: '35% 60%'},
      sec: 8.12,
      facts: [{label: 'FLORIDA · MỸ', value: 'KHOẢNG 10,75 TRIỆU USD'}, {label: 'MUA', value: '09/2023 · 8 PHÒNG NGỦ'}],
    },
    // TODO: đổi sang ảnh thang máy chở xe / căn hộ Porsche Design Tower khi có file (porsche-tower-*.jpg)
    {
      media: {kind: 'image', src: 'bds/ep002/messi-inter-miami.jpg', credit: 'Lionel Messi · Inter Miami · Ảnh: tổng hợp', focus: '60% 30%'},
      sec: 4.1,
      facts: [{label: 'MIAMI · MỸ', value: 'PORSCHE DESIGN TOWER'}],
    },
    // Có ảnh nhà Castelldefels (castelldefels-house.jpg) thì có thể đổi
    {
      media: {kind: 'image', src: 'bds/ep002/messi-barca-shirt.jpg', credit: 'Messi thời khoác áo Barca · Ảnh: tổng hợp', focus: '50% 30%'},
      sec: 3.74,
      facts: [{label: 'BARCELONA', value: 'CASTELLDEFELS'}],
    },
    {media: {kind: 'image', src: 'bds/ep002/messi-family-copa.jpg', credit: 'Messi và gia đình · Ảnh: tổng hợp', focus: '50% 40%'}, sec: 8.42},
  ],
  voice: 'bds/ep002/voice.wav', // VieNeu, ref-00_30-08_15, --speed 1.1 (pitch +1, cảm xúc, làm mượt = mặc định)
  voiceSec: 74.5,
};

// ─── TẬP 3 · BECKHAM ────────────────────────────────────────────────────────
export const ep003: Episode = {
  id: 'ep003',
  series: 'celeb',
  date: '05/12/2026',
  source: ['Nguồn: The Real Deal, Haute Living', 'Hình ảnh tổng hợp'],
  title: {headline: ['Nhà Beckham', 'lãi gần 5 triệu USD', 'nhờ một căn penthouse']},
  script:
    'Không chỉ đá bóng giỏi, David Beckham còn rất biết đầu tư bất động sản. ' +
    'Năm hai nghìn không trăm hai mươi, vợ chồng Beckham mua căn penthouse nguyên một tầng tại tòa One Thousand Museum ở Miami, một trong những công trình cuối cùng của nữ kiến trúc sư lừng danh Zaha Hadid, với giá khoảng hai mươi triệu đô la Mỹ. ' +
    'Căn hộ có nội thất đá cẩm thạch trắng, kính từ sàn tới trần nhìn thẳng ra vịnh Biscayne. ' +
    'Đặc biệt, tòa nhà còn có sân đỗ trực thăng riêng trên nóc. ' +
    'Đầu năm hai nghìn không trăm hai mươi sáu, căn penthouse được bán với giá khoảng hai mươi tư phẩy sáu triệu đô, hơn sáu trăm tỷ đồng. ' +
    'Sau gần sáu năm, nhà Beckham chênh lệch gần năm triệu đô la. ' +
    'Bài học ở đây là vị trí đẹp cộng với thương hiệu kiến trúc có thể giữ giá rất tốt. ' +
    'Nếu có hai mươi triệu đô, bạn sẽ mua penthouse hay biệt thự?',
  refs: [
    'https://therealdeal.com/miami/2026/02/06/david-victoria-beckham-sell-miami-penthouse-for-25-million',
    'https://hauteliving.com/realestate/celebrity-news/beckham-25m-penthouse-sale-one-thousand-museum',
    'https://e.vnexpress.net/news/sports/football/david-beckham-sells-miami-penthouse-for-24-6m-5040038.html',
  ],
  segments: [
    {media: vid('David & Victoria Beckham'), sec: 4},
    {media: img('Tòa One Thousand Museum, Miami'), sec: 8, facts: [{label: 'MUA', value: '2020 · KHOẢNG 20 TRIỆU USD'}, {label: 'KIẾN TRÚC', value: 'ZAHA HADID'}]},
    {media: img('Nội thất penthouse, view vịnh'), sec: 5},
    {media: img('Sân đỗ trực thăng trên nóc'), sec: 4, facts: [{label: 'TIỆN ÍCH', value: 'SÂN ĐỖ TRỰC THĂNG'}]},
    {media: img('Toàn cảnh tòa nhà / vịnh Biscayne'), sec: 7, facts: [{label: 'BÁN', value: '2026 · 24,6 TRIỆU USD'}, {label: 'QUY ĐỔI', value: 'HƠN 600 TỶ ĐỒNG'}]},
    {media: img('Ảnh Beckham'), sec: 4, facts: [{label: 'CHÊNH LỆCH', value: 'GẦN 5 TRIỆU USD'}]},
    {media: vid('Toàn cảnh Miami'), sec: 9},
  ],
};

// ─── TẬP 4 · TAYLOR SWIFT ───────────────────────────────────────────────────
export const ep004: Episode = {
  id: 'ep004',
  series: 'celeb',
  date: '07/12/2026',
  source: ['Nguồn: Providence Journal, báo chí Mỹ', 'Hình ảnh tổng hợp'],
  title: {headline: ['Taylor Swift', 'trả tiền mặt', 'mua nhà 17,75 triệu USD']},
  script:
    'Năm hai nghìn không trăm mười ba, Taylor Swift mua một căn biệt thự ở Watch Hill, bang Rhode Island, với giá mười bảy phẩy bảy lăm triệu đô la Mỹ, hơn bốn trăm bốn mươi tỷ đồng, và theo báo chí Mỹ, cô trả toàn bộ bằng tiền mặt. ' +
    'Căn nhà có tên High Watch, hay còn gọi là Holiday House, nằm ở điểm cao nhất của Watch Hill, trên khu đất khoảng hai héc ta với hơn hai trăm mét bờ biển. ' +
    'Biệt thự ba tầng, bảy phòng ngủ, có hồ bơi lớn và nhìn thẳng ra ngọn hải đăng Watch Hill. ' +
    'Đây từng được xem là căn nhà riêng đắt nhất bang Rhode Island. ' +
    'Taylor Swift thường tổ chức tiệc ngày Quốc khánh Mỹ ở đây cùng hội bạn nổi tiếng, và cô còn viết hẳn một bài hát lấy cảm hứng từ lịch sử căn nhà. ' +
    'Bạn có biết đó là bài nào không? Bình luận đáp án nhé.',
  refs: [
    'https://en.wikipedia.org/wiki/High_Watch',
    'https://www.hellomagazine.com/homes/514523/inside-taylor-swift-13million-rhode-sland-house-house',
    'https://www.redfin.com/blog/what-it-costs-to-live-in-taylor-swifts-neighborhood/',
  ],
  segments: [
    {media: vid('Taylor Swift trên sân khấu'), sec: 4},
    {media: img('Biệt thự High Watch nhìn từ biển'), sec: 9, facts: [{label: 'MUA', value: '2013 · 17,75 TRIỆU USD'}, {label: 'THANH TOÁN', value: 'TIỀN MẶT'}]},
    {media: img('Biệt thự trên đỉnh đồi Watch Hill'), sec: 8, facts: [{label: 'KHU ĐẤT', value: 'KHOẢNG 2,1 HA'}, {label: 'BỜ BIỂN', value: 'HƠN 200 M'}]},
    {media: img('Hải đăng Watch Hill / hồ bơi'), sec: 6, facts: [{label: 'QUY MÔ', value: '3 TẦNG · 7 PHÒNG NGỦ'}]},
    {media: img('Toàn cảnh Watch Hill'), sec: 4},
    {media: img('Tiệc 4/7 của Taylor Swift'), sec: 8},
    {media: vid('Taylor Swift / cảnh kết'), sec: 4},
  ],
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
