# Vũ Trụ Bất Động Sản — Quy tắc kênh & quy trình ra clip

> Template: `src/bds/BdsReel.tsx` · Dữ liệu mỗi tập: `src/bds/episodes/epXXX.ts`
> Rule của kênh crypto trong `CLAUDE.md` gốc KHÔNG áp dụng cho kênh này.
> Cách viết hook / dẫn chuyện / nhấn nhá giọng: **`src/bds/STYLE-DAN-CHUYEN.md`**.
> Quy trình đầy đủ cho Claude (skill): **`.claude/skills/bds-tap-moi/SKILL.md`** · Prompt mẫu cho Claude khác: **`src/bds/PROMPT-TAP-MOI.md`** · Tìm/tải ảnh Wikimedia: `scripts/fetch-commons.py`.

---

## 1. Format (phân tích từ 3 video mẫu)

| Phần | Thời lượng | Bố cục |
|---|---|---|
| **Title card** | 3–4s | Nửa trên: footage. Nửa dưới: panel navy + skyline, nhãn series (pill), `NGÀY ĐĂNG`, tiêu đề 2–3 dòng IN HOA |
| **Thân bài** | 25–55s | Chuỗi segment cắt thẳng (hard cut), không transition |
| ↳ `fit: 'band'` | | Footage ngang nằm giữa, nền blur từ chính footage — dùng cho tin tức, nhà sao |
| ↳ `fit: 'full'` | | Footage dọc tràn màn — dùng cho chuyên gia nói, phụ đề in hoa giữa màn, thẻ tên |
| **Outro** | 2–3s | Logo + CTA theo dõi + handle + 3 nhãn series |

Mọi segment luôn có: nguồn góc trên trái · logo góc trên phải · handle góc dưới phải · không viền ngoài (nền liền một màu, ảnh tràn sát mép).
Chế độ `band`: nền đen, ảnh cạnh thẳng kẻ vàng mảnh trên/dưới.

**Độ dài khuyến nghị:** tin nóng 35–50s · nhà của sao 45–60s · phân tích 45–90s.

> **Lệnh nhanh:** `/nhacuasao <epXXX> <tên sao>` làm trọn 1 tập Nhà của sao theo bộ edit ep003 (`.claude/skills/nhacuasao/SKILL.md`). `/phantichnhao <ptXXX> <dự án>` làm trọn 1 tập Phân tích nhà ở theo bộ edit pt001 (`.claude/skills/phantichnhao/SKILL.md`). `/tinnongbds <tnXXX> [chủ đề]` làm trọn 1 tập Tin nóng BĐS theo bộ edit tn001 (`.claude/skills/tinnongbds/SKILL.md`). Kiểm tra sau render: `python3 scripts/bds-check.py <ep> --title-sec <s>`.

### Safe zone TikTok (12/2026) — BẮT BUỘC

Khung 1080×1920: giao diện TikTok che **250px trên** (Following/For You), **450px dưới** (tên kênh, caption, nhạc, menu),
**140px bên phải từ y=370** (avatar, tim, bình luận, lưu, chia sẻ), chừa lề trái 60px.
→ Mọi chữ / số / logo / nhãn nằm trong **x 60–940, y 250–1470** (hằng `SAFE`, `SAFE_Y`, `SAFE_W` trong `brand.ts`; Reels/Shorts che ít hơn nên vừa luôn).
Ảnh nền được tràn ra vùng che, chữ thì không. Template đã canh sẵn: nguồn + logo ở y 250–380, dải ảnh 400–1220, phụ đề / thẻ số / thẻ tên 1244–1470,
tiêu đề mở đầu xếp từ y=1470 ngược lên, @handle nằm trong dải ảnh (góc phải dưới), nhãn 3D tự ép vào vùng an toàn.
Kiểm tra: `python3 scripts/bds-safezone.py khung1.png khung2.png -o outputs/bds/<ep>-safezone.jpg` (tô đỏ vùng bị che).

### Mở đầu & ảnh bìa (12/2026)

