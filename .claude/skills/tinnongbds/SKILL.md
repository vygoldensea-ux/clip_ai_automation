---
name: tinnongbds
description: Làm trọn 1 tập "Tin nóng BĐS" kênh Vũ Trụ BĐS (VINIVERS) theo đúng bộ edit đã chốt ở tn001 (giá chung cư cũ Hà Nội, TP.HCM) — tra tin BĐS mới nhất ở Việt Nam (báo cáo CBRE / Savills / VARS… qua báo chính thống), kịch bản hook con số → tin chính → vì sao → cú lật "Nhưng…" → câu chốt, trung lập có nguồn; mở đầu zoom bản đồ vector Việt Nam (có Hoàng Sa, Trường Sa) → ghim thành phố → toàn cảnh → toà nhà dựng 3D; thân bài kinetic nền sáng; B-roll flycam giữ màu; ảnh bìa 0,2s; giọng nam dẫn tin clone; safe zone TikTok; render, kiểm tra, commit. Gọi bằng /tinnongbds <tnXXX> [chủ đề / link báo / video B-roll].
argument-hint: <tnXXX> [chủ đề tin hoặc link báo] [video flycam đính kèm]
---

# /tinnongbds — 1 tập "Tin nóng BĐS" trọn bộ

Đầu vào: `$ARGUMENTS` (vd `tn002`, `tn002 lãi vay mua nhà tháng 12`, `tn003 <link báo>`).
Thiếu mã → tập kế tiếp sau tập cuối trong `src/bds/episodes/s3-tin-nong.ts`. Thiếu chủ đề → **tự tra tin mới nhất** (Bước 1).

**Mẫu chuẩn = tn001** trong `src/bds/episodes/s3-tin-nong.ts` + `public/bds/tn001/` (CREDITS.md = mẫu bảng ảnh, bảng B-roll, bảng kiểm chứng).
Bộ edit = **cùng bộ Phân tích nhà ở** (`series: 'news'` đi mạch kinetic — xem `KINETIC` trong `src/bds/BdsReel.tsx`); kỹ thuật bản đồ / 3D / clip chi tiết xem `.claude/skills/phantichnhao/SKILL.md`.
Đọc lướt: phần đầu `CLAUDE.md`, `src/bds/CHANNEL.md`, `src/bds/STYLE-DAN-CHUYEN.md`.
Rule "Xóm Làm Crypto" **không áp dụng**. Không dựng layout / component mới — chỉ thêm 1 object vào `s3-tin-nong.ts` và vào `SEASON_TN`.

Có **2 điểm dừng chờ kênh** (⏸). Ngoài đó tự làm hết, không hỏi lại.

---

## Bước 1 · Chọn tin + kiểm chứng
- Tin phải **mới** (báo đăng trong ~7 ngày trước ngày đăng dự kiến) và có **con số đinh** (giá/m², % tăng giảm, số căn giao dịch, lãi suất, nguồn cung…).
- Nguồn số liệu: báo cáo CBRE, Savills, Cushman & Wakefield, One Housing, DKRA, VARS IRE, Batdongsan.com.vn; Bộ Xây dựng, NHNN, Tổng cục Thống kê.
  Đọc qua báo chính thống: VnExpress, Dân Trí, Tuổi Trẻ, Thanh Niên, Tiền Phong, Báo Pháp luật, CafeF, VnEconomy, Doanh nghiệp & Tiếp thị, Người Quan Sát.
- Cloud: WebFetch báo VN hay bị chặn → WebSearch (chạy nhiều truy vấn cùng lượt) đọc trích đoạn, ghi URL gốc.
- **1 tin = 1 đơn vị số liệu.** Các đơn vị ra số khác nhau (tn001: CBRE 86 triệu, Cushman 108 triệu, VARS 79 triệu) → chỉ dùng 1 bộ, voice nói rõ "theo <đơn vị>", ghi các số khác vào CREDITS ("không dùng").
- Phân biệt **giá rao bán / giá giao dịch / sơ cấp / thứ cấp / thông thuỷ / chưa VAT** — nói đúng loại giá.
- Nguyên nhân mà báo không nêu số chắc chắn (vd lãi vay) → nói định tính, **không nêu số**.
- Tìm **cú lật** có nguồn: vì sao con số đinh không như người xem nghĩ (tn001: giá bình quân giảm do cơ cấu nguồn cung, không phải căn nào cũng rẻ đi).
- Ghi `refs` (link + 1 dòng ghi chú) và bảng **"chi tiết → kết quả → trong clip"** trong `public/bds/<tn>/CREDITS.md`, kèm ngày kiểm chứng + "nếu ra số quý mới trước ngày đăng → cập nhật".

