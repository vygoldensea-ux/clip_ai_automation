# Nguồn ảnh + kiểm chứng · pt001 Blanca City (Vũng Tàu, TP.HCM)

## Ảnh kênh gửi (12/2026)

| File | Nội dung | Nguồn | Ghi chú |
|---|---|---|---|
| casa-villa.jpg | Nhà mẫu phân khu Casa (ảnh thực tế) | Do kênh cung cấp, tổng hợp | credit "Ảnh: tổng hợp" — dùng cho mở đầu 3D, tiêu đề, đoạn "thời hạn sở hữu" |
| casa-villa-lines.png | Bản vẽ nét vàng tách từ casa-villa.jpg (scripts/bds-lineart.py --glow) | tác phẩm phái sinh của ảnh trên | mở đầu 3D |
| casa-render.jpg | Phối cảnh phân khu Casa (không phải ảnh thật) | Do kênh cung cấp, tổng hợp | đoạn "giá", "mốc bàn giao" |
| blanca-aerial.jpg | Phối cảnh toàn cảnh Blanca City | Do kênh cung cấp, tổng hợp | ảnh bìa, cảnh zoom dự án, đoạn 1–2 |
| sun-world-aqua.jpg | Công viên nước Sun World Vũng Tàu Aqua Adventure, ảnh flycam thực tế | Do kênh cung cấp, tổng hợp | đoạn "Sun World mở cửa 2/2026" |
| cao-toc-bien-hoa-vung-tau.jpg | Đồ hoạ hướng tuyến cao tốc Biên Hòa – Vũng Tàu (nút giao Long Thành → Hội Bài – Châu Pha → QL51 / QL56) | Do kênh cung cấp — đồ hoạ báo **Dân Trí** (có logo) | credit "Đồ hoạ: Dân Trí"; khung sticker cắt mất góc logo → credit ghi rõ nguồn |
| vietnam-map.jpg | Bản đồ Việt Nam dạng ảnh | Do kênh cung cấp | **không dùng nữa** — thay bằng bản đồ vector bên dưới |

## Clip từ video ref kênh gửi (bản 3, 12/2026)

Cắt từ video ngang 18s kênh gửi (`7c1d92cc-1204_1.mp4`, 1920×1080, không rõ gốc — có vẻ phim giới thiệu dự án). Ref là phim 24fps đóng vào file 30fps (cứ 5 khung lặp 1) → bỏ khung lặp lấy lại 24fps thật (`decimate`), rồi làm chậm + nội suy ra 30fps cho khớp độ dài đoạn (hết khựng). Đã bỏ tiếng, thu 1280×720.
Phim phối cảnh → credit ghi "(không phải ảnh thật)"; cảnh flycam → "Video: tổng hợp".

| File | Cảnh trong ref | Nội dung | Dùng ở đoạn |
|---|---|---|---|
| ref-skyline.mp4 | 12,8–18,0s | Phối cảnh các toà tháp nhìn từ biển | 1 · Blanca City 96 ha |
| ref-plaza.mp4 | 3,6–6,0s | Phối cảnh quảng trường trắng, hàng cọ, mặt biển | 2 · Thành phố trắng |
| ref-aqua.mp4 | 6,1–10,0s | Phối cảnh hồ tạo sóng + làn trượt công viên nước | 4 · Sun World |
| ref-mall.mp4 | 10,1–12,6s | Phối cảnh trung tâm thương mại mặt biển + tháp | 5 · Theo quy hoạch |
| ref-vungtau.mp4 | 0–1,2s | Flycam núi Nhỏ, bờ biển Vũng Tàu | 6 · Biển trước nhà |
| (không dùng) | 1,3–3,5s | Cảng container | kịch bản không nói tới cảng |

## Ảnh Wikimedia Commons (bản 1280px)

| File | Nội dung | Tác giả · giấy phép | Trang gốc |
|---|---|---|---|
| bai-sau-1.jpg (chưa dùng — thay bằng đồ hoạ cao tốc) | Biển Bãi Sau, Vũng Tàu (2013) → "Ảnh minh hoạ" | Balou46 · CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:VN-vungtau-bai-sau-1.jpg |
| bai-sau-2.jpg | Biển Bãi Sau, Vũng Tàu (2013) → "Ảnh minh hoạ" | Balou46 · CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:VN-vungtau-bai-sau-2.jpg |
| vung-tau-beach-vertical.jpg | Biển Vũng Tàu ngày lễ (2016) → "Ảnh minh hoạ" | Nh.Nguyen · CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Vung_Tau_Beach_On_Holiday.jpg |

## Bản đồ vector (mở đầu zoom) — `src/bds/maps/vn-map.ts`, sinh bởi `scripts/bds-vnmap.py`

| Lớp | Nguồn · giấy phép |
|---|---|
| Đường biên quốc gia + 63 tỉnh (cũ), **có quần đảo Hoàng Sa, Trường Sa** | geoBoundaries VNM ADM0/ADM1 · Public Domain |
| Quận/huyện + bờ biển chi tiết vùng TP.HCM mới, Đồng Nai, Long An, Tiền Giang, Bến Tre | geoBoundaries VNM ADM2 — OCHA ROAP, Government of Viet Nam · CC BY 3.0 IGO |
| Nước láng giềng | Natural Earth 10m admin-0 · Public Domain |

