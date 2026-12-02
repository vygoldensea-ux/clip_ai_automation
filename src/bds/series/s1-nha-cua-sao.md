# Mùa 1 · NHÀ CỦA SAO — 7 tập

> Dữ liệu dựng clip: `src/bds/episodes/s1-nha-cua-sao.ts` (composition `Bds-ep001` … `Bds-ep007`).
> File này được sinh từ dữ liệu đó — **sửa kịch bản trong file .ts**, không sửa ở đây.

## Mạch mùa

Mở bằng ngôi sao lớn nhất (Ronaldo) → đối thủ (Messi) → góc đầu tư (Beckham) → câu đố tương tác (Taylor Swift) → kỷ lục giá (Beyoncé & Jay-Z) → bí ẩn (Zuckerberg) → **twist kết mùa** (Elon Musk bán hết nhà). Mỗi tập kết bằng một câu hỏi để kéo bình luận; tập 1 nối sang tập 2, tập 7 gọi lại tập 5 để khép mùa.

| Tập | Ngày đăng | Ngôi sao | Góc khai thác | Hook |
|---|---|---|---|---|
| 1 | Thứ Ba 01/12/2026 | Cristiano Ronaldo | Nghịch lý: xây xong nhà 35 triệu euro rồi lại muốn bán (kể chuyện kiểu Rick's Clips) | "Ronaldo vừa xây xong… nhưng vài tuần sau, anh muốn bán nó" |
| 2 | Thứ Năm 03/12/2026 | Lionel Messi | Đối trọng với tập 1 — kéo khán giả xem tiếp | "Nếu Ronaldo chọn Bồ Đào Nha, thì Messi lại chọn nước Mỹ" |
| 3 | Thứ Bảy 05/12/2026 | David & Victoria Beckham | Góc đầu tư: mua – bán – chênh lệch | "Không chỉ đá bóng giỏi, Beckham còn rất biết đầu tư" |
| 4 | Thứ Hai 07/12/2026 | Taylor Swift | Tương tác cao: câu đố bài hát ở cuối | "Taylor Swift trả toàn bộ bằng tiền mặt" |
| 5 | Thứ Tư 09/12/2026 | Beyoncé & Jay-Z | Kỷ lục giá — tập đỉnh của mùa | "Giao dịch nhà ở đắt nhất lịch sử California" |
| 6 | Thứ Sáu 11/12/2026 | Mark Zuckerberg | Tò mò / bí ẩn: "hầm trú ẩn" | "Khu nghỉ 270 triệu USD có gì?" |
| 7 | Chủ Nhật 13/12/2026 | Elon Musk | Twist kết mùa — ngược hẳn 6 tập trước | "Tỷ phú bán sạch biệt thự để ở nhà 50.000 USD?" |

**Lưu ý chung**
- Lời voice viết số bằng chữ để giọng AI đọc đúng — gửi **nguyên văn** cho `npm run voice:bds`.
- Quy đổi VND theo tỷ giá tham khảo ~26.000 VND/USD, ~30.000 VND/EUR, làm tròn xuống ("hơn", "gần"). Kiểm tra lại trước khi đăng.
- Nhiều con số là **ước tính của báo chí** → lời voice luôn dùng "khoảng", "theo báo chí", "ước tính". Không bỏ các từ này.
- Ảnh/clip nhà của sao thường thuộc bản quyền báo/hãng ảnh (AD, Getty…): dùng đoạn ngắn, có voice bình luận, ghi nguồn.
- Sau khi tạo voice: lấy độ dài file (`ffprobe`) điền vào `voiceSec` — các segment tự khớp theo giọng đọc.

---

## Tập 1 · Cristiano Ronaldo

**Tiêu đề trên màn hình:** Xây xong biệt thự / 35 triệu euro, / Ronaldo lại muốn bán?

**Lời voice (gửi nguyên văn):**

> [chậm] Ronaldo vừa xây xong một trong những căn nhà đắt nhất Bồ Đào Nha. // Nhưng chỉ vài tuần sau, báo chí đưa tin… anh muốn bán nó. [thường] Căn biệt thự nằm ở Quinta da Marinha, thị trấn Cascais, cách bờ Đại Tây Dương chỉ khoảng hai trăm mét. [nhanh] Gara chứa khoảng ba mươi chiếc xe. Hồ bơi trong nhà. Hồ bơi ngoài trời. Phòng chiếu phim riêng. [thường] Đây được cho là nơi Ronaldo sẽ sống sau khi giải nghệ. Nhưng công trình cứ đội vốn. // Chi phí ước tính lên tới khoảng ba mươi lăm triệu euro, hơn một nghìn tỷ đồng. [chậm] Rồi khi căn nhà gần xong, một vấn đề lộ ra. [thường] Từ những khu đất xung quanh, người ta có thể nhìn vào bên trong. [nhanh] Theo báo idealista, Ronaldo tìm cách mua lại các khu đất bên cạnh. Nhưng không phải chủ đất nào cũng chịu bán. [chậm] Và căn nhà ba mươi lăm triệu euro… được cho là đang được rao bán. [thường] Tiền mua được gara ba mươi chiếc xe. // Nhưng chưa chắc mua được sự riêng tư. Tập sau, mình xem Messi chọn nhà ở Mỹ ra sao nhé.

**Shot list & thẻ số liệu**

| # | Giây | Cảnh cần tìm | Thẻ số liệu |
|---|---|---|---|
| 1 | 4.5s | ✅ `bds/ep001/villa-render-couple.jpg` — Ảnh phối cảnh thiết kế · Nguồn: tổng hợp | — |
| 2 | 6s | ✅ `bds/ep001/villa-aerial.jpg` — Biệt thự của Ronaldo ở Cascais · Ảnh: tổng hợp | VỊ TRÍ: CASCAIS · BỒ ĐÀO NHA · CÁCH BIỂN: KHOẢNG 200 M |
| 3 | 5.1s | ✅ `bds/ep001/villa-render-couple.jpg` — Ảnh phối cảnh thiết kế · Nguồn: tổng hợp | GARA: KHOẢNG 30 XE · TIỆN ÍCH: 2 HỒ BƠI · RẠP PHIM |
| 4 | 3.2s | ✅ `bds/ep001/ronaldo-3.jpg` — Cristiano Ronaldo · Mehrdad Esfahani / SNN | — |
| 5 | 5.6s | ✅ `bds/ep001/villa-render-front.jpg` — Ảnh phối cảnh thiết kế · Nguồn: tổng hợp | CHI PHÍ: KHOẢNG 35 TRIỆU EURO · QUY ĐỔI: HƠN 1.000 TỶ ĐỒNG |
| 6 | 6.7s | ✅ `bds/ep001/villa-aerial.jpg` — Biệt thự của Ronaldo ở Cascais · Ảnh: tổng hợp | — |
| 7 | 5.4s | ✅ `bds/ep001/villa-aerial.jpg` — Biệt thự của Ronaldo ở Cascais · Ảnh: tổng hợp | NGUỒN: IDEALISTA · 01/2026 |
| 8 | 4.6s | ✅ `bds/ep001/villa-render-front.jpg` — Ảnh phối cảnh thiết kế · Nguồn: tổng hợp | TÌNH TRẠNG: ĐƯỢC CHO LÀ RAO BÁN |
| 9 | 7.8s | ✅ `bds/ep001/ronaldo-3.jpg` — Cristiano Ronaldo · Mehrdad Esfahani / SNN | — |

**Caption đăng bài:** Xây xong biệt thự 35 triệu euro, Ronaldo lại muốn bán? 🏡 Tiền mua được gara 30 xe, nhưng chưa chắc mua được sự riêng tư.

**Hashtag:** #ronaldo #nhacuasao #batdongsan #biethu #vutrubds

**⚠️ Kiểm chứng:** Chi phí là ƯỚC TÍNH báo chí (các báo đưa từ 25–42 triệu USD). Tin bị nhìn vào từ đất xung quanh, mua đất bên cạnh không thành và rao bán: theo idealista (01/2026), Ronaldo CHƯA xác nhận → giữ các cụm "theo báo idealista", "được cho là". Không bịa lời thoại của Ronaldo.

**Nguồn:**
- https://www.idealista.pt/en/news/luxury-real-estate-in-portugal/2026/01/14/73335-cristiano-ronaldo-s-eu35-million-cascais-mansion-finally-ready-far-above
- https://www.idealista.pt/en/news/node/73401
- https://www.idealista.pt/en/news/luxury-real-estate-in-portugal/2026/01/21/73517-cristiano-ronaldo-puts-his-eu35-million-cascais-mansion-up-for-sale-over
- https://www.portugal.com/news/ronaldo-lists-e35-million-cascais-mansion-just-weeks-after-completion-over-privacy-concerns/

---

## Tập 2 · Lionel Messi

**Tiêu đề trên màn hình:** Messi mua biệt thự / ven sông ở Mỹ / giá 10,75 triệu USD

**Lời voice (gửi nguyên văn):**

> Nếu Ronaldo chọn Bồ Đào Nha, thì Messi lại chọn nước Mỹ. Tháng chín năm hai nghìn không trăm hai mươi ba, ngay sau khi gia nhập Inter Miami, Messi mua một biệt thự ven sông ở khu Bay Colony, thành phố Fort Lauderdale, bang Florida, với giá khoảng mười phẩy bảy lăm triệu đô la Mỹ, gần ba trăm tỷ đồng. Căn nhà rộng gần một nghìn mét vuông, có tám phòng ngủ, riêng phòng ngủ chính đã rộng khoảng một trăm năm mươi mét vuông. Nhà có hơn năm mươi mét mặt nước cùng hai bến đậu thuyền riêng. Thú vị là chủ cũ mua căn này chưa đầy hai năm trước với giá chín triệu đô, bán cho Messi chênh lệch khoảng một phẩy bảy lăm triệu đô. So với biệt thự ba mươi lăm triệu euro của Ronaldo, nhà của Messi khiêm tốn hơn khá nhiều. Bạn thích phong cách của ai hơn? Bình luận cho mình biết nhé.

**Shot list & thẻ số liệu**

| # | Giây | Cảnh cần tìm | Thẻ số liệu |
|---|---|---|---|
| 1 | 4s | Messi ra mắt Inter Miami (clip) | — |
| 2 | 7s | Biệt thự Messi ở Bay Colony nhìn từ kênh (ảnh) | MUA: 09/2023 · VỊ TRÍ: FLORIDA · MỸ |
| 3 | 7s | Mặt tiền biệt thự (ảnh) | GIÁ MUA: KHOẢNG 10,75 TRIỆU USD · QUY ĐỔI: KHOẢNG 280 TỶ ĐỒNG |
| 4 | 7s | Nội thất / phòng ngủ chính (ảnh) | DIỆN TÍCH: KHOẢNG 975 M² · PHÒNG NGỦ: 8 |
| 5 | 5s | Bến thuyền sau nhà (ảnh) | MẶT NƯỚC: KHOẢNG 52 M · BẾN THUYỀN: 2 BẾN RIÊNG |
| 6 | 7s | Ảnh nhà / Messi ở Miami (ảnh) | CHỦ CŨ MUA: 9 TRIỆU USD (2022) |
| 7 | 7s | Cảnh ghép Ronaldo – Messi (clip) | — |

**Caption đăng bài:** Nhà Messi ở Mỹ có gì mà giá 10,75 triệu USD? 🇺🇸 Team Ronaldo hay team Messi?

**Hashtag:** #messi #intermiami #nhacuasao #batdongsan #vutrubds

**⚠️ Kiểm chứng:** Giá 10,75 hoặc 10,8 triệu USD tuỳ báo. Số phòng ngủ có báo ghi 10 → dùng "tám" theo đa số. Chủ cũ mua 9 triệu USD tháng 5/2022.

**Nguồn:**
- https://www.bloomberg.com/news/articles/2023-09-11/messi-buys-10-8-million-watefront-mansion-in-florida-suburb
- https://therealdeal.com/miami/2023/09/11/lionel-messi-buys-waterfront-fort-lauderdale-mansion
- https://www.cbsnews.com/miami/news/messi-buys-10-75-million-dollar-mansion-in-fort-lauderdale-officially-a-south-florida-resident

---

## Tập 3 · David & Victoria Beckham

**Tiêu đề trên màn hình:** Nhà Beckham / lãi gần 5 triệu USD / nhờ một căn penthouse

**Lời voice (gửi nguyên văn):**

> Không chỉ đá bóng giỏi, David Beckham còn rất biết đầu tư bất động sản. Năm hai nghìn không trăm hai mươi, vợ chồng Beckham mua căn penthouse nguyên một tầng tại tòa One Thousand Museum ở Miami, một trong những công trình cuối cùng của nữ kiến trúc sư lừng danh Zaha Hadid, với giá khoảng hai mươi triệu đô la Mỹ. Căn hộ có nội thất đá cẩm thạch trắng, kính từ sàn tới trần nhìn thẳng ra vịnh Biscayne. Đặc biệt, tòa nhà còn có sân đỗ trực thăng riêng trên nóc. Đầu năm hai nghìn không trăm hai mươi sáu, căn penthouse được bán với giá khoảng hai mươi tư phẩy sáu triệu đô, hơn sáu trăm tỷ đồng. Sau gần sáu năm, nhà Beckham chênh lệch gần năm triệu đô la. Bài học ở đây là vị trí đẹp cộng với thương hiệu kiến trúc có thể giữ giá rất tốt. Nếu có hai mươi triệu đô, bạn sẽ mua penthouse hay biệt thự?

**Shot list & thẻ số liệu**

| # | Giây | Cảnh cần tìm | Thẻ số liệu |
|---|---|---|---|
| 1 | 4s | David & Victoria Beckham (clip) | — |
| 2 | 8s | Tòa One Thousand Museum, Miami (ảnh) | MUA: 2020 · KHOẢNG 20 TRIỆU USD · KIẾN TRÚC: ZAHA HADID |
| 3 | 5s | Nội thất penthouse, view vịnh (ảnh) | — |
| 4 | 4s | Sân đỗ trực thăng trên nóc (ảnh) | TIỆN ÍCH: SÂN ĐỖ TRỰC THĂNG |
| 5 | 7s | Toàn cảnh tòa nhà / vịnh Biscayne (ảnh) | BÁN: 2026 · 24,6 TRIỆU USD · QUY ĐỔI: HƠN 600 TỶ ĐỒNG |
| 6 | 4s | Ảnh Beckham (ảnh) | CHÊNH LỆCH: GẦN 5 TRIỆU USD |
| 7 | 9s | Toàn cảnh Miami (clip) | — |

**Caption đăng bài:** Mua 20 triệu, bán 24,6 triệu USD — nhà Beckham lướt sóng penthouse Miami 💰

**Hashtag:** #beckham #penthouse #dautubatdongsan #nhacuasao #vutrubds

**⚠️ Kiểm chứng:** Giá mua 19,8–20 triệu USD; chênh lệch 4,6–4,8 triệu chưa trừ phí. Diện tích các báo lệch (9.200 vs 11.046 sqft) → không nêu. Có 1 báo ghi 33 triệu → bỏ qua.

**Nguồn:**
- https://therealdeal.com/miami/2026/02/06/david-victoria-beckham-sell-miami-penthouse-for-25-million
- https://hauteliving.com/realestate/celebrity-news/beckham-25m-penthouse-sale-one-thousand-museum
- https://e.vnexpress.net/news/sports/football/david-beckham-sells-miami-penthouse-for-24-6m-5040038.html

---

## Tập 4 · Taylor Swift

**Tiêu đề trên màn hình:** Taylor Swift / trả tiền mặt / mua nhà 17,75 triệu USD

**Lời voice (gửi nguyên văn):**

> Năm hai nghìn không trăm mười ba, Taylor Swift mua một căn biệt thự ở Watch Hill, bang Rhode Island, với giá mười bảy phẩy bảy lăm triệu đô la Mỹ, hơn bốn trăm bốn mươi tỷ đồng, và theo báo chí Mỹ, cô trả toàn bộ bằng tiền mặt. Căn nhà có tên High Watch, hay còn gọi là Holiday House, nằm ở điểm cao nhất của Watch Hill, trên khu đất khoảng hai héc ta với hơn hai trăm mét bờ biển. Biệt thự ba tầng, bảy phòng ngủ, có hồ bơi lớn và nhìn thẳng ra ngọn hải đăng Watch Hill. Đây từng được xem là căn nhà riêng đắt nhất bang Rhode Island. Taylor Swift thường tổ chức tiệc ngày Quốc khánh Mỹ ở đây cùng hội bạn nổi tiếng, và cô còn viết hẳn một bài hát lấy cảm hứng từ lịch sử căn nhà. Bạn có biết đó là bài nào không? Bình luận đáp án nhé.

**Shot list & thẻ số liệu**

| # | Giây | Cảnh cần tìm | Thẻ số liệu |
|---|---|---|---|
| 1 | 4s | Taylor Swift trên sân khấu (clip) | — |
| 2 | 9s | Biệt thự High Watch nhìn từ biển (ảnh) | MUA: 2013 · 17,75 TRIỆU USD · THANH TOÁN: TIỀN MẶT |
| 3 | 8s | Biệt thự trên đỉnh đồi Watch Hill (ảnh) | KHU ĐẤT: KHOẢNG 2,1 HA · BỜ BIỂN: HƠN 200 M |
| 4 | 6s | Hải đăng Watch Hill / hồ bơi (ảnh) | QUY MÔ: 3 TẦNG · 7 PHÒNG NGỦ |
| 5 | 4s | Toàn cảnh Watch Hill (ảnh) | — |
| 6 | 8s | Tiệc 4/7 của Taylor Swift (ảnh) | — |
| 7 | 4s | Taylor Swift / cảnh kết (clip) | — |

**Caption đăng bài:** Taylor Swift trả tiền mặt 17,75 triệu USD mua biệt thự ven biển 🌊 Đoán xem bài hát nào lấy cảm hứng từ căn nhà này?

**Hashtag:** #taylorswift #swifties #nhacuasao #biethu #vutrubds

**⚠️ Kiểm chứng:** Đáp án câu đố: "The Last Great American Dynasty" (album folklore, 2020) — ghim bình luận sau 24h. Năm xây dựng các báo lệch → không nêu. "Đắt nhất bang" là theo Wikipedia, dùng "từng được xem là".

**Nguồn:**
- https://en.wikipedia.org/wiki/High_Watch
- https://www.hellomagazine.com/homes/514523/inside-taylor-swift-13million-rhode-sland-house-house
- https://www.redfin.com/blog/what-it-costs-to-live-in-taylor-swifts-neighborhood/

---

## Tập 5 · Beyoncé & Jay-Z

**Tiêu đề trên màn hình:** Căn nhà đắt nhất / lịch sử California / của Beyoncé & Jay-Z

**Lời voice (gửi nguyên văn):**

> Năm hai nghìn không trăm hai mươi ba, Beyoncé và Jay-Z chi khoảng hai trăm triệu đô la Mỹ, hơn năm nghìn tỷ đồng, để mua một căn biệt thự ở Malibu. Báo chí Mỹ gọi đây là giao dịch nhà ở đắt nhất từng ghi nhận tại bang California. Căn nhà do kiến trúc sư người Nhật Tadao Ando, chủ nhân giải Pritzker danh giá, thiết kế với phong cách bê tông trần đặc trưng. Nhà rộng khoảng ba nghìn bảy trăm mét vuông, nằm trên khu đất hơn ba héc ta ở Paradise Cove, nhìn thẳng ra Thái Bình Dương, có hồ bơi vô cực chỉ cách biển vài bước chân. Điều thú vị là căn nhà chưa từng được rao bán công khai, giao dịch diễn ra hoàn toàn kín. Với hai trăm triệu đô, bạn sẽ mua một căn như thế này, hay đầu tư vào thứ khác?

**Shot list & thẻ số liệu**

| # | Giây | Cảnh cần tìm | Thẻ số liệu |
|---|---|---|---|
| 1 | 4s | Beyoncé & Jay-Z (clip) | — |
| 2 | 7s | Biệt thự Malibu nhìn từ biển (ảnh) | GIÁ MUA: KHOẢNG 200 TRIỆU USD · QUY ĐỔI: HƠN 5.000 TỶ ĐỒNG |
| 3 | 5s | Toàn cảnh bờ biển Malibu (ảnh) | KỶ LỤC: ĐẮT NHẤT CALIFORNIA |
| 4 | 7s | Kiến trúc bê tông Tadao Ando (ảnh) | KIẾN TRÚC SƯ: TADAO ANDO |
| 5 | 9s | Hồ bơi vô cực nhìn ra Thái Bình Dương (ảnh) | DIỆN TÍCH: KHOẢNG 3.700 M² · KHU ĐẤT: KHOẢNG 3,2 HA |
| 6 | 5s | Ảnh biệt thự từ xa (ảnh) | GIAO DỊCH: KÍN · KHÔNG RAO BÁN |
| 7 | 5s | Beyoncé / cảnh kết (clip) | — |

**Caption đăng bài:** 200 triệu USD — căn nhà đắt nhất lịch sử California thuộc về Beyoncé & Jay-Z 🏛️

**Hashtag:** #beyonce #jayz #malibu #tadaoando #nhacuasao #vutrubds

**⚠️ Kiểm chứng:** Giá 200 triệu USD là tin TMZ, giao dịch kín. Diện tích ~40.000 sqft (Hypebeast ghi 30.000) → dùng "khoảng".

**Nguồn:**
- https://www.hollywoodreporter.com/lifestyle/real-estate/beyonce-jay-z-buy-200-million-malibu-house-tadao-ando-1235497731/
- https://news.artnet.com/art-world/beyonce-jay-z-malibu-house-tadao-ando-2310303
- https://www.homesandgardens.com/news/beyonce-and-jay-zs-tadao-ando-designed-mansion

---

## Tập 6 · Mark Zuckerberg

**Tiêu đề trên màn hình:** Khu nghỉ 270 triệu USD / của Zuckerberg / ở Hawaii có gì?

**Lời voice (gửi nguyên văn):**

> Ông chủ Facebook Mark Zuckerberg bắt đầu mua đất trên đảo Kauai, Hawaii từ năm hai nghìn không trăm mười bốn. Đến nay, khu Ko-o-lau Ranch rộng khoảng một nghìn bốn trăm mẫu Anh, hơn năm trăm sáu mươi héc ta. Theo điều tra của tạp chí Wired, tiền đất khoảng một trăm bảy mươi triệu đô, chi phí xây dựng khoảng một trăm triệu đô, tổng cộng khoảng hai trăm bảy mươi triệu đô la Mỹ, khoảng bảy nghìn tỷ đồng. Khu này được thiết kế để tự cung tự cấp, có bồn nước riêng, hệ thống tự sản xuất thực phẩm, phòng tập, nhà khách và tới mười một ngôi nhà trên cây. Gây tò mò nhất là một không gian ngầm rộng khoảng bốn trăm sáu mươi mét vuông, có cả lối thoát hiểm. Báo chí gọi đó là hầm trú ẩn, nhưng Zuckerberg nói nó chỉ là một tầng hầm nhỏ. Bạn tin phiên bản nào?

**Shot list & thẻ số liệu**

| # | Giây | Cảnh cần tìm | Thẻ số liệu |
|---|---|---|---|
| 1 | 5s | Mark Zuckerberg (clip) | — |
| 2 | 6s | Flycam đảo Kauai, Hawaii (clip) | DIỆN TÍCH: KHOẢNG 1.400 MẪU ANH · QUY ĐỔI: HƠN 560 HA |
| 3 | 10s | Ảnh khu Ko'olau Ranch (ảnh) | TIỀN ĐẤT: KHOẢNG 170 TRIỆU USD · XÂY DỰNG: KHOẢNG 100 TRIỆU USD · TỔNG: KHOẢNG 270 TRIỆU USD |
| 4 | 8s | Thiên nhiên / trang trại trên đảo (ảnh) | NHÀ TRÊN CÂY: 11 |
| 5 | 6s | Minh hoạ không gian ngầm (ảnh) | KHÔNG GIAN NGẦM: KHOẢNG 465 M² |
| 6 | 5s | Zuckerberg trả lời phỏng vấn (clip) | — |
| 7 | 3s | Cảnh kết đảo Kauai (clip) | — |

**Caption đăng bài:** Zuckerberg xây gì trong khu đất 560 héc ta ở Hawaii? Hầm trú ẩn hay chỉ là tầng hầm? 🤔

**Hashtag:** #zuckerberg #hawaii #typhu #nhacuasao #vutrubds

**⚠️ Kiểm chứng:** Toàn bộ chi phí là ƯỚC TÍNH từ điều tra của Wired (12/2023). Diện tích có báo ghi 1.200 mẫu Anh. Zuckerberg phủ nhận chữ "bunker" → đã nêu cả hai phía.

**Nguồn:**
- https://fortune.com/2024/01/29/mark-zuckerberg-underground-bunker-hawaii/
- https://time.com/6551188/mark-zuckerberg-underground-bunker-hawaii-report-reaction
- https://www.hollywoodreporter.com/lifestyle/lifestyle-news/mark-zuckerberg-massive-bunker-hawaii-little-shelter-1236092305/

---

## Tập 7 · Elon Musk

**Tiêu đề trên màn hình:** Tỷ phú Elon Musk / bán sạch biệt thự / ở nhà 50.000 USD?

**Lời voice (gửi nguyên văn):**

> Năm hai nghìn không trăm hai mươi, Elon Musk tuyên bố sẽ bán gần như toàn bộ nhà cửa. Và ông làm thật: lần lượt bán các biệt thự ở California, căn cuối cùng ở vùng vịnh San Francisco được báo chí đưa tin bán khoảng ba mươi đến ba mươi bảy phẩy năm triệu đô. Năm hai nghìn không trăm hai mươi mốt, Musk viết trên Twitter rằng nhà chính của ông chỉ là một căn khoảng năm mươi nghìn đô ở Boca Chica, Texas, thuê lại của SpaceX. Nhiều báo cho rằng đó là mẫu nhà lắp ghép của hãng Boxabl, rộng chỉ khoảng ba mươi lăm mét vuông, dù hãng này chưa từng xác nhận. Musk vẫn giữ lại một ngôi nhà ở vùng vịnh để tổ chức sự kiện. Từ biệt thự hai trăm triệu đô của Beyoncé đến căn nhà năm mươi nghìn đô của tỷ phú, mỗi người một cách sống. Đây là tập cuối mùa một Nhà của sao. Mùa sau bạn muốn xem nhà của ai?

**Shot list & thẻ số liệu**

| # | Giây | Cảnh cần tìm | Thẻ số liệu |
|---|---|---|---|
| 1 | 5s | Elon Musk (clip) | — |
| 2 | 9s | Biệt thự cũ của Musk ở California (ảnh) | CĂN CUỐI BÁN: 30–37,5 TRIỆU USD |
| 3 | 8s | Ảnh chụp tweet năm 2021 của Musk (ảnh) | NHÀ CHÍNH (2021): KHOẢNG 50.000 USD · VỊ TRÍ: BOCA CHICA · TEXAS |
| 4 | 7s | Nhà lắp ghép Boxabl Casita (ảnh) | DIỆN TÍCH: KHOẢNG 35 M² |
| 5 | 3s | Vùng vịnh San Francisco (ảnh) | — |
| 6 | 7s | Ghép: biệt thự Beyoncé vs nhà Boxabl (ảnh) | — |
| 7 | 6s | Cảnh kết mùa / montage 7 căn nhà (clip) | — |

**Caption đăng bài:** Từ 200 triệu USD của Beyoncé đến căn nhà 50.000 USD của Elon Musk 🏠 Mùa sau bạn muốn xem nhà của ai?

**Hashtag:** #elonmusk #tinyhouse #boxabl #nhacuasao #vutrubds

**⚠️ Kiểm chứng:** Thông tin là năm 2021, chưa có cập nhật mới — kịch bản đã ghi rõ năm. Boxabl CHƯA xác nhận; có nguồn dẫn Musk nói "không thực sự ở Boxabl" → giữ câu "hãng chưa từng xác nhận". Giá căn cuối 30–37,5 triệu USD tuỳ báo.

**Nguồn:**
- https://therealdeal.com/2021/07/04/elon-musk-says-hes-living-in-a-375-sf-prefab-casita
- https://theweek.com/elon-musk/1002076/elon-musk-apparently-lives-in-a-little-box-on-the-texas-coast
- https://www.homesandgardens.com/news/elon-musks-property-portfolio

---
