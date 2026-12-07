# Nguồn ảnh + kiểm chứng · tn001 Giá chung cư cũ Hà Nội, TP.HCM về quanh 60 triệu/m² (Tin nóng BĐS)

## Ảnh Wikimedia Commons (bản 1280px) — đều là **ảnh minh hoạ** (không gắn với dự án cụ thể trong tin)

| File | Nội dung | Tác giả · giấy phép | Trang gốc |
|---|---|---|---|
| hanoi-skyline-ba-vi.jpg | Hà Nội lúc hoàng hôn, núi Ba Vì phía xa (2025) — ảnh bìa | Quangnlnhe182394 · CC0 | https://commons.wikimedia.org/wiki/File:Hanoi_skyline_with_Ba_Vi_Mountain.jpg |
| hanoi-night-vertical.jpg | Ảnh dọc cắt từ ảnh trên (`scripts/bds-vertical.py --crop 0.5,0.92`) — toà nhà dựng 3D, tiêu đề | phái sinh · CC0 | như trên |
| hanoi-night-vertical-lines.png | Nét vàng 3D (`scripts/bds-lineart.py --glow 5 --keep 0.1`) | phái sinh · CC0 | như trên |
| hanoi-skyline-nks.jpg | Toàn cảnh Hà Nội, cầu Nhật Tân, sông Hồng (2022) — cảnh nở ra từ ghim bản đồ (ảnh có dấu chữ ký "nks" của tác giả) | NKSTTSSHNVN · CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Hanoi_Skyline_-_NKS.jpg |
| hoang-mai-apartments.jpg | Chung cư quận Hoàng Mai, Hà Nội (2016) | Vuong Tri Binh · CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Hoang_Mai_apartment_complexes_in_2016.jpg |
| minh-khai-apartments.jpg | Chung cư phố Minh Khai, Hà Nội (2016) | Vuong Tri Binh · CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Minh_Khai_street_apartment_buildings_in_2016_HN.jpg |
| le-grand-jardin.jpg | Dự án căn hộ Le Grand Jardin, Hà Nội (2021) | Diaochanoi1 · CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Le_Grand_Jandin.jpg |
| den-lu-evening.jpg | Công viên hồ Đền Lừ buổi tối, chung cư phía xa (2026) | Vmosnokia31 · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Công_viên_hồ_Đền_Lừ_vào_buổi_tối.jpg |
| hcmc-panorama-2019.jpg | TP.HCM lúc hoàng hôn, Landmark 81 (2019) | Lê Minh Phát · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_City_panorama_2019.jpg |
| q7-tan-hung.jpg | Phường Tân Hưng (Quận 7 cũ), TP.HCM | trungydang · CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Tân_Hưng,_District_7,_Ho_Chi_Minh,_Vietnam_-_panoramio_(3).jpg |
| sunrise-city-vertical.jpg (chưa dùng) | Khu Sunrise City, Quận 7 cũ, TP.HCM | trungydang · CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Khu_đô_thị_Sunrise_City,_Tân_Hưng,_Quận_7,_TPHCM,_Vietnam_-_panoramio_(1).jpg |

## B-roll video (giữ màu) — cắt từ video flycam Hà Nội **kênh gửi 07/12/2026** (22s, 1920×1080, không rõ tác giả gốc → kênh tự đảm bảo quyền dùng)

| File | Cảnh (giây trong video gốc) | Dùng ở đoạn | Xử lý |
|---|---|---|---|
| broll-hn-day.mp4 | Hồ Tây nhìn từ trên, bán đảo Quảng An, khu chung cư (0,87–5,40) | Thứ cấp Hà Nội khoảng 60 triệu/m² | chậm ×1,62 |
| broll-hn-tower.mp4 | Toà tháp văn phòng ban đêm (9,52–12,80) | Nhà mới mở bán, Hà Nội 86 triệu | chậm ×1,71 |
| broll-hn-bridge.mp4 | Cầu vòm đổi màu đèn ban đêm (16,87–22,03) | Hà Nội bán được 3.900 căn | chậm ×1,65 |
| broll-hn-hoan-kiem.mp4 | Hồ Gươm đêm + cụm cao ốc (5,47–9,42 và 12,87–16,80) | Nội đô Hà Nội khoảng 102 triệu/m² | ×1,01 |

