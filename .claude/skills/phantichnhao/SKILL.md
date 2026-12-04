---
name: phantichnhao
description: Làm trọn 1 tập "Phân tích nhà ở" kênh Vũ Trụ BĐS (VINIVERS) theo đúng bộ edit đã chốt ở pt001 Blanca City — mở đầu zoom bản đồ vector Việt Nam (có Hoàng Sa, Trường Sa) → ghim dự án → ảnh toàn cảnh → căn nhà dựng 3D; kịch bản đặc điểm · tiện ích · môi trường sống · giá · điều cần xem kỹ, trung lập có nguồn; thân bài kinetic nền sáng; ảnh bìa 0,2s; giọng VieNeu; safe zone TikTok; render, kiểm tra, commit. Gọi bằng /phantichnhao <ptXXX> <dự án> [ghi chú / link / ảnh].
argument-hint: <ptXXX> <Tên dự án, khu vực> [link báo / ghi chú]
---

# /phantichnhao — 1 tập "Phân tích nhà ở" trọn bộ

Đầu vào: `$ARGUMENTS` (vd `pt002 Vinhomes Green Paradise Cần Giờ`, `pt003 Eco Retreat Long An`).
Thiếu mã → tập kế tiếp sau tập cuối trong `src/bds/episodes/s2-phan-tich.ts`.

**Mẫu chuẩn = pt001 (Blanca City Vũng Tàu, bản 3 — nhịp chậm, ít sound effect, có clip màu từ video ref)** trong `src/bds/episodes/s2-phan-tich.ts` + `public/bds/pt001/` (CREDITS.md = mẫu bảng kiểm chứng).
Đọc lướt: phần đầu `CLAUDE.md`, `src/bds/CHANNEL.md` (Kinetic · Zoom bản đồ · Safe zone), `src/bds/STYLE-DAN-CHUYEN.md`.
Rule "Xóm Làm Crypto" **không áp dụng**. Không dựng layout / component mới — chỉ thêm 1 object vào `s2-phan-tich.ts` và vào `SEASON_PT`.

Có **2 điểm dừng chờ kênh** (⏸). Ngoài đó tự làm hết, không hỏi lại.

---

## Bước 1 · Nghiên cứu + kiểm chứng (nguồn VN, rất nhiều tin quảng cáo)
- Ưu tiên: VnExpress, Tuổi Trẻ, Thanh Niên, SGGP, Tiền Phong, VOV, CafeF, VnEconomy, The Investor, VIR, Dân Trí;
  báo cáo CBRE / Savills / One Housing; văn bản nhà nước (quyết định chủ trương, giấy phép, quy hoạch).
- Cloud: WebFetch báo VN hay bị chặn → WebSearch đọc trích đoạn, ghi URL gốc.
- Cần đủ 6 nhóm thông tin: **quy mô – vốn – vị trí** · **đặc điểm** (phong cách kiến trúc, kiểu nhà, số tháp/tầng/mẫu) ·
  **tiện ích ĐÃ VẬN HÀNH** (tên, mốc mở cửa, số đo) · **tiện ích THEO QUY HOẠCH** · **môi trường sống** (biển/sông/cây xanh, mật độ cư dân, hạ tầng giao thông) · **giá**.
- Bài PR doanh nghiệp, trang môi giới, "website chính thức" = quảng cáo:
  - mô tả kiến trúc / tiện ích của chủ đầu tư → nói **"theo chủ đầu tư"**;
  - giá chào bán → nói **"theo các sàn môi giới"**;
  - không nêu chiết khấu, "sổ hồng ngay", "lợi nhuận cam kết", "bãi biển riêng"… nếu chỉ môi giới nói → **bỏ**.
