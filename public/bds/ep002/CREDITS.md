# Nguồn ảnh tập 2 · Messi — biệt thự Ibiza & các căn nhà khác

| File | Nội dung | Nguồn | Ghi chú |
|---|---|---|---|
| messi-inter-miami.jpg | Messi ăn mừng trong áo Inter Miami (Suárez phía sau) | Do kênh cung cấp, tổng hợp từ báo chí | Chuyển từ .webp |
| messi-10.jpg | Messi quay lưng, áo số 10 Inter Miami | Do kênh cung cấp, tổng hợp | Ảnh nhỏ 335×597 — nên thay ảnh nét hơn |
| messi-family-copa.jpg | Messi, Antonela và 3 con bên cúp Copa América 2024 | Do kênh cung cấp, tổng hợp (Instagram gia đình) | KHÔNG phải cúp World Cup |
| fort-lauderdale-aerial.jpg | Flycam dinh thự ven kênh ở Fort Lauderdale | Do kênh cung cấp, tổng hợp | Nên ghi rõ tên báo/môi giới gốc trước khi đăng |
| ibiza-vandalised.jpg | Biệt thự Ibiza bị phun sơn, 2 thành viên Futuro Vegetal cầm băng rôn | Ảnh do nhóm Futuro Vegetal phát hành, báo chí đăng lại (08/2024) | Ảnh báo chí — dùng ngắn, có bình luận |
| ibiza-villa-headland.jpg | Biệt thự trên mũi đá ven biển (flycam) | Do kênh cung cấp (ảnh 300px, đã phóng to) | Kênh nói là căn Ibiza — CHƯA xác minh là của Messi → ghi "Ảnh minh hoạ" |
| ibiza-villa-pool.jpg | Khu biệt thự trắng, hồ bơi, đảo đá phía xa | Do kênh cung cấp (ảnh 300px, đã phóng to) | Như trên; nhiều ghế tắm nắng, có thể là khách sạn → ghi "Ảnh minh hoạ" |
| ibiza-iss.jpg | Đảo Ibiza chụp từ Trạm Vũ trụ Quốc tế (ISS035-E-007431) | NASA, public domain — https://commons.wikimedia.org/wiki/File:Ibiza_ISS035-E-007431.jpg | |

## Ảnh kênh đã gửi nhưng CHƯA có file trong repo

Gửi lại dưới dạng file (hoặc đặt vào thư mục này) rồi đổi `src` trong `src/bds/episodes/s1-nha-cua-sao.ts` (chỗ có `TODO`):

| Tên file đề xuất | Nội dung | Thay cho segment |
|---|---|---|
| porsche-tower-car-lift.jpg | Thang máy chở xe Porsche Design Tower | "Một căn hộ ở tòa tháp Porsche Design…" |
| porsche-tower-interior.jpg | Phòng khách view biển (Sunny Isles) | cùng segment trên |
| castelldefels-house.jpg | Nhà trắng ở Castelldefels | "Và ngôi nhà ở Castelldefels…" |
| ibiza-villa-minh-hoa.jpg | Biệt thự trắng cong, hồ bơi | chỉ dùng kèm `credit: 'Ảnh minh hoạ'` — chưa xác minh là căn ở Ibiza |

`voice.wav` = giọng tạo bằng VieNeu-TTS (clone giọng dẫn tin từ `voice-presets/bds-news-voice/`), có watermark AI mặc định của VieNeu.

## Kiểm chứng kịch bản (02/12/2026)

| Chi tiết trong bản nháp | Kết quả | Đã sửa thành |
|---|---|---|
| 8 Quả bóng Vàng, 1 World Cup | ✅ Đúng (2024 Rodri, 2025 Dembélé, 2026 Harry Kane; World Cup 2026 Argentina thua Tây Ban Nha ở chung kết) | giữ |
| Mua biệt thự Ibiza khoảng 11 triệu euro năm 2022 | ✅ (Ara, Periódico de Ibiza: 02/2022, Cala Tarida, Sant Josep) | giữ, thêm vị trí |
| "Hơn 300 tỷ đồng" | ✅ 11 triệu € × ~30.000 đ ≈ 330 tỷ | giữ |
| Hồ bơi nhìn thẳng ra biển, tường trắng tối giản | ⚠️ Không tìm được nguồn đáng tin | bỏ; chỉ nói "tường trắng" khi ảnh phun sơn cho thấy |
| "Ba bố con đá bóng" | ❌ Messi có 3 con trai (4 bố con) và là suy đoán | bỏ |
| Phun sơn **năm 2023** | ❌ Sai — là **06/08/2024** | tháng 8/2024 |
| Lý do: "xây ở vùng cần bảo vệ thiên nhiên" | ❌ Không có nguồn — nhóm gọi là "biệt thự trái phép", dẫn báo cáo Oxfam về khí thải của 1% giàu nhất | sửa theo đúng phát biểu |
| (mới) Bị từ chối giấy phép cuối vì phòng xây thêm trong gara | ✅ Ara, Periódico de Ibiza, La Nación (2022) | dùng làm cú lật |
| Fort Lauderdale ~10,75 triệu USD | ✅ CBS, NBC (deed 01/09/2023, 8 phòng ngủ, ~5 dặm tới sân) | giữ |
| Porsche Design Tower ~7 triệu USD | ⚠️ Mua 2019 khoảng 5 triệu USD; ~7,75 triệu là giá rao bán sau đó | không nêu giá trong voice |
| Nhà Castelldefels thời Barca | ✅ khu Bellamar, vẫn giữ sau 2021 | giữ |
| "Tập sau: Dinh thự của Ronaldo" | ❌ Ronaldo đã là tập 1 (ep001); tập 3 là Beckham | "tập sau: căn penthouse của Beckham" |

## Ảnh kênh gửi nhưng KHÔNG dùng cho Ibiza

Hai ảnh flycam nhà mái ngói nâu bên kênh đào có bến thuyền, phía sau là dãy cao tầng ven biển → là Fort Lauderdale (Florida), không phải Ibiza. Ảnh thật của căn Ibiza trên báo (La Nación, Mendoza Post) lấy từ portfolio của Romano Arquitectura.
