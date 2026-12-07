---
name: bds-tap-moi
description: Làm một tập video mới cho kênh Vũ Trụ Bất Động Sản (VINIVERS) — nhà của sao, tin nóng BĐS, phân tích nhà ở. Dùng khi được nhờ "làm tập epXXX", "video BĐS", "nhà của sao", "Vũ Trụ BĐS", viết kịch bản, kiểm chứng số liệu, tìm ảnh, tạo giọng VieNeu, canh thời gian hoặc render clip dọc 1080×1920 của kênh.
---

# Làm 1 tập kênh Vũ Trụ BĐS — quy trình đã chạy thật (ep001–ep003)

> Mạch **Nhà của sao** → dùng lệnh `/nhacuasao` (skill `nhacuasao`, trọn bộ edit ep003). Mạch **Phân tích nhà ở** → `/phantichnhao`. Mạch **Tin nóng BĐS** → `/tinnongbds` (trọn bộ edit tn001). File này là quy trình chung cho mọi mạch.

Đọc trước: `CLAUDE.md` (phần đầu), `src/bds/CHANNEL.md`, `src/bds/STYLE-DAN-CHUYEN.md`.
Tập mẫu: `ep002` (Messi) và `ep003` (Beckham) trong `src/bds/episodes/s1-nha-cua-sao.ts`, kèm `public/bds/ep00X/CREDITS.md`.
Rule kênh crypto "Xóm Làm Crypto" trong `CLAUDE.md` **không áp dụng** cho kênh này.

## 0. Không được làm
- Không tự dựng layout / component mới: chỉ dùng template `Bds-<id>` = `src/bds/BdsReel.tsx`, mỗi tập là 1 object dữ liệu.
- Không bịa lời thoại cho người thật; không đưa số liệu không có nguồn.
- Không tạo giọng trước khi kênh **duyệt bảng phát âm** (hoặc kênh chọn "tạo giọng thử để nghe").

## 1. Kịch bản (theo STYLE-DAN-CHUYEN.md)
Hook có hành trình/nghịch lý + con số → bối cảnh (mua khi nào, bao nhiêu) → chi tiết dồn nhanh (`[nhanh]`) → nối tập trước →
**cú lật "Nhưng"** ở ~45–60% (`[chậm]`) → các căn khác → chuyện bên lề có nguồn → câu chốt 2 vế → câu hỏi + "tập sau: …".
- Số viết bằng chữ ("mười chín phẩy tám triệu đô"); tiền VND quy đổi để trên **thẻ số liệu**, không cần đọc hết.
- **Độ dài:** giọng thật chạy khoảng 5,2 âm tiết/giây (sau `--speed 1.1`) — 380 từ ≈ 89s là QUÁ DÀI.
  Nhà của sao: nhắm **~300 từ ≈ 70s** (tối đa 45–60s là lý tưởng). Đếm từ trước khi tạo giọng.
- Kết nối mùa: tập sau lấy từ `src/bds/series/s1-nha-cua-sao.md`.

## 2. Kiểm chứng
- Mọi con số → `refs` (link + 1 dòng ghi chú) và bảng **"chi tiết nháp → đúng/sai → đã sửa"** trong `public/bds/<ep>/CREDITS.md`.
- Báo lệch nhau → dùng "khoảng / theo báo…", hoặc bỏ. Chênh lệch mua–bán ghi "chưa trừ chi phí", không gọi là "lãi".
- Tỷ giá tham khảo: ~26.000 VND/USD, ~30.000 VND/EUR, ~34.000 VND/GBP, làm tròn xuống ("hơn").
- Trên cloud: WebFetch thường bị chặn với trang báo → dùng WebSearch (đọc trích đoạn), ghi URL gốc vào `refs`.

## 3. Ảnh
- Ưu tiên ảnh kênh gửi (lưu `public/bds/<ep>/`, tên file mô tả, chuyển .webp → .jpg). Ảnh < ~1000px rộng: phóng Lanczos + unsharp nhẹ và **báo kênh là ảnh mềm**.
- Tự tìm: `python3 scripts/fetch-commons.py search "<từ khoá>"` rồi `... get <ep> "<file-đích>.jpg=<Tên file Commons>"`
  (chỉ bản 1280px; bị 429 thì chậm lại, không giả User-Agent).
- `credit` mỗi ảnh: mô tả · tác giả / giấy phép. Ảnh không phải chính căn nhà → **"Ảnh minh hoạ"**. Ảnh có watermark báo → không dùng.
- Kiểm tra bằng mắt (ghép contact sheet) trước khi dùng: tránh biển quảng cáo có người lạ, ảnh sai địa điểm.

## 4. Giọng
- Thêm cách đọc từ nước ngoài vào `PRONOUNCE` trong `scripts/vieneu-voice.py` (cụm dài đặt TRƯỚC từ đơn, vd "Inter Miami" tách "Inter" + "Miami").
  Tránh cách đọc thành từ tục (vd Hadid ≠ "ha đít" → "ha đi"). Gửi bảng cho kênh duyệt.