- Số lệch nhau → "khoảng" + nguồn, hoặc biến chỗ lệch thành lời khuyên kiểm tra ("mỗi trang báo một mốc bàn giao — hỏi mốc ghi trong hợp đồng").
- Sáp nhập 07/2025 → gọi địa danh theo tên mới, nhắc tên cũ nếu cần (vd "Vũng Tàu nay thuộc TP.HCM").
- Ghi `refs` (link + 1 dòng ghi chú) và bảng **"chi tiết nháp → đúng/sai → đã sửa"** trong `public/bds/<pt>/CREDITS.md`.

## Bước 2 · Kịch bản (~300–320 từ ≈ 70–76s giọng · ngắn hơn thì bỏ bớt đoạn 4 hoặc 6)
Công thức đã chốt (pt001 bản 2):
1. `[chậm]` **Hook** hành trình + con số ("Một bãi đất trống sát biển… chưa đầy hai năm sau, nó thành… ba mươi bảy nghìn tỷ đồng.")
2. `[thường]` **Dự án là gì:** tên, chủ đầu tư, quy mô, vị trí 2 mặt (phố – biển / sông – công viên).
3. `[thường]` **Đặc điểm dễ nhận ra nhất** + kiến trúc ("theo chủ đầu tư…").
4. `[nhanh]` **Các kiểu nhà:** tháp căn hộ (số tháp, số tầng) · phân khu khác · thấp tầng (số mẫu).
5. `[thường]` **Tiện ích lớn nhất ĐÃ mở** + 2–3 số đo.
6. `[nhanh]` **"Theo quy hoạch, còn có…"** — liệt kê nhanh tiện ích chưa xây.
7. `[thường]` **"Còn môi trường sống?"** — thiên nhiên trước nhà, số cư dân dự kiến; rồi hạ tầng giao thông vừa đổi.
8. `[thường]` **Giá thì sao?** — "theo các sàn môi giới…".
9. `[chậm]` **Cú lật:** "Nhưng… nhiều tiện ích vẫn còn trên bản vẽ."
10. `[thường]` **Điều cần xem kỹ** gói 1 câu: thời hạn sở hữu từng loại căn · mốc bàn giao trong hợp đồng · nguồn cung cho thuê.
11. `[chậm]` **Câu chốt 2 vế** ("Biển thì đẹp quanh năm. // Còn hợp đồng… thì phải đọc thật kỹ.")
12. `[thường]` **"Thông tin chỉ để tham khảo, không phải lời khuyên đầu tư."** // câu hỏi kéo bình luận về tiện ích / lựa chọn ở hay cho thuê.
- Trung lập: không "nên mua", không "chắc chắn tăng giá", không chê chủ đầu tư.
- Số viết bằng chữ; viết tắt đọc dài ("Thành phố Hồ Chí Minh", "Ba Tháng Hai", "mét vuông", "héc ta").
- Đếm từ trước khi tạo giọng (giọng 1.1× ≈ 4,3 từ/giây).

## Bước 3 · Dữ liệu tập
### Ảnh bìa 0,2s + tiêu đề + nguồn
- `cover`: `big` = con số đinh (vốn, giá/m²), `over` 2 chữ nhỏ ('TỶ','ĐỒNG'), `kicker` ≤ 36 ký tự, `name` = tên dự án, `place` = địa điểm mới. Không cần `cutout`.
- `title.headline` 3 dòng ≤ 22 ký tự: tên dự án · con số + nơi chốn · câu hỏi (tô vàng), vd `['Blanca City', '37.000 tỷ bên biển:', 'bên trong có gì?']`.
- `title.media` = ảnh căn nhà đẹp nhất (cùng ảnh dựng 3D). `source` 2 dòng ≤ 28 ký tự, có "sàn môi giới" nếu dùng giá môi giới.