| Phần | Field | Cách làm |
|---|---|---|
| **Ảnh bìa 0,2s** (mọi mạch) | `cover` | Frame đầu = thumbnail: ảnh nhà tràn màn, **số to vàng** giữa màn (`big`, vd '24,6') + chữ trắng đè (`over`, vd ['TRIỆU','USD']), dưới cùng `kicker` + **TÊN TO** (`name`) + nhãn ghim địa điểm (`place`). Giọng đọc tự lùi 0,2s |
| **Mô hình 3D** (Nhà của sao) | `hook3d` | Thay title card, dài = `title.sec` (≥ 3,2s): ảnh tối + lưới → **đường bao vàng tự vẽ** (`outline`, % màn hình) + **nhãn số đo** (`labels`) → **bản vẽ nét vàng** (`lines`, tạo bằng `python3 scripts/bds-lineart.py <ảnh> <ảnh>-lines.png`) → ảnh thật hiện từ dưới lên, camera nghiêng 3D về thẳng → tiêu đề. Ảnh dọc, nét kiến trúc rõ (ảnh đêm rất đẹp). Canh `outline`: ghép lưới % lên ảnh đã cắt 1080×1920 theo `focus` |
| **Zoom bản đồ** (Phân tích dự án) | `hookMap` | Thay title card (≥ 7,6s): **bản đồ vector Việt Nam** (luôn có Hoàng Sa, Trường Sa; vùng TP.HCM mới tô vàng) bay vào toạ độ dự án + ghim/nhãn → ảnh toàn cảnh dự án nở ra từ ghim rồi phủ màn → căn nhà dựng 3D như `hook3d` → tiêu đề. Dữ liệu: `scripts/bds-vnmap.py` → `src/bds/maps/vn-map.ts` (zoom sâu tỉnh khác: `--detail "Tên tỉnh"`). Mẫu: pt001 |
| **Kinetic** (Phân tích) | `seg.kinetic`, `seg.doodle` | Nền sáng + lưới; chữ gõ từng ký tự. Cú pháp: mỗi dòng cách `\n`, `# ` = dòng TO, `==từ==` = highlight vàng. Ảnh minh hoạ thành sticker đen trắng halftone, nét vẽ tay vàng `arrow`/`circle`/`underline` (mặc định xoay vòng). Mẫu: composition `Bds-demo-analysis-kinetic` |

## 2. Ba mạch nội dung

| Series | Nhãn | Màu nhấn | Kiểu clip mẫu | Nguồn chất liệu |
|---|---|---|---|---|
| `news` | TIN NÓNG BĐS | vàng | Tin Nvidia (voice đọc tin + footage band) | Báo chính thống VN: VnExpress, CafeF, Tuổi Trẻ, Thanh Niên, Dân Trí… |
| `analysis` | PHÂN TÍCH NHÀ Ở | xanh | Clip chuyên gia (full màn + phụ đề) | Phỏng vấn chuyên gia, podcast, số liệu CBRE / Savills / Batdongsan.com.vn |
| `celeb` | NHÀ CỦA SAO | hồng | Tin + thẻ số liệu (giá, diện tích, kiến trúc sư) | Architectural Digest, Mansion Global, WSJ, Variety, Dirt.com… |

### Công thức tiêu đề (theo mẫu)
- **Con số + đối tượng + hệ quả:** "Giá chung cư Hà Nội tăng X% trong quý 4: người mua ở thực xoay xở ra sao?"
- **Đảo ngược / bất ngờ:** "Việc nhẹ lương cao…", "Mua nhà 200 triệu đô nhưng không ở…"
- **Câu hỏi đời thường:** "Lương 20 triệu có nên vay mua nhà?"

### Giọng điệu
- Như đang kể chuyện cho bạn nghe: dễ hiểu, không thuật ngữ nặng
- Trung lập, **không khuyên mua/bán cụ thể** — phân tích có câu *"Thông tin tham khảo, không phải lời khuyên đầu tư"* (đưa vào `title.note` hoặc lời voice)
- Số liệu luôn có nguồn + thời điểm

## 3. Quy trình 1 tập

