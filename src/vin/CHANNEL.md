# Vũ Trụ Nhà Vin (VINIVERS) — quy tắc kênh & quy trình ra clip

> Template: `src/vin/VinReel.tsx` (composition `Vin-<id>`) · Dữ liệu mỗi tập: `src/vin/episodes/epXX-*.ts`
> Rule kênh crypto trong `CLAUDE.md` gốc KHÔNG áp dụng cho kênh này.

## 1. Format (học từ 2 video mẫu dạng "góp nhặt bài đăng", 63–68s)

| Phần | Nội dung |
|---|---|
| Nền | Lưới ô vuông **trôi liên tục**, trên đen → dưới đỏ phát sáng (bản gốc là đen → xanh) |
| Góc | Nhãn kênh có khung góc `⌜ Vũ Trụ Nhà Vin · @handle ⌟` trên trái · **logo VINIVERS tách nền góc trên phải** (cả hai ở mép trên vùng an toàn) |
| Thẻ CHỦ ĐỀ | Ghim phía trên suốt clip, giọng đọc ngay câu đầu |
| Thẻ trả lời | Thay lần lượt bên dưới, mỗi thẻ 5–8s, giọng đọc **nguyên văn** thẻ, có số `1/5` |
| Thẻ hỏi | "Còn … thì sao?" → kéo bình luận (giống câu kết của mẫu) |
| Outro | Logo bật giữa màn + nhãn CTA + handle (~3s) |

**Vùng an toàn (đăng TikTok là chính):** mọi chữ / thẻ / logo nằm trong khung x 100–900, y 250–1450 (`SAFE` trong `VinReel.tsx`):
trên 250px bị thanh trạng thái + tab che · dưới 470px là tên kênh + chú thích · phải 180px là cột nút tim/bình luận + phần bị cắt khi máy màn dài phóng kín · trái 100px bị cắt.
Thẻ tự thu nhỏ (1 tỉ lệ cho cả tập) để thẻ chủ đề + thẻ cao nhất vẫn lọt khung. Kiểm tra: `npx remotion still src/index.ts Vin-<id> out.png --frame=N --props='{"showSafe":true}'` → hiện khung nét đứt.

Mọi thẻ chữ / ảnh đều có **viền giấy xé** (kem + sợi giấy trắng); nhãn MẸO là nhãn dán xé nghiêng.
Từ khoá bọc `**…**` → tô vạch vàng, chữ đỏ.

**Giọng:** VieNeu clone giọng của clip mẫu — `voice-presets/vin-voice/ref-4s.wav` (cắt 3,9s từ mẫu 2, lọc bớt nhạc bằng ffmpeg; xem README cùng thư mục).
Đọc liền mạch, gần như không nghỉ, ~5,5 âm tiết/giây (đo từ mẫu) → mặc định `--speed 1.12`.

**Phát âm "Vin":** đọc **Vin** (thanh ngang), KHÔNG phải "vịn". Từ điển gốc của VieNeu ghi sai nên đã ghi đè trong `PHONEME_DICT` (`scripts/vieneu-voice.py`) — tự áp cho mọi tập. Từ nào khác bị đọc sai → thêm vào đó.

**Nhạc nền:** lót suốt clip như mẫu — `VIN.music` / `VIN.musicVolume` (0.18) trong `brand.ts`; màn kết tự to lên. Từng tập đổi bằng `music` / `musicVolume`, `music: ''` để tắt.

**Bản HÀI (từ tập 4, học clip mẫu meme-phản-ứng):** giữ nguyên khung, thêm vào thẻ:
- `react: {kind, text}` — sticker mặt cảm xúc tự vẽ (vàng viền đỏ) + nhãn chữ xé, bật lò xo đúng lúc giọng đọc dứt câu (đổi bằng `at` = giây từ đầu thẻ), rung màn nhẹ + hiệu ứng âm thanh. Thẻ có react tự giữ thêm 0,9s.
  Tiếng theo kiểu mặt (mặc định): khoc → `crying`, soc → `shocked`, cuoi/tim/tien → `cheering`, liec/nghi → `quack`, gat → `boing`; chọn tiếng hợp miếng hài bằng `react.sfx` (+ `volume`) như tập 4: `shocked` `quack` `run` `scream` `crying` `cheering` `boing` `aww` `violin`. File trong `public/vin/sfx/` (kênh cung cấp, đã cắt đoạn chính + chuẩn hoá -18 LUFS; thêm `confetti` `cricket` `reveal` dự phòng, `boing` `wahwah` tự tạo).
