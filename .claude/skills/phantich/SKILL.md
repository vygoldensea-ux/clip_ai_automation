---
name: phantich
description: Làm trọn 1 tập "Phân tích nhà ở" kênh Vũ Trụ BĐS (VINIVERS) — dạng kinetic nền sáng (chữ gõ, highlight vàng, ảnh sticker halftone, nét vẽ tay), phân tích 1 dự án / 1 khu vực / 1 câu hỏi mua nhà. Kịch bản trung lập có nguồn, ảnh bìa 0,2s, giọng VieNeu, safe zone TikTok, render, kiểm tra, commit. Gọi bằng /phantich <ptXXX> <dự án / chủ đề> [ghi chú].
argument-hint: <ptXXX> <Tên dự án hoặc câu hỏi> [link báo / ghi chú]
---

# /phantich — 1 tập "Phân tích nhà ở" trọn bộ

Đầu vào: `$ARGUMENTS` (vd `pt002 Vinhomes Green Paradise Cần Giờ`, `pt003 Lương 25 triệu có nên vay mua chung cư?`).
Thiếu mã → tập kế tiếp sau tập cuối trong `src/bds/episodes/s2-phan-tich.ts`.

**Mẫu chuẩn = pt001 (Blanca City Vũng Tàu)** trong `src/bds/episodes/s2-phan-tich.ts` + `public/bds/pt001/`.
Đọc lướt: phần đầu `CLAUDE.md`, `src/bds/CHANNEL.md` (mục 2 + Kinetic + Safe zone), `src/bds/STYLE-DAN-CHUYEN.md`.
Rule "Xóm Làm Crypto" **không áp dụng**. Không dựng layout mới — chỉ thêm 1 object vào `s2-phan-tich.ts` (+ `SEASON_PT`).

Có **2 điểm dừng chờ kênh** (⏸). Ngoài đó tự làm hết.

---

## Bước 1 · Nghiên cứu + kiểm chứng (khác Nhà của sao: nguồn VN, nhiều tin quảng cáo)
- Ưu tiên: báo chính thống (VnExpress, Tuổi Trẻ, Thanh Niên, SGGP, Tiền Phong, CafeF, VnEconomy, The Investor, VIR),
  báo cáo CBRE / Savills / One Housing / Batdongsan.com.vn, văn bản nhà nước (quyết định chủ trương, giấy phép).
- **Trang môi giới / "website chính thức" dự án = quảng cáo.** Chỉ dùng cho giá chào bán, và nói rõ **"theo các sàn môi giới"**.
  Chủ đầu tư công bố → "theo chủ đầu tư". Không nêu chiết khấu, "sổ hồng ngay", "lợi nhuận cam kết".
- Số lệch nhau (diện tích, mốc bàn giao, thời hạn sở hữu…) → "khoảng", nói nguồn, hoặc biến chính chỗ lệch thành lời khuyên kiểm tra
  (vd "mỗi trang báo một mốc bàn giao — hỏi mốc ghi trong hợp đồng").
- Ghi `refs` (link + 1 dòng ghi chú) + bảng **"chi tiết nháp → đúng/sai → đã sửa"** trong `public/bds/<pt>/CREDITS.md`.
- Sáp nhập 07/2025: Bà Rịa – Vũng Tàu, Bình Dương thuộc TP.HCM… → gọi địa danh theo tên mới, nhắc tên cũ nếu cần.

## Bước 2 · Kịch bản (~230–260 từ ≈ 55–60s)
Hook (hành trình / nghịch lý + con số) → dự án là gì (chủ đầu tư, quy mô, vốn, tiến độ) → hạ tầng / bối cảnh thị trường
→ giá (có nguồn) → **cú lật "Nhưng… có 3 điều cần xem kỹ"** `[chậm]` (pháp lý / thời hạn sở hữu · tiến độ bàn giao · dòng tiền, cho thuê, nguồn cung)
→ câu chốt 2 vế → **"Thông tin chỉ để tham khảo, không phải lời khuyên đầu tư."** → câu hỏi kéo bình luận.
- Trung lập: không "nên mua", không "chắc chắn tăng giá", không chê chủ đầu tư. Nói rủi ro bằng câu hỏi người mua nên đặt ra.
- Số viết bằng chữ trong `script`; viết tắt đọc dài ra ("Thành phố Hồ Chí Minh", "Ba Tháng Hai").

## Bước 3 · Dữ liệu tập (dạng kinetic)
- Mỗi segment 1 ý, có `kinetic`: `\n` xuống dòng · `# ` dòng TO · `==chữ==` highlight vàng. 2–3 dòng, dòng to ≤ 20 ký tự.
- Ảnh → sticker đen trắng halftone (ảnh màu nào cũng được, ảnh rộng cũng được). `doodle`: `arrow` / `circle` / `underline` / `none`.
- Đoạn "Nhưng…" và đoạn "tham khảo" để `media.src: ''` → chữ đứng giữa màn, không sticker.
- `facts` tối đa 1 thẻ/segment ở dạng này (chỗ hẹp), nhãn ≤ 12 ký tự, giá trị ≤ 26 ký tự, viết "KHOẢNG", không `~`.
- `title.headline` 3 dòng ≤ 22 ký tự; dòng cuối là câu hỏi/cú hích (tô vàng). `title.media` = ảnh dọc đẹp nhất.
- `cover` (ảnh bìa 0,2s): `big` = con số đinh (vốn, giá/m², %), `name` = tên dự án/chủ đề, `place` = địa điểm. Không cần `cutout`.
- `source` 2 dòng ngắn, ghi cả "sàn môi giới" nếu dùng giá môi giới.