## Bước 2 · Kịch bản (~200–230 từ ≈ 50–55s giọng clone 1.05)
Công thức đã chốt (tn001):
1. **Hook con số** + hướng đi ("Sáu mươi triệu… đó là giá rao bán bình quân… Và con số này đang đi xuống.")
2. `[thường]` **Tin chính** nơi 1: số + % theo quý / theo năm, "theo <đơn vị>".
3. `[nhanh]` **Tin chính** nơi 2 (nếu có).
4. `[thường]` **Số liên quan** (sơ cấp, nguồn cung…).
5. `[thường]` **Vì sao:** giao dịch / áp lực (định tính nếu không chắc số).
6. **Cú lật "Nhưng…"** ở ~55–65% clip.
7. `[thường]` **Giải thích cú lật** + 1 con số minh hoạ (tn001: nội đô Hà Nội khoảng 102 triệu/m²).
8. **Câu chốt 2 vế** ("Báo cáo thì ghi giảm. // Còn giá trên hợp đồng… vẫn phải tự mặc cả.")
9. `[thường]` **"Thông tin chỉ để tham khảo, không phải lời khuyên đầu tư."** // câu hỏi kéo bình luận.
- **Không dùng nhãn `[chậm]`** (kênh 07/12/2026: đọc đều tốc độ thường); `[nhanh]` / `[thường]`, `//`, `…` vẫn dùng được.
- Trung lập: không "nên mua / nên bán", không "đáy", không "chắc chắn tăng/giảm". Từ nhẹ: "đi xuống", "chững lại", không "sập", "bong bóng".
- Số viết bằng chữ; viết tắt đọc dài ("Thành phố Hồ Chí Minh", "mét vuông", "phần trăm"). Đếm từ trước khi tạo giọng.

## Bước 3 · Dữ liệu tập (`src/bds/episodes/s3-tin-nong.ts`)
```ts
export const tn00X: Episode = {
  id: 'tn00X', series: 'news', date: '<DD/MM/YYYY ngày đăng>',
  source: ['Nguồn: <đơn vị> <kỳ báo cáo>', 'qua <2 báo>'],   // mỗi dòng ≤ 28 ký tự
  voice: 'bds/tn00X/voice.wav', voiceSec: <s>,
  sfx: 'light',
  mediaSize: 'large',   // kênh 07/12/2026: ảnh thân bài phóng to (840×680, 580 khi có thẻ số)
  mediaColor: true,     // kênh 07/12/2026: ảnh giữ MÀU, bỏ hiệu ứng đen trắng halftone
  title: {headline: ['<chủ thể>', '<nơi chốn>', '<con số cú hích>'], sec: <≥ 7,6>, media: {…ảnh dọc dựng 3D…}},
  hookMap: {map: {vector: true, startAt: [108.6, 15.6], at: [<lon>, <lat>], spanKm: [1700, 45], label: 'HÀ NỘI', sub: 'VÀ TP.HCM'},
            site: {…toàn cảnh thành phố…, zoom: [0.3, 2.2]}, build: {…ảnh dọc + -lines.png + outline + 1 nhãn…}},
  cover: {media: {…}, big: '60', over: ['TRIỆU', '/ M²'], kicker: '<≤ 36 ký tự>', name: '<nơi chốn>', place: 'Việt Nam'},
  script: `…`, refs: […], segments: […],
};
```
- `title.headline` 3 dòng **≤ 22 ký tự**, dòng cuối = con số (tô vàng). `title.sec` = hết câu hook + ~0,65s, **≥ 7,6s** (zoom bản đồ).
- Tin cả nước / nhiều thành phố → ghim thành phố chính, `sub` ghi nơi còn lại; `spanKm` cuối ~45 (cấp thành phố, không cần zoom sâu như dự án).
- Ảnh dọc 3D: `python3 scripts/bds-vertical.py …` (tn001 `--crop 0.5,0.92 --y 0.45`), nét vàng `python3 scripts/bds-lineart.py … --glow 5 --keep 0.1`.
- Ảnh bìa: chữ nhỏ trên số dùng `'/ M²'` (không `'MỖI M²'` — dấu chạm dòng TRIỆU).
- Thân bài: mỗi segment 1 ý, `kinetic` 2–3 dòng (`\n` · `# ` dòng TO ≤ 20 ký tự · `==highlight==`), dòng nhỏ ≤ 28 ký tự.
  `doodle` xoay vòng `arrow` / `circle` / `underline`. Đoạn "Nhưng…" và đoạn "tham khảo" để `media: {kind: 'image', src: '', hint: ''}`.