- `npm run voice:vieneu -- --episode <ep> --speed 1.1` (lần đầu tải model ~540 MB từ huggingface.co; bị 429 thì script tự chờ).
- Script in **"Mốc kết thúc câu (giây)"** + `voiceSec` → điền `voice: 'bds/<ep>/voice.wav'`, `voiceSec`.

## 5. Canh hình
- `title.sec` = mốc câu 1. Mỗi segment = khoảng giữa 2 mốc (gộp câu < 2s vào câu bên cạnh); ghi dãy mốc vào comment trên `segments`.
- Thẻ số liệu (`facts`): tối đa 2 thẻ/segment, viết **"KHOẢNG"**, KHÔNG dùng dấu `~` (lên hình trông như dấu trừ).
- `source` ngắn (≤ 2 dòng, vd `['Nguồn: NY Post, báo Anh', 'Hình ảnh tổng hợp']`). Tiêu đề ≤ 22 ký tự/dòng, 2–4 dòng.
- Kiểm tra kiểu: `npx tsc --noEmit -p .`

## 5b. Thiết kế mới (12/2026): đen · trắng · vàng, không giấy xé
- **Ảnh bìa 0,2s** `cover` cho mọi tập: số nổi bật nhất (giá, %, diện tích) + tên + địa điểm. Xem ep003.
- Ảnh bìa có **ngôi sao xoá nền đứng giữa**: `python3 scripts/bds-cutout.py <ảnh> public/bds/<ep>/<ten>-cutout.png --bottom 0.6` (pip install rembg; xem `-check.jpg` trên nền xám, KHÔNG commit file check) → `cover.cutout`. Ảnh chân dung nền tối, nét, ≥ 1500px là đẹp nhất.
- **Nhà của sao** → `hook3d`: chọn ảnh dọc rõ nét kiến trúc, chạy `python3 scripts/bds-lineart.py public/bds/<ep>/<ảnh>.jpg public/bds/<ep>/<ảnh>-lines.png`
  (nhiễu nhiều → `--keep 0.08`; thiếu nét → `--keep 0.18`). Canh `outline` bằng lưới % trên ảnh đã cắt 1080×1920 theo `focus`,
  rồi `npx remotion still … --frame=<cover+84>` để kiểm tra đường bao nằm đúng chỗ. `title.sec` ≥ 3,2s.
- **Phân tích** → mỗi segment có `kinetic` (`# ` dòng to, `==từ==` highlight) + ảnh minh hoạ (thành sticker halftone) + `facts` nếu cần.
  Mẫu: `Bds-demo-analysis-kinetic` trong `src/bds/episodes/demo.ts`. Chuyên gia nói → `fit: 'full'` như cũ.
- **Đừng** thêm CSS `drop-shadow`/`mask-image` phủ cả màn trong lớp 3D, cũng đừng dùng `preserve-3d`: ảnh tĩnh vẫn đúng nhưng khi render nhiều luồng, khung bị lặp thành nhiều ô. Quầng sáng đã có sẵn trong PNG (`--glow`). Sau khi render phải trích khung 1–3s ra xem.
- Kiểm tra nhanh từng khung: `npx remotion still src/index.ts Bds-<ep> out.jpg --frame=N --scale=0.5 --browser-executable=$BROWSER`.

## 5c. Safe zone TikTok
- Chữ/số/logo/nhãn chỉ nằm trong x 60–940, y 250–1470 (`SAFE` trong `brand.ts`). Template đã canh sẵn: KHÔNG đặt toạ độ tay ngoài vùng này.
- Dữ liệu tập cũng phải vừa: tiêu đề ≤ 22 ký tự/dòng, giá trị thẻ số ≤ 26 ký tự, `hook3d.labels` đặt trong x 10–85%, y 15–75%.
- Sau render: `python3 scripts/bds-check.py <ep> --title-sec <title.sec>` → `<ep>-frames.png` + `<ep>-safezone.jpg`; không chữ nào được rơi vào vùng đỏ.

## 6. Render & bàn giao
- `BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome npm run render:bds -- <ep>` → `outputs/bds/<ep>.mp4` (−14 LUFS).
- Trích khung: `ffmpeg -ss <giây> -i outputs/bds/<ep>.mp4 -frames:v 1 frame.jpg` → xem lại từng khung (thẻ số, credit, cắt mặt).
- Ghép 4 khung thành `outputs/bds/<ep>-frames.png` (`git add -f`, vì `outputs/` bị ignore), gửi kênh video + 4 khung.
- Commit + push lên nhánh được giao; mp4 không commit.

## Checklist cuối
- [ ] Mọi số có nguồn trong `refs` + bảng kiểm chứng trong CREDITS.md
- [ ] Mọi ảnh có `credit`; ảnh không phải căn nhà ghi "Ảnh minh hoạ"
- [ ] Không còn `~`, `[ngoặc vuông]`, placeholder; `voiceSec` khớp file
- [ ] Bảng phát âm đã được kênh duyệt; giọng `--speed 1.1`
- [ ] Đã xem 4+ khung hình sau render + ảnh safe zone (không chữ nào trong vùng đỏ)