### Mở đầu zoom bản đồ (`hookMap`)
Bản đồ VECTOR Việt Nam (luôn có QĐ. Hoàng Sa, QĐ. Trường Sa; vùng TP.HCM mới tô vàng) → ghim thành phố → ảnh toàn cảnh dự án nở ra từ ghim → căn nhà dựng 3D → tiêu đề.
```ts
hookMap: {
  map: {vector: true, startAt: [108.6, 15.6], at: [<kinh độ>, <vĩ độ>], spanKm: [1700, 6], label: 'VŨNG TÀU', sub: 'NAY THUỘC TP.HCM'},
  site: {media: {kind: 'image', src: 'bds/<pt>/<anh-toan-canh>.jpg'}, size: [w, h], at: [69, 36], zoom: [0.3, 5], label: 'TÊN DỰ ÁN', sub: 'KHOẢNG 96 HA'},
  build: {media: {kind: 'image', src: 'bds/<pt>/<anh-can-nha>.jpg', credit: '…', focus: '33% 50%'},
          lines: 'bds/<pt>/<anh-can-nha>-lines.png', outline: [[x,y],[x,y],[x,y],[x,y]], labels: [{text: 'PHÂN KHU …', at: [50, 18]}]},
},
```
- `map.at` = toạ độ dự án (Google Maps). `startAt` [108.6, 15.6] + `spanKm` 1700 = cả nước kèm 2 quần đảo. `spanKm` cuối ≈ 6.
- Dự án ngoài vùng chi tiết sẵn có (TP.HCM mới, Đồng Nai, Long An, Tiền Giang, Bến Tre) → dựng lại để zoom sâu vẫn nét bờ:
  `python3 scripts/bds-vnmap.py --detail "Đà Nẵng,Quảng Nam"` (tên tỉnh CŨ như geoBoundaries ADM1; sai tên → script in danh sách).
- `site.size` = kích thước thật ảnh; `site.at` = % ảnh nơi có căn nhà. Ảnh toàn cảnh nên ngang, ≥ 1600px.
- Nét vàng: `python3 scripts/bds-lineart.py public/bds/<pt>/<anh>.jpg public/bds/<pt>/<anh>-lines.png --glow 5`.
- `title.sec` ≥ 7,6s (zoom bản đồ chậm, bản 3) = hết câu hook + ~0,65–0,85s để đọc tiêu đề; đoạn 1 rút đi phần chênh.
- Soát khung: `npx remotion still src/index.ts Bds-<pt> o.jpg --frame=<7|30|44|56|78|120> --scale=0.5 --browser-executable=$BROWSER`
  (chạy lần lượt, không chạy 8 cái song song — dễ treo).

### Nhịp + âm thanh (bản 3, kênh duyệt 12/2026)
- Tập Phân tích đặt `sfx: 'light'` → chỉ còn 4 tiếng: bay vào bản đồ · nhà dựng xong · logo màn kết · chuông chốt (không whoosh mỗi đoạn, không pop thẻ số).
- Nhịp thong thả: giọng `--speed 1.0` (KHÔNG 1.1 như Nhà của sao), chữ gõ 1,2 ký tự/khung, sticker bay vào êm, zoom bản đồ ~3,9s. Đã nằm sẵn trong template — không chỉnh thêm.

### Thân bài kinetic (12 đoạn ≈ 12 ý của kịch bản)
- Mỗi segment 1 ý, `kinetic` 2–3 dòng: `\n` xuống dòng · `# ` dòng TO (≤ 20 ký tự) · `==chữ==` highlight vàng. Dòng nhỏ ≤ 28 ký tự.
- Ảnh → sticker đen trắng halftone tự động. **Clip (`kind: 'video'`) giữ MÀU** trong khung sticker — dùng cho cảnh quay / phim phối cảnh từ video ref (xem Bước 4). `doodle`: `arrow` / `circle` / `underline` (xoay vòng, đừng lặp 2 đoạn liền).
- Đoạn "Nhưng…" và đoạn "tham khảo" để `media: {kind: 'image', src: '', hint: ''}` → chữ đứng giữa màn.
- `facts` tối đa 1 thẻ/đoạn, nhãn ≤ 12 ký tự, giá trị ≤ 26 ký tự, viết "KHOẢNG", không `~`.
- Gợi ý ảnh theo đoạn: toàn cảnh (dự án) · nhà mẫu (đặc điểm) · tháp (kiểu nhà) · ảnh tiện ích thật · phối cảnh (quy hoạch)
  · biển/sông khu vực (môi trường) · đồ hoạ hướng tuyến (hạ tầng) · phối cảnh căn (giá) · ảnh khu vực (cần xem kỹ, câu chốt).