- `facts` ≤ 1 thẻ/đoạn, nhãn ≤ 12 ký tự, giá trị ≤ 26 ký tự, "KHOẢNG", không `~`.
  **Đoạn có `facts` → `credit` ≤ ~40 ký tự** (dài hơn đè lên @handle).
- Ảnh dạng giấy tờ / chủ đề pháp lý (tn002): ảnh Commons tiếng Việt `"<từ khoá> filetype:bitmap"` cho kết quả tốt hơn tiếng Anh (tiếng Anh ra toàn PDF); bỏ ảnh sự kiện mở bán có logo doanh nghiệp.
- Thêm tập vào `SEASON_TN` (đã nằm trong `EPISODES`).

## Bước 4 · Ảnh + B-roll
- Ảnh: Wikimedia Commons `python3 scripts/fetch-commons.py search "<từ khoá>"` → `get <tn> "<file>.jpg=<Tên Commons>"` (429 thì chậm lại, KHÔNG giả User-Agent).
  Ảnh khu vực chung → credit "… · Ảnh minh hoạ · <tác giả> / <giấy phép>". Không dùng ảnh có watermark báo / sàn.
- **B-roll flycam (giữ MÀU)** cho các đoạn nói về 1 thành phố cụ thể — tn001 dùng 4 đoạn Hà Nội:
  - Nguồn 1: **video kênh gửi dạng file đính kèm** (tn001: flycam Hà Nội 22s) → credit "Flycam <nơi> · Video: kênh gửi"; CREDITS ghi "kênh tự đảm bảo quyền dùng".
  - Nguồn 2: Commons `filetype:video` (đã thấy: "Hà Nội và Tp. Hồ Chí Minh nhìn từ trên cao.webm" — 1.61 Media, CC BY 3.0; "Saigon traffic-oVbn3HeLDA0.webm" — CC BY-SA 4.0).
    Tải bản `transcoded/…/<file>.720p.vp9.webm`. Commons hay chặn máy chủ cloud (429 robot policy) → thử thưa (10 phút/lần), không dồn dập; vẫn chặn → nhờ kênh gửi video.
  - Tìm cảnh: `ffmpeg -i v.mp4 -vf "select='gt(scene,0.25)',showinfo" -an -f null - 2>&1 | grep -o 'pts_time:[0-9.]*'` + ảnh ghép `fps=1,scale=480:-1,tile=4x6` có in giờ.
    Cảnh dissolve không bị bắt → xem ảnh ghép 6 khung/giây quanh chỗ nghi.
  - Khớp cảnh với ý: chung cư / khu dân cư → giá thứ cấp · toà tháp mới → nhà mới mở bán · hồ trung tâm, phố cổ → nội đô · cầu, đường → giao dịch / hạ tầng.
  - Kiểm tra khung lặp 24→30fps (lệnh `tblend` trong skill phantichnhao); có → `decimate`.
  - **Sau khi có `sec`**: cắt lùi vào 2 khung mỗi đầu, ghép nhiều cảnh trong 1 đoạn được, làm chậm tới `sec + 0,5`:
    `ffmpeg -i v.mp4 -filter_complex "[0:v]trim=a:b,setpts=PTS-STARTPTS[p0];…[p0][p1]concat=n=N:v=1:a=0,scale=1280:720:flags=lanczos,setpts=<k>*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none,trim=duration=<sec+0,5>[v]" -map "[v]" -an -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -r 30 public/bds/<tn>/broll-<tên>.mp4`
    Làm chậm tối đa ~×1,8; cảnh quá ngắn → ghép thêm cảnh khác.
  - `media: {kind: 'video', src: 'bds/<tn>/broll-<tên>.mp4', credit: '…'}`; ghi bảng B-roll vào CREDITS.md (cảnh, giây gốc, đoạn dùng, hệ số chậm).