1. **Chọn tin** → ghi link bài gốc, ngày đăng
2. **Viết kịch bản voice** (giọng đọc nhanh ~4,8 âm tiết/giây → ~150–180 âm tiết cho 40s) → chia thành từng segment, mỗi segment 4–7s
3. **Tải chất liệu** vào `public/bds/epXXX/` (clip-01.mp4, img-01.jpg…)
4. **Tạo voice bằng VieNeu-TTS** (clone giọng dẫn tin nữ từ video ref, chạy CPU trên cloud hoặc máy Mac):
   - Cài 1 lần: `pip install vieneu==3.8.6 onnxruntime==1.22.1` (giữ onnxruntime 1.22.1 — bản mới hơn lỗi đọc model từ cache)
   - Tạo voice cho cả tập: `npm run voice:vieneu -- --episode epXXX` → ghi `public/bds/epXXX/voice.wav` và in `voiceSec`
   - Muốn giọng có sẵn của VieNeu: thêm `--voice "Mai Anh"` (xem `--list-voices`); chỉnh tốc độ: `--speed 1.1`
   - **Tin nóng (12/2026):** clone giọng nam dẫn tin từ video mẫu kênh gửi 07/12: `npm run voice:vieneu -- --episode tnXXX --ref voice-presets/bds-tin-nong-voice/segments/ref-10_76-17_42.wav --speed 1.05` (thông số + so sánh: `voice-presets/bds-tin-nong-voice/bds_tin_nong_voice.json`). Dự phòng: giọng có sẵn **Minh Triết** (nam · miền Nam · tin tức) `--voice "Minh Triết" --speed 1.2`. Giọng nam miền Nam khác có sẵn: Thái Sơn (kể chuyện), Đức Trí (đọc truyện), Adam (tự nhiên) — xem `--list-voices`.
   - **Giọng kênh đã chốt (12/2026):** ref mặc định `bds-news-voice/segments/ref-5s-08_55-13_55.wav`, chạy `npm run voice:vieneu -- --episode epXXX --speed 1.1` (tăng tốc cả file 1,10×, giữ cao độ). Không nâng giọng, không làm mượt — kênh thích giọng gốc hơn. Tuỳ chọn thử: `--emo`, `--polish`, `--pitch N`, `--ref voice-presets/bds-28news-voice/...`
   - **Phát âm từ nước ngoài:** bảng `PRONOUNCE` trong `scripts/vieneu-voice.py` (script vẫn viết chữ gốc). Đã có: Florida → "phờ lo ri đa". Gặp từ đọc sai → thêm vào bảng rồi tạo lại giọng.
   - Canh lại `sec` từng đoạn theo chỗ ngắt câu: `ffmpeg -i voice.wav -af silencedetect=noise=-38dB:d=0.18 -f null -`
5. **Tạo file dữ liệu** `src/bds/episodes/epXXX.ts` (copy từ `demo.ts`) → thêm vào `EPISODES` trong `episodes/index.ts`
6. **Preview:** `npm run preview` → chọn composition `Bds-epXXX`
7. **Render:** `npm run render:bds -- epXXX` → `outputs/bds/epXXX.mp4`, đã chuẩn hoá âm lượng -14 LUFS (chuẩn TikTok/Reels)

### Ảnh & nguồn ảnh
- Mỗi media có thể thêm `credit` (dòng nhỏ trên ảnh) và `focus` (vùng lấy nét khi ảnh bị cắt, vd `'80% 35%'`).
- Ảnh Wikimedia Commons (CC BY / CC BY-SA) **bắt buộc** ghi tác giả + giấy phép trong `credit`.
- Ảnh chỉ minh hoạ khu vực (không phải chính căn nhà) → ghi rõ "Ảnh minh hoạ …" trong `credit`.
- Ảnh/clip lấy từ báo → `credit: 'Ảnh: <tên báo>'`.

### Âm thanh
- **Nhạc nền** mặc định `public/bds/music/soft-bed.mp3` (piano + pad êm, 117 BPM, Đô trưởng, không trống — học không khí video mẫu 28News nhưng sáng tác mới bằng code, kênh sở hữu 100%): 16% (~-15 dB) dưới giọng đọc (`BRAND.musicUnderVoice`) → 32% ở màn kết → tắt dần. Bản cũ có trống: `news-bed.mp3`. Tập đặt `music: ''` để tắt, hoặc trỏ file khác.
- **Hiệu ứng** `public/bds/sfx/`: bật nhẹ khi nhãn series / mỗi thẻ số liệu xuất hiện · mở đầu 3D: gió (vẽ nét) → bật (nhãn số đo) → gió + bùm (ảnh thật hiện) · màn kết: gió (logo) → bùm (logo đáp) → bật (CTA, handle, 3 nhãn) → chuông chốt.
- Tạo lại / chỉnh âm: `python3 scripts/gen-bds-audio.py`.

## 4. Checklist trước khi đăng