- **Sticker = ảnh meme** (kênh cung cấp): `react: {image: 'meme-xxx.jpg', text: '…'}` (file trong `public/vin/<id>/`) → khung giấy xé, đặt DƯỚI bình luận, tự phóng to lấp chỗ trống tới đáy vùng an toàn; mặc định kêu tiếng vịt (`quack`), đổi bằng `sfx` (vd bộ xương cầm súng → `boom`). Ảnh chủ đề cao quá (meme vuông) tự thu còn cao 340px để chừa chỗ.
- **Mỗi người bình luận 1 giọng** (học clip mẫu): `voice: '<giọng VieNeu>'` trên thẻ, đoán giới tính theo tên / ảnh đại diện / xưng hô (c = chị, a = anh…); không rõ thì chọn xen kẽ. Bài đăng, meme, bình luận của trang, câu hỏi = giọng kênh (nữ, clone). Giọng miền Nam hợp bối cảnh: nam `Adam` `Đức Trí` `Thái Sơn` `Quốc Tuấn` (Bắc) `Adam bựa` (Bắc) · nữ `Thùy Dung` `Mỹ Duyên` `Kim Thanh` `Thục Đoan`. Không dùng lại 1 giọng cho 2 người liền nhau. `Minh Triết` hay nuốt chữ → tránh. Kiểm tra bằng Whisper sau khi tạo.
- **Thẻ xuất hiện KHÔNG có tiếng** (bỏ tiếng xé giấy) — chỉ sticker và màn kết có hiệu ứng.
- Nhạc nền hài: `music: 'vin/music/comedy.mp3', musicVolume: 0.13` (nhạc này to hơn nhạc tin ~5 dB).
- Kiểu mặt: `cuoi` `khoc` `soc` `liec` `tim` `tien` `gat` `nghi`. Nhãn ngắn ≤ 12 ký tự, viết hoa: `TOANG!`, `LỌA THẶC!`, `CHUẨN!`.
- `keep: true` — thẻ trước ở lại, thẻ này xếp chồng bên dưới (bình luận nối nhau / đồng tình).
- Sắp thứ tự bình luận theo nhịp hài: hỏi → cà khịa → than → khen → câu chốt của trang.
- Không dùng ảnh meme / nhân vật của người khác làm sticker — chỉ sticker tự vẽ trong `VinReel.tsx`. SFX tạo bằng `python3 scripts/vin-sfx.py`.

## 2. Nhận diện

| Thứ | Giá trị |
|---|---|
| Logo | gốc `public/vin/brand/logo-source.jpg` · tách nền `public/vin/brand/logo.png` |
| Màu (lấy từ logo) | đỏ `#8E020D` · đỏ sáng `#C0101F` · đen `#070203` · vàng `#FDD400` · kem `#FFF5E1` |
| Font | Goldman (nhãn, tiêu đề) · Inter (chữ trong thẻ) |
| Đổi tên / handle / màu | chỉ sửa `src/vin/brand.ts` (handle `@vutrunhavin` đang là tạm) |

## 3. Quy trình 1 tập

1. Copy `src/vin/episodes/ep01-meo-chung-cu.ts` → file mới, sửa `id`, `date`, `topic`, `cards`, `ask`; thêm vào `VIN_EPISODES`.
   - Chữ trên thẻ ≤ ~200 ký tự; chữ đọc khác chữ hiện (số, tiếng Anh, viết tắt) → ghi `say`.
   - Ảnh chụp từ điện thoại (độ phân giải cao) cho chữ nét nhất; ảnh nhiều bình luận → cắt mỗi bình luận 1 file.
   - **Ảnh chụp màn hình bài đăng / bình luận** (kiểu mẫu): `shot: 'shot-01.png'` → hiện NGUYÊN ẢNH trong giấy xé trắng; `text` chép lại nội dung, `say` bản đọc trơn (t → tôi, ko → không, c.an → công an…). Xem `ep02-o-mot-minh.ts`.
   - **Che avatar + tên người bình luận** (từ tập 4): sau khi cắt, chạy `python3 scripts/vin-anon.py public/vin/<id>/shot-XX.jpg …` cho mọi bình luận của người khác (avatar khảm mờ, tên phủ thanh xám). Giữ nguyên bình luận của chính trang Vũ Trụ Nhà Vin và bài đăng gốc. Chỉ chạy 1 lần trên ảnh cắt gốc. Không đọc tên người bình luận trong `say`.
   - Ảnh minh hoạ trong thẻ: `image: 'img-01.jpg'` (đặt ở `public/vin/<id>/`) + `credit`.
   - Số liệu phải có nguồn (`refs`); không bịa bài đăng / lời của người thật — thẻ đứng tên kênh.
2. Giọng: `npm run voice:vieneu -- --channel vin --episode <id>` (viết tắt `npm run voice:vin -- --episode <id>`) → `public/vin/<id>/line-XX.wav` + tự ghi độ dài vào `src/vin/voice-durations.ts`.
   Tạo lại 1 thẻ đọc chưa rõ: thêm `--only N` (0 = chủ đề), có thể hạ `--temperature 0.6`.
3. Preview: `npm run preview` → `Vin-<id>`.
4. Render: `npm run render:vin -- <id>` → `outputs/vin/<id>.mp4` (-7 LUFS = to hơn chuẩn -14 khoảng 2 lần +50%; từ -9 trở lên script tự tăng âm + ép mềm + chặn đỉnh, xử lý ở 96 kHz để đỉnh không vọt; bản trước dùng `LUFS=-10.5`). Trên cloud thêm `BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.