## Bước 5 · Phát âm ⏸ ĐIỂM DỪNG 1
- Tên nước ngoài / viết tắt → `PRONOUNCE` trong `scripts/vieneu-voice.py` (cụm dài trước từ đơn). Đã có: CBRE = "xi bi a i".
- **Gửi kênh: tin chọn (tiêu đề + nguồn + ngày báo), kịch bản, bảng phát âm mới, danh sách ảnh / video nên gửi thêm.** Dừng chờ duyệt.

## Bước 6 · Giọng + canh thời gian
- Giọng kênh chốt cho Tin nóng = **clone giọng nam dẫn tin** (video mẫu kênh gửi 07/12/2026):
  `npm run voice:vieneu -- --episode <tn> --ref voice-presets/bds-tin-nong-voice/segments/ref-10_76-17_42.wav --speed 1.05`
  Dự phòng: `--voice "Minh Triết" --speed 1.2`. Kênh đổi giọng → cập nhật dòng này + `CLAUDE.md` + `src/bds/CHANNEL.md`.
- Script in "Mốc kết thúc câu (giây)" → mỗi segment = khoảng giữa 2 mốc của nhóm câu thuộc ý đó; ghi dãy mốc (nhóm bằng `|`) vào comment trên `segments`.
  `title.sec` + tổng `sec` = `voiceSec` + 0,6.

## Bước 7 · Render + kiểm tra
```bash
BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome npm run render:bds -- <tn>
python3 scripts/bds-check.py <tn> --title-sec <title.sec>
```
- Xem `<tn>-safezone.jpg` (không chữ trong vùng đỏ) + trích khung giữa và **khung cuối mỗi đoạn có B-roll** (`-ss <mốc − 0,15s>`; mốc video = mốc giọng + 0,2s ảnh bìa):
  clip còn chạy, không đứng hình / đen, chữ gõ xong.
- Lỗi → sửa dữ liệu (không sửa template), render lại.

## Bước 8 · Bàn giao ⏸ ĐIỂM DỪNG 2
- Gửi: `outputs/bds/<tn>.mp4` + `<tn>-safezone.jpg` + caption + hashtag (`#tinnongbds #batdongsan #vutrubds` + nơi chốn, đơn vị báo cáo)
  + những gì kênh cần quyết (quyền dùng video kênh gửi, số liệu lệch giữa các đơn vị, ảnh / B-roll còn thiếu).
- Commit + push nhánh đang làm: dữ liệu tập, ảnh, `broll-*.mp4` (đã nén, ~2–3 MB/clip), voice.wav, CREDITS.md, PRONOUNCE;
  `git add -f outputs/bds/<tn>-frames.png outputs/bds/<tn>-safezone.jpg`. **Không commit `outputs/**/*.mp4`.**

## Checklist cuối
- [ ] Tin mới (≤ ~7 ngày), 1 đơn vị số liệu, voice nói "theo <đơn vị>"; mọi số có trong `refs` + bảng kiểm chứng CREDITS.md
- [ ] Đúng loại giá (rao bán / giao dịch, sơ cấp / thứ cấp); nguyên nhân không chắc số → không nêu số
- [ ] Có cú lật "Nhưng…" + câu chốt 2 vế + "thông tin tham khảo, không phải lời khuyên đầu tư" (voice + màn chữ)
- [ ] `hookMap` ghim đúng thành phố; bản đồ có Hoàng Sa, Trường Sa; `title.sec` ≥ 7,6
- [ ] Mọi ảnh / clip có `credit`; đoạn có `facts` credit ≤ ~40 ký tự; B-roll ghi vào CREDITS
- [ ] Giọng clone `--speed 1.05`; `voiceSec` khớp file; `sfx: 'light'`
- [ ] B-roll đủ dài cho đoạn (không đứng hình cuối đoạn)
- [ ] Safe zone sạch; chữ gõ xong ở mọi đoạn