- [ ] Mọi con số đã đối chiếu với bài gốc (đúng đơn vị, đúng thời điểm)
- [ ] `source` ghi đúng tên báo / kênh
- [ ] `date` = ngày đăng clip
- [ ] Tiêu đề 2–4 dòng, mỗi dòng ≤ 22 ký tự
- [ ] Phụ đề ≤ 2 dòng / lần hiện
- [ ] Không còn `[ngoặc vuông]` hay placeholder "CHƯA CÓ"
- [ ] Footage của bên thứ ba: dùng đoạn ngắn, có bình luận/biên tập, ghi nguồn
- [ ] Ảnh CC có `credit` đủ tác giả + giấy phép; ảnh minh hoạ ghi rõ "minh hoạ"
- [ ] `voice` là giọng thật (không phải `voice-draft.wav`) và `voiceSec` đúng độ dài file

## 5. Nhận diện kênh

| Thứ | Giá trị |
|---|---|
| Logo (12/2026) | **VINIVERS** — ruy băng vàng hình chữ "V" + chữ "VINIVERS" kem vân cũ. Trong video dùng bản **nền trong suốt** `public/bds/brand/logo-vinivers.png` (`BRAND.logoImg`); ảnh gốc nền đỏ (avatar kênh): `logo.png` = `logo-vinivers-ref.jpg` |
| Avatar kênh (12/2026) | `public/bds/brand/avatar/` — **có chữ "VŨ TRỤ BẤT ĐỘNG SẢN" (đen · trắng · vàng, theo yêu cầu kênh):** **D** V vàng + "VŨ TRỤ" trắng / "BẤT ĐỘNG SẢN" vàng · **E** thêm vòng vàng, chữ trắng · **F** "VŨ TRỤ" vàng nhỏ trên, "BẤT ĐỘNG SẢN" trắng dưới — file `avatar-{D,E,F}-*-bds(-1024).png`, so sánh `preview-vu-tru-bds.jpg`. Bản đầu (không chữ tên kênh): 3 phương án theo tông đen · vàng: **A** đen + V vàng + VINIVERS · **B** chỉ chữ V + vòng vàng (rõ nhất ở cỡ nhỏ, nổi trên giao diện tối) · **C** nền vàng + V đen. Bản tải lên `*-1024.png`, bản gốc 2048px, so sánh `preview.jpg`. Avatar cũ nền đỏ: `logo.png` |
| Font | **Goldman** 400/700 (`public/bds/fonts/`) — font của wordmark, hỗ trợ đủ dấu tiếng Việt. Không thêm font khác |
| Màu (12/2026) | **Đen · trắng · vàng**: đen `#0A0A0A` · khối `#151515` · vàng `#F2C230` · vàng sáng (nét 3D) `#FFD866` · trắng · (Phân tích) nền sáng `#F1F1EF` + highlight `#FFE033` |
| Phong cách | **Cạnh thẳng, KHÔNG còn giấy xé** (12/2026). Nền liền, ảnh tràn sát mép, dải ảnh thân bài cao 1000px kẻ vàng mảnh. Mở đầu: ảnh tràn màn + tiêu đề trắng ở nửa dưới (dòng cuối vàng), nhãn series chữ nhật |
| Theme theo series | Tin nóng = **cùng bộ edit Phân tích** (12/2026: zoom bản đồ + kinetic nền sáng, nhãn trắng viền đen, dữ liệu `src/bds/episodes/s3-tin-nong.ts`, mẫu tn001) · Nhà của sao = nền đen + nhãn vàng + **mở đầu mô hình 3D** · Phân tích = **nền sáng + lưới, chữ đen kinetic, highlight vàng, ảnh sticker halftone + nét vẽ tay vàng** |

- Logo trong video là **ảnh PNG nền trong suốt** (tách nền đỏ từ logo gốc). Logo góc màn hình = `LogoBug` (rộng 150px), màn kết = `LogoLockup` (520px) trong `parts.tsx`. Trên nền sáng (Phân tích) dùng `LogoBug dark` = bản chữ VINIVERS đen `logo-vinivers-dark.png`, **không đặt ô nền**. Đổi logo: thay file và `BRAND.logoImg` / `BRAND.logoImgDark`.
- Tiêu đề: mỗi phần tử trong `headline` = đúng 1 dòng; template tự co chữ theo dòng dài nhất. Giữ mỗi dòng ≤ 22 ký tự để chữ to đẹp, tối đa 4 dòng.
- Đổi tên, handle, màu, nhãn series → chỉ sửa `src/bds/brand.ts`.