## Bước 4 · Ảnh
- Ảnh kênh gửi → `public/bds/<pt>/` tên mô tả (.webp → .jpg bằng PIL). Ảnh dán thẳng vào chat thường không có file → nhờ gửi **dạng file đính kèm**.
- Thiếu → Wikimedia Commons: `python3 scripts/fetch-commons.py search "<từ khoá>"` rồi `get <pt> "<file>.jpg=<Tên file Commons>"`
  (429 thì chậm lại, KHÔNG giả User-Agent) → credit "<mô tả> · <tác giả>, <giấy phép> · Ảnh minh hoạ".
- Phối cảnh / ảnh kênh gửi không rõ gốc → "Ảnh: tổng hợp"; phối cảnh ghi thêm "(không phải ảnh thật)" ở 1 đoạn.
- Đồ hoạ báo (bản đồ tuyến…) → credit "Đồ hoạ: <tên báo>". Ảnh có watermark sàn môi giới → không dùng.

### Clip từ video ref (kênh gửi video giới thiệu / flycam)
- Tìm điểm cắt cảnh: `ffmpeg -i ref.mp4 -vf "select='gt(scene,0.25)',showinfo" -f null - 2>&1 | grep -oE 'pts_time:[0-9.]+'`; xem nhanh bằng ảnh ghép `fps=2,scale=480:-1,tile=4x3`.
- Chọn cảnh khớp ý từng đoạn (mẫu pt001: tháp nhìn từ biển → đoạn dự án · quảng trường trắng → "thành phố trắng" · hồ tạo sóng → công viên nước · TTTM → "theo quy hoạch" · flycam thành phố → môi trường sống). Cảnh không có trong kịch bản (vd cảng) → bỏ.
- **Kiểm tra khung lặp trước** (phim phối cảnh hay là 24fps đóng vào file 30fps → cứ 5 khung có 1 khung lặp → làm chậm sẽ KHỰNG):
  `ffmpeg -ss 5 -t 1 -i ref.mp4 -vf "tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - | grep -o 'YAVG=[0-9.]*'`
  → cứ cách 4 số lại có số ≈ 0 = 24fps đóng 30fps → thêm `decimate=cycle=5,setpts=N/(24*TB)` để lấy lại đúng 24 khung thật.
- Cắt lùi vào trong 2 khung so với điểm cắt; bỏ tiếng; 1280×720. **Sau khi có giọng + `sec`**, làm chậm từ khung thật, nội suy ra 30fps (khớp video, không lặp khung):
  `ffmpeg -ss <đầu> -to <cuối> -i ref.mp4 -an -vf "decimate=cycle=5,setpts=N/(24*TB),scale=1280:720" -r 24 cut24.mp4`
  `ffmpeg -i cut24.mp4 -an -vf "setpts=<(sec_đoạn+0,5)/độ_dài_cut24>*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none" -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p public/bds/<pt>/ref-<tên>.mp4`
  Soát lại bằng lệnh tblend ở trên: không còn số ≈ 0 (pt001: trước 22–47 khung đứng/clip → sau 0).
  (cảnh ngắn hơn ~1/3 đoạn thì chậm quá → dùng cho đoạn ngắn hoặc bỏ).
- `media: {kind: 'video', src: 'bds/<pt>/ref-<tên>.mp4', credit: 'Phim phối cảnh … (không phải ảnh thật) · Video: tổng hợp'}`; ghi bảng clip vào CREDITS.md.
- Công trình ĐÃ vận hành mà chỉ có phim phối cảnh → vẫn ghi "phối cảnh" trong credit.

