---
name: nhacuasao
description: Làm trọn 1 tập "Nhà của sao" kênh Vũ Trụ BĐS (VINIVERS) theo đúng bộ edit đã chốt ở ep003 — kịch bản kể chuyện, kiểm chứng số liệu, ảnh, ảnh bìa có ngôi sao xoá nền, mở đầu mô hình 3D, giọng VieNeu, canh safe zone TikTok, render, kiểm tra khung, commit. Gọi bằng /nhacuasao <epXXX> <tên sao> [dàn ý].
argument-hint: <epXXX> <Tên ngôi sao> [dàn ý nháp / link báo / ghi chú]
---

# /nhacuasao — 1 tập "Nhà của sao" trọn bộ

Đầu vào: `$ARGUMENTS` (vd `ep004 Taylor Swift — biệt thự Rhode Island, trả tiền mặt…`).
Thiếu số tập → lấy tập kế tiếp trong `src/bds/series/s1-nha-cua-sao.md`. Thiếu dàn ý → dùng góc + hook của tập đó trong file mùa.

**Mẫu chuẩn = ep003 (Beckham)** trong `src/bds/episodes/s1-nha-cua-sao.ts` + `public/bds/ep003/`.
Đọc lướt trước: phần đầu `CLAUDE.md`, `src/bds/CHANNEL.md`, `src/bds/STYLE-DAN-CHUYEN.md`, `.claude/skills/bds-tap-moi/SKILL.md`.
Rule "Xóm Làm Crypto" trong CLAUDE.md **không áp dụng**. Không dựng layout/component mới — chỉ thêm 1 object dữ liệu.

Có **2 điểm dừng chờ kênh** (⏸). Ngoài 2 điểm đó: tự làm hết, không hỏi lại.

---

## Bước 1 · Kịch bản + kiểm chứng
- Công thức: hook (nghịch lý / hành trình + con số) → bối cảnh (mua khi nào, bao nhiêu) → chi tiết dồn nhanh `[nhanh]`
  → nối tập trước → **cú lật "Nhưng"** ở ~45–60% `[chậm]` → các căn khác → chuyện bên lề có nguồn → câu chốt 2 vế
  → câu hỏi kéo bình luận + "tập sau: <sao tập kế>".
- **~300 từ ≈ 70s** (giọng 1.1× ≈ 5,2 âm tiết/giây). Đếm từ trước khi tạo giọng. Số viết bằng chữ.
- Mọi con số → `refs` (link + 1 dòng ghi chú) và bảng **"chi tiết nháp → đúng/sai → đã sửa"** trong `public/bds/<ep>/CREDITS.md`.
  Báo lệch → "khoảng / theo báo…" hoặc bỏ. Mua–bán ghi "chênh … chưa trừ chi phí", không gọi "lãi". Không bịa lời thoại người thật.
- Cloud: WebFetch báo thường bị chặn → WebSearch đọc trích đoạn, ghi URL gốc.
- Tỷ giá tham khảo ~26.000 VND/USD, ~30.000 VND/EUR, ~34.000 VND/GBP, làm tròn xuống ("hơn").

## Bước 2 · Ảnh
- Ảnh kênh gửi → `public/bds/<ep>/` tên mô tả, .webp → .jpg. < ~1000px: phóng Lanczos + unsharp nhẹ và **báo kênh là ảnh mềm**.
- Thiếu → `python3 scripts/fetch-commons.py search "<từ khoá>"` rồi `get <ep> "<file>.jpg=<Tên file Commons>"` (bản 1280px, 429 thì chậm lại, KHÔNG giả User-Agent).
- Cần ít nhất: **1 ảnh dọc rõ nét kiến trúc** (ảnh đêm rất đẹp) cho 3D + ảnh bìa · **1 ảnh chân dung ngôi sao nền đơn giản** để xoá nền · 6–10 ảnh thân bài.
- `credit` mỗi ảnh: mô tả · tác giả / giấy phép. Không phải chính căn nhà → **"Ảnh minh hoạ"**. Watermark báo → không dùng.
- Ảnh kênh dán thẳng vào chat KHÔNG có file trên máy → nhờ kênh gửi lại **dạng file đính kèm**.

## Bước 3 · Ảnh bìa 0,2s + mở đầu 3D (bộ edit ep003)
```ts
cover: {
  media: {kind: 'image', src: 'bds/<ep>/<anh-nha>.jpg', focus: '50% 50%'},
  big: '24,6', over: ['TRIỆU', 'USD'],          // con số "đinh" nhất của tập
  kicker: 'Penthouse Zaha Hadid · tầng 59',      // ≤ 32 ký tự
  name: 'David Beckham', place: 'Miami, Mỹ',
  cutout: 'bds/<ep>/<sao>-cutout.png',           // ngôi sao xoá nền đứng giữa
},
hook3d: {
  media: {kind: 'image', src: 'bds/<ep>/<anh-nha>.jpg', credit: '…', focus: '45% 50%'},
  lines: 'bds/<ep>/<anh-nha>-lines.png',
  outline: [[x,y],[x,y],[x,y],[x,y]],            // % màn hình, bao quanh căn/tầng của sao
  labels: [{text: 'TẦNG 59', at: [46, 15.5]}, {text: 'KHOẢNG 855 M²', at: [66, 28]}, {text: '62 TẦNG', at: [22, 46]}],
},
```
- Xoá nền: `python3 scripts/bds-cutout.py <ảnh-sao> public/bds/<ep>/<sao>-cutout.png --bottom 0.6`
  (lần đầu `pip install rembg`, tải model ~970 MB). Mở `-check.jpg` xem mép tóc/áo → xoá file `-check.jpg`, không commit.