Xử lý: `trim` → 1280×720 → `setpts` làm chậm → `minterpolate` 30 fps (mci) → libx264 crf 20, bỏ tiếng. Credit trong clip: "Flycam Hà Nội · Video: kênh gửi". Các ảnh Commons cũ của 4 đoạn này (hoang-mai, le-grand-jardin, minh-khai, den-lu) giữ trong thư mục, hiện chưa dùng.
Video flycam Commons tìm được nhưng chưa tải được (Commons chặn tạm máy chủ cloud): "Hà Nội và Tp. Hồ Chí Minh nhìn từ trên cao.webm" (1.61 Media, CC BY 3.0) — hợp cho các đoạn TP.HCM nếu cần.

Bản đồ vector mở đầu: như pt001 (`src/bds/maps/vn-map.ts` — geoBoundaries VNM ADM0/ADM1 Public Domain, có Hoàng Sa, Trường Sa; ADM2 OCHA ROAP CC BY 3.0 IGO; Natural Earth). Ghim Hà Nội khoảng 105,84°E, 21,03°N.

## Kiểm chứng (07/12/2026) — tin chính: báo cáo CBRE quý III/2026, báo đăng 30/11–01/12/2026

| Chi tiết | Kết quả | Trong clip |
|---|---|---|
| Thứ cấp Hà Nội khoảng 60 triệu/m², −5% theo quý, −8% theo năm | ✅ CBRE quý III/2026 (Dân Trí, Tiền Phong, Doanh nghiệp & Tiếp thị) — là **giá rao bán** | "giá rao bán căn hộ thứ cấp" |
| Thứ cấp TP.HCM khoảng 60 triệu/m², −4% theo quý, gần đi ngang theo năm | ✅ như trên | giữ |
| Sơ cấp Hà Nội khoảng 86 triệu/m² thông thuỷ, −9% theo quý | ✅ CBRE (Báo Pháp luật, CafeF) | giữ |
| Sơ cấp TP.HCM khoảng 75 triệu/m² | ✅ CBRE, chưa VAT + phí bảo trì (Người Quan Sát) | giữ |
| Hà Nội bán được khoảng 3.900 căn, −66% so với cùng kỳ | ✅ CBRE quý III (Báo Pháp luật) — "hơn 3.900" | "khoảng ba nghìn chín trăm" |
| Nguyên nhân: lãi vay | ⚠️ Báo cáo nêu chi phí vay vốn là áp lực lớn; mức lãi cụ thể các nguồn lệch (ưu đãi 9–10%, thả nổi 13–15% theo DKRA) | chỉ nói "lãi vay cao… áp lực lớn", **không nêu số** |
| Nội đô Hà Nội sơ cấp khoảng 102 triệu/m² | ✅ CBRE quý III (−6% theo quý) | giữ |
| Giá bình quân phụ thuộc cơ cấu nguồn cung | ✅ Dân Trí: mức giảm chủ yếu do thay đổi cơ cấu nguồn cung, không đồng nghĩa giá dự án giảm mạnh | cú lật "Nhưng…" |
| Số của đơn vị khác | ⚠️ Cushman & Wakefield: sơ cấp Hà Nội khoảng 108 triệu/m²; VARS IRE: 79,3 / 88,3 triệu | **không dùng** — clip chỉ dùng CBRE, nói rõ "theo CBRE" |
| "Lần đầu sau 4 năm giá thứ cấp Hà Nội giảm" | ✅ quý II/2026 (CafeBiz 07/2026) | không đưa vào cho gọn |

Ngày đăng dự kiến 08/12/2026. Nếu CBRE / Savills ra số quý IV trước ngày đăng → cập nhật.

`voice.wav` = giọng tạo bằng VieNeu-TTS, **clone giọng nam dẫn tin** từ video mẫu kênh gửi 07/12/2026 (`voice-presets/bds-tin-nong-voice`, ref 10,76–17,42s), `--speed 1.05`; có watermark AI mặc định của VieNeu. Bản trước dùng giọng có sẵn Minh Triết 1.2.
