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
Chế độ `band`: nền giấy theo theme (không dùng nền blur nữa).

**Độ dài khuyến nghị:** tin nóng 35–50s · nhà của sao 45–60s · phân tích 45–90s.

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
- **Hiệu ứng** `public/bds/sfx/`: xé giấy khi nhãn series xuất hiện · bật nhẹ mỗi thẻ số liệu · màn kết: gió (logo) → bùm (logo đáp) → bật (CTA, handle) → xé giấy (3 nhãn) → chuông chốt.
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
| Font | **Goldman** 400/700 (`public/bds/fonts/`) — font của wordmark, hỗ trợ đủ dấu tiếng Việt. Không thêm font khác |
| Màu | Đỏ `#A31215` · đỏ thẫm `#960C12` · kem `#F8F4EB` · vàng `#FDCD00` · viền chữ `#7A0A0E` |
| Phong cách | **Giấy xé bên trong, viền ngoài phẳng**: **không còn viền ngoài** — viền và nền là một, ảnh tràn sát mép (12/2026); dải ảnh thân bài cao 1000px, ảnh tiêu đề cao 1100px; giấy tiêu đề mép xé, khung ảnh mép xé trên/dưới, nhãn dán xé nghiêng — giữ nguyên |
| Theme theo series | Tin nóng = giấy kem + khung đỏ + nhãn đỏ · Phân tích = giấy vàng + khung đỏ + nhãn đỏ · Nhà của sao = giấy đỏ + khung kem + nhãn vàng |

- Logo trong video là **ảnh PNG nền trong suốt** (tách nền đỏ từ logo gốc). Logo góc màn hình = `LogoBug` (rộng 150px), màn kết = `LogoLockup` (520px) trong `parts.tsx`. Đổi logo: thay file và `BRAND.logoImg`.
- Tiêu đề: mỗi phần tử trong `headline` = đúng 1 dòng; template tự co chữ theo dòng dài nhất. Giữ mỗi dòng ≤ 22 ký tự để chữ to đẹp, tối đa 4 dòng.
- Đổi tên, handle, màu, nhãn series → chỉ sửa `src/bds/brand.ts`.