- Chỉ có ảnh NGANG (phối cảnh, flycam) → dựng ảnh dọc trước: `python3 scripts/bds-vertical.py <ảnh> public/bds/<ep>/<ten>-vertical.jpg --crop 0.06,0.8 --y 0.42`
  (căn nhà nét ở giữa, trên/dưới mờ tối; mẫu ep001, ep002), rồi tạo nét vàng từ ảnh dọc đó với `--keep 0.08`.
- Nét vàng 3D: `python3 scripts/bds-lineart.py public/bds/<ep>/<anh-nha>.jpg public/bds/<ep>/<anh-nha>-lines.png`
  (nhiễu → `--keep 0.08`; thiếu nét → `--keep 0.18`).
- Canh `outline`: `npx remotion still src/index.ts Bds-<ep> o.jpg --frame=90 --scale=0.5 --browser-executable=$BROWSER` → đường bao nằm đúng chỗ.
- Nhãn 3D: 2–3 nhãn, nội dung là số đã kiểm chứng (tầng, diện tích, số tầng / phòng ngủ), viết "KHOẢNG".
- Ảnh bìa / nhãn / outline thêm vào CREDITS (file `-lines.png`, `-cutout.png` là tác phẩm phái sinh, cùng giấy phép ảnh gốc).

## Bước 4 · Phát âm ⏸ ĐIỂM DỪNG 1
- Thêm từ nước ngoài vào `PRONOUNCE` (`scripts/vieneu-voice.py`), cụm dài đặt TRƯỚC từ đơn; tránh cách đọc thành từ tục.
  Đã có: Beckham, Messi, Miami, Florida, Inter, MLS, Cup, London, penthouse, Zaha Hadid, Holland Park, Cotswolds, Dubai, Taylor Swift…
- **Gửi kênh: kịch bản (lời voice) + bảng phát âm mới + danh sách ảnh còn thiếu.** Dừng chờ duyệt
  (hoặc kênh chọn "tạo giọng thử, gửi nghe trước" → tạo giọng, gửi video nháp, sửa theo góp ý).

## Bước 5 · Giọng + canh thời gian
- `npm run voice:vieneu -- --episode <ep> --speed 1.1` (nhạc nền mặc định `soft-bed.mp3`).
- Script in **"Mốc kết thúc câu (giây)"** + `voiceSec` → điền `voice: 'bds/<ep>/voice.wav'`, `voiceSec`.
- `title.sec` = mốc câu 1 (≥ 3,2s cho 3D). Mỗi segment = khoảng giữa 2 mốc (gộp câu < 2s); ghi dãy mốc vào comment trên `segments`.
- Thêm tập vào `EPISODES` (`src/bds/episodes/index.ts`) nếu chưa có.

## Bước 6 · Dữ liệu phải vừa safe zone TikTok
Chữ chỉ trong x 60–940, y 250–1470 (template tự canh; dữ liệu phải ngắn để vừa):
- `title.headline` 3 dòng, **≤ 22 ký tự/dòng**, dòng cuối là cú hích (tô vàng).
- `facts` ≤ 2 thẻ/segment, nhãn ≤ 12 ký tự, giá trị **≤ 26 ký tự**, viết "KHOẢNG", **không dùng `~`**.
- `source` ≤ 2 dòng ngắn (`['Nguồn: NY Post, báo Anh', 'Hình ảnh tổng hợp']`). `credit` ≤ 70 ký tự.
- `npx tsc --noEmit -p .` phải sạch.

## Bước 7 · Render + kiểm tra
```bash
BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome npm run render:bds -- <ep>
python3 scripts/bds-check.py <ep> --title-sec <title.sec>
```
- Mở **cả 2 ảnh** `outputs/bds/<ep>-frames.png` và `<ep>-safezone.jpg` ra xem:
  không chữ trong vùng đỏ · khung 3D không bị lặp ô · số bìa đọc rõ · không cắt mặt · credit đọc được.
  Lỗi → sửa dữ liệu (không sửa template), render lại.
- Render hỏng ở đoạn 3D (khung lặp thành nhiều ô) = có CSS `drop-shadow`/`mask-image`/`preserve-3d` phủ màn trong lớp 3D → không thêm các thứ đó.

## Bước 8 · Bàn giao ⏸ ĐIỂM DỪNG 2
- Gửi kênh: video `outputs/bds/<ep>.mp4` + `<ep>-frames.png` + `<ep>-safezone.jpg`
  + caption đăng bài + hashtag (`#nhacuasao #batdongsan #vutrubds` + tên sao) + những gì cần kênh quyết (ảnh mềm, phát âm, số liệu lệch).
- Commit + push lên nhánh đang làm: dữ liệu tập, ảnh, voice.wav, CREDITS.md, PRONOUNCE;
  `git add -f outputs/bds/<ep>-frames.png outputs/bds/<ep>-safezone.jpg`. **Không commit mp4.**
- Cập nhật dòng tập đó trong `src/bds/series/s1-nha-cua-sao.md` nếu hook / góc khai thác đổi.

## Checklist cuối
- [ ] Mọi số có nguồn trong `refs` + bảng kiểm chứng CREDITS.md
- [ ] Mọi ảnh có `credit`; không phải căn nhà → "Ảnh minh hoạ"; ảnh phái sinh (cutout, lines) đã ghi
- [ ] `cover` (có `cutout`) + `hook3d` (có `lines`, `outline`, 2–3 `labels`)
- [ ] Phát âm đã duyệt; giọng `--speed 1.1`; `voiceSec` khớp file
- [ ] Không còn `~`, `[ngoặc vuông]`, placeholder
- [ ] `bds-check.py` đã chạy, không chữ nào trong vùng đỏ
- [ ] Kết tập có câu hỏi + "tập sau: …"