## Bước 5 · Phát âm ⏸ ĐIỂM DỪNG 1
- Tên nước ngoài → `PRONOUNCE` trong `scripts/vieneu-voice.py` (cụm dài đặt trước từ đơn).
  Đã có: Blanca City, Sun Group, Sun World, Beacon, Casa, studio…
- Render **đoạn mở đầu** để kênh duyệt hook: `npx remotion render src/index.ts Bds-<pt> outputs/bds/<pt>-hook.mp4 --frames=0-210 --codec h264 --browser-executable=$BROWSER`
- **Gửi kênh: kịch bản + bảng phát âm mới + video mở đầu + danh sách ảnh nên gửi thêm** (ảnh tiện ích thật, đồ hoạ hạ tầng, phối cảnh). Dừng chờ duyệt.

## Bước 6 · Giọng + canh thời gian
- `npm run voice:vieneu -- --episode <pt> --speed 1.0` (Phân tích đọc tốc độ gốc — nhịp chậm, bản 3) → điền `voice: 'bds/<pt>/voice.wav'`, `voiceSec`.
- Script in "Mốc kết thúc câu (giây)" — 1 mốc mỗi câu (. ? !). Mỗi segment = khoảng giữa 2 mốc của nhóm câu thuộc ý đó;
  ghi dãy mốc (chia nhóm bằng `|`) vào comment trên `segments`. Tổng `title.sec` + các `sec` ≈ `voiceSec`.
- Chữ gõ ~1,7 ký tự/khung → đoạn < 3s phải ngắn chữ.

## Bước 7 · Render + kiểm tra
```bash
BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome npm run render:bds -- <pt>
python3 scripts/bds-check.py <pt> --title-sec <title.sec>
```
- Xem `<pt>-safezone.jpg` (không chữ trong vùng đỏ) + trích **khung cuối mỗi đoạn** bằng ffmpeg (`-ss <mốc − 0,15s>`) để chắc chữ gõ xong trước khi cắt cảnh.
  Mốc video = mốc giọng + 0,2s (ảnh bìa).
- Lỗi → sửa dữ liệu (không sửa template), render lại.

## Bước 8 · Bàn giao ⏸ ĐIỂM DỪNG 2
- Gửi: `outputs/bds/<pt>.mp4` + `<pt>-safezone.jpg` + caption + hashtag (`#phantichnhao #batdongsan #vutrubds` + tên dự án, khu vực, chủ đầu tư)
  + những gì kênh cần quyết (độ dài, số liệu lệch, nguồn ảnh, phát âm).
- Commit + push nhánh đang làm: dữ liệu tập, ảnh, voice.wav, CREDITS.md, PRONOUNCE;
  `git add -f outputs/bds/<pt>-frames.png outputs/bds/<pt>-safezone.jpg`. **Không commit mp4.**

## Checklist cuối
- [ ] Đủ 3 phần **đặc điểm · tiện ích (đã mở / theo quy hoạch) · môi trường sống**, mỗi số có nguồn trong `refs` + CREDITS.md
- [ ] Mô tả của chủ đầu tư nói "theo chủ đầu tư"; giá nói "theo các sàn môi giới"; không chiết khấu / cam kết lợi nhuận
- [ ] Có cú lật "nhiều tiện ích còn trên bản vẽ" + câu "thông tin tham khảo, không phải lời khuyên đầu tư" (voice + màn chữ)
- [ ] `hookMap` ghim đúng toạ độ dự án; bản đồ có Hoàng Sa, Trường Sa
- [ ] Mọi ảnh có `credit`; ảnh minh hoạ / phối cảnh ghi rõ; nguồn dữ liệu bản đồ có trong CREDITS
- [ ] Phát âm đã duyệt; giọng `--speed 1.0`; `voiceSec` khớp file; `sfx: 'light'`
- [ ] Clip ref đủ dài cho đoạn (không đứng hình cuối đoạn), credit "phối cảnh" đúng
- [ ] Safe zone sạch; chữ gõ xong ở mọi đoạn