### Mở đầu zoom bản đồ (`hookMap`) — bộ edit pt001
Bản đồ VECTOR Việt Nam (luôn có Hoàng Sa, Trường Sa) → ghim thành phố → ảnh toàn cảnh dự án nở ra từ ghim → căn nhà dựng 3D → tiêu đề.
```ts
hookMap: {
  map: {vector: true, startAt: [108.6, 15.6], at: [107.125, 10.365], spanKm: [1700, 6], label: 'VŨNG TÀU', sub: 'NAY THUỘC TP.HCM'},
  site: {media: {kind: 'image', src: 'bds/<pt>/<anh-toan-canh>.jpg'}, size: [w, h], at: [69, 36], zoom: [0.3, 5], label: 'TÊN DỰ ÁN', sub: 'KHOẢNG 96 HA'},
  build: {media: {...ảnh căn nhà}, lines: 'bds/<pt>/<anh>-lines.png', outline: [[x,y]×4], labels: [{text: 'PHÂN KHU …', at: [50, 18]}]},
},
```
- `at` = [kinh độ, vĩ độ] dự án (tra Google Maps). `spanKm` cuối ≈ 6 (thấy bờ biển / đường phố quanh dự án).
- Dự án ngoài vùng chi tiết mặc định (TP.HCM mới, Đồng Nai, Long An, Tiền Giang, Bến Tre) → dựng lại dữ liệu cho zoom sâu nét bờ:
  `python3 scripts/bds-vnmap.py --detail "Đà Nẵng,Quảng Nam"` (tên tỉnh cũ như geoBoundaries ADM1; thiếu tên → script in danh sách hợp lệ).
- `site.size` = kích thước thật của ảnh; `site.at` = % ảnh nơi có căn nhà sẽ dựng 3D.
- `title.sec` ≥ 6,4s (mở đầu dài) — thường = hết câu hook + ~0,8s để đọc tiêu đề, rút đoạn 1 tương ứng.
- Kiểm tra: `npx remotion still src/index.ts Bds-<pt> o.jpg --frame=<6|20|36|50|70|90> --scale=0.5 --browser-executable=$BROWSER`.
- Dữ liệu bản đồ ghi vào CREDITS: geoBoundaries (PD), OCHA ROAP / Government of Viet Nam (CC BY 3.0 IGO), Natural Earth (PD).

## Bước 4 · Ảnh
- Ảnh kênh gửi (phối cảnh, ảnh thực tế công trường, bảng giá…) → `public/bds/<pt>/`; **gửi dạng file đính kèm**.
- Thiếu → Wikimedia Commons `python3 scripts/fetch-commons.py search/get` (ảnh khu vực, đường, biển, chung cư → "Ảnh minh hoạ").
- Ảnh phối cảnh / ảnh chủ đầu tư → credit "Ảnh: chủ đầu tư" hoặc "Phối cảnh dự án · Nguồn: <báo>". Không dùng ảnh có watermark sàn môi giới.

## Bước 5 · Phát âm ⏸ ĐIỂM DỪNG 1
- Tên nước ngoài (tên dự án, thương hiệu) → `PRONOUNCE` trong `scripts/vieneu-voice.py` (cụm dài trước từ đơn).
  Đã có: Blanca City, Sun Group, Sun World, Beacon, Casa, studio…
- Render **bản xem trước không giọng** để kênh duyệt bố cục:
  `npx remotion render src/index.ts Bds-<pt> outputs/bds/<pt>-preview.mp4 --codec h264 --browser-executable=$BROWSER`
- **Gửi kênh: kịch bản + bảng phát âm mới + bản xem trước + danh sách ảnh nên gửi thêm.** Dừng chờ duyệt.

## Bước 6 · Giọng + canh thời gian
- `npm run voice:vieneu -- --episode <pt> --speed 1.1` → điền `voice: 'bds/<pt>/voice.wav'`, `voiceSec`.
- `title.sec` = mốc câu hook; mỗi segment = khoảng giữa 2 mốc (gộp câu < 2s); ghi dãy mốc vào comment trên `segments`.
- Chữ kinetic gõ ~1,7 ký tự/khung → segment < 3s mà chữ dài sẽ chưa gõ xong: rút chữ hoặc gộp đoạn.

## Bước 7 · Render + kiểm tra
```bash
BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome npm run render:bds -- <pt>
python3 scripts/bds-check.py <pt> --title-sec <title.sec>
```
Mở `<pt>-frames.png` + `<pt>-safezone.jpg`: không chữ trong vùng đỏ, chữ gõ xong trước khi cắt cảnh, sticker không che chữ, credit đọc được.

## Bước 8 · Bàn giao ⏸ ĐIỂM DỪNG 2
- Gửi: video + 2 ảnh kiểm tra + caption + hashtag (`#phantichnhao #batdongsan #vutrubds` + tên dự án/khu vực)
  + những gì kênh cần quyết (số liệu lệch, ảnh mềm, phát âm).
- Commit + push: dữ liệu tập, ảnh, voice.wav, CREDITS.md, PRONOUNCE; `git add -f outputs/bds/<pt>-frames.png outputs/bds/<pt>-safezone.jpg`. Không commit mp4.

## Checklist cuối
- [ ] Mọi số có nguồn; giá môi giới nói rõ "theo các sàn môi giới"; không chiết khấu / cam kết lợi nhuận
- [ ] Có câu "thông tin tham khảo, không phải lời khuyên đầu tư" (voice + màn chữ)
- [ ] Mọi ảnh có `credit`; ảnh minh hoạ ghi rõ
- [ ] `hookMap` (bản đồ vector → dự án → 3D), ghim đúng toạ độ dự án
- [ ] Phát âm đã duyệt; giọng `--speed 1.1`; `voiceSec` khớp file
- [ ] `bds-check.py` sạch: không chữ trong vùng đỏ