Vùng tô vàng nhạt = TP.HCM sau sáp nhập 07/2025 (TP.HCM + Bình Dương + Bà Rịa – Vũng Tàu, gồm Côn Đảo).

`voice.wav` = giọng tạo bằng VieNeu-TTS (clone giọng dẫn tin `bds-news-voice`, `--speed 1.1`), có watermark AI mặc định của VieNeu.

## Kiểm chứng kịch bản (04/12/2026)

| Chi tiết trong bản nháp | Kết quả | Đã sửa thành |
|---|---|---|
| Quy mô dự án | ⚠️ The Investor ghi 96 ha; VnExpress / Sun Group ghi 96,6 ha | "khoảng 96 héc ta" |
| Vốn "37.000 tỷ" | ✅ Khoảng 37.000 tỷ đồng (~1,43 tỷ USD) — The Investor, CafeLand | giữ, viết "khoảng" trên thẻ số |
| Khởi công | ✅ 16/5/2025 | "khởi công tháng năm năm ngoái" |
| "6 tòa tháp 34–40 tầng" | ✅ Phân khu Blanca, ra mắt 06/2025, kiến trúc Aedas (VTC, Diễn đàn Doanh nghiệp) | giữ |
| "13.000 cư dân" | ✅ Dự kiến khoảng 13.000 cư dân khi hoàn thành (The Investor) | "dự kiến khoảng mười ba nghìn cư dân" |
| Công viên nước | ✅ Sun World Vũng Tàu Aqua Adventure khai trương 12/02/2026 (SGGP); diện tích các nguồn lệch 15 / 19 ha | nói mốc mở cửa, **không nêu diện tích** |
| Cao tốc Biên Hòa – Vũng Tàu | ✅ Thông xe toàn tuyến 18/5/2026 (Tiền Phong), dài gần 54 km | "thông xe toàn tuyến từ tháng năm" |
| Vũng Tàu thuộc TP.HCM | ✅ Sáp nhập tỉnh 07/2025 | giữ |
| Giá studio, 2 phòng ngủ | ⚠️ Chỉ có ở **trang môi giới** (studio khoảng 2,8–3,4 tỷ; 2PN 5,8–7,5 tỷ; đơn giá hay dẫn khoảng 94 triệu/m²) | "theo các sàn môi giới… từ khoảng ba tỷ / sáu đến bảy tỷ", thẻ "MÔI GIỚI" |
| Thời hạn sở hữu | ⚠️ Trang bán hàng: căn hộ Blanca 50 năm; Beacon + Casa lâu dài (có trang ghi Casa Villa 50 năm) | "theo thông tin bán hàng…" + khuyên kiểm tra |
| Mốc bàn giao | ❌ Lệch: trang ghi Q4/2026, trang ghi từ 2027; Beacon 04/2026 còn làm móng (CafeLand) | **không nêu mốc** → "hỏi mốc ghi trong hợp đồng" |
| Chiết khấu, "sổ hồng ngay", lợi nhuận cam kết | ❌ Quảng cáo môi giới | **bỏ** |
| (bản 2) "Thành phố trắng", kiến trúc | ✅ Kiến trúc giao thoa Pháp, Bồ Đào Nha, Việt Nam, cảm hứng văn hoá hàng hải (VOV); Casa phong cách Iberia, Aedas phối hợp (SGGP) — đều là mô tả của chủ đầu tư | "theo chủ đầu tư…" |
| (bản 2) 3 kiểu nhà, "hơn 200 mẫu" Casa | ✅ Tháp Blanca, tòa Beacon, thấp tầng Casa; hơn 200 mẫu nhà phố, biệt thự (SGGP, Tuổi Trẻ — bài doanh nghiệp) | giữ |
| (bản 2) Công viên nước | ✅ Khoảng 15 ha (có trang ghi 19 ha), 20 trò chơi lớn, gần 100 làn trượt, hồ tạo sóng khoảng 6.000 m², mở 12/02/2026 (Người Quan Sát, Sun Group) | "khoảng 15 ha", "khoảng 6.000 m²", "gần 100 làn trượt" |
| (bản 2) Tiện ích theo quy hoạch | ⚠️ TTTM mặt biển khoảng 5 ha (VOV); khách sạn, trường liên cấp, trung tâm y tế, công viên, phố đi bộ — **chỉ theo chủ đầu tư, chưa xây** | nói "theo quy hoạch" + cú lật "nhiều tiện ích vẫn còn trên bản vẽ" |
| (bản 2) "Bãi biển riêng gần 1 km" | ❌ Chỉ thấy ở trang môi giới / quảng cáo | **bỏ** |
| Vị trí ghim bản đồ | ✅ Đường 3/2, sát biển Bãi Sau (khoảng 107,125°E, 10,365°N) | giữ |

Ngày đăng dự kiến 06/12/2026 — kiểm tra lại khi đăng.
