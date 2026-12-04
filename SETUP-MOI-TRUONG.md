# Dùng tiếp kênh Vũ Trụ BĐS (VINIVERS) ở môi trường mới

Mọi thứ đã nằm trong repo này: template video, dữ liệu các tập, ảnh, giọng mẫu, bản đồ vector, script, và 2 lệnh làm tập.
Môi trường mới chỉ cần **lấy đúng nhánh** + **chạy 1 script cài đặt**.

## 1. Lấy code
Toàn bộ việc đã làm nằm ở nhánh **`claude/inspiring-knuth-ecukz1`** (chưa gộp vào `main`).
- Claude Code trên web / app: tạo session mới với repo `vygoldensea-ux/clip_ai_automation`, chọn nhánh `claude/inspiring-knuth-ecukz1`
  (hoặc gộp nhánh này vào `main` trước, rồi dùng `main`).
- Máy riêng:
  ```bash
  git clone https://github.com/vygoldensea-ux/clip_ai_automation.git
  cd clip_ai_automation && git checkout claude/inspiring-knuth-ecukz1
  ```

## 2. Cài đặt (1 lần)
```bash
bash scripts/setup-bds.sh            # Remotion (npm) + VieNeu-TTS + rembg + Pillow/numpy/scipy/soundfile
bash scripts/setup-bds.sh --models   # tuỳ chọn: tải sẵn model giọng (~600 MB) + model xoá nền (~930 MB)
```
Cần có: Node 20+ (đang dùng 22), Python 3.10+ (đang dùng 3.13), ffmpeg.
Chrome để render: trên cloud `BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`; máy riêng bỏ trống (Remotion tự tải).

Mạng cần mở (môi trường cloud giới hạn mạng): `huggingface.co` + CDN HF (model giọng VieNeu), `github.com` / `objects.githubusercontent.com`
(model rembg), `media.githubusercontent.com` + `raw.githubusercontent.com` (dữ liệu bản đồ, chỉ khi dựng lại bản đồ),
`commons.wikimedia.org` + `upload.wikimedia.org` (ảnh Commons).

### Kiểm tra sau khi cài (đã chạy đạt trên cloud 04/12/2026)
```bash
export BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome          # chỉ trên cloud
npx remotion compositions src/index.ts --browser-executable=$BROWSER | grep Bds   # thấy Bds-ep001…ep007, Bds-pt001, demo
npm run voice:vieneu -- --text "Xin chào, đây là kênh Vũ Trụ Bất Động Sản." --out /tmp/thu-giong.wav --speed 1.1
npm run render:bds -- demo-celeb                                              # ~1 phút → outputs/bds/demo-celeb.mp4, ≈ -14 LUFS
```
Script in `Python OK · onnxruntime 1.22.1` là thư viện đúng bản. Với `--models`, nếu tải lỗi script in luôn 5 dòng lỗi cuối (thường do mạng chặn host).

## 3. Câu đầu tiên gõ cho Claude ở môi trường mới
```
Đọc CLAUDE.md (phần Vũ Trụ BĐS), src/bds/CHANNEL.md và SETUP-MOI-TRUONG.md. Chạy bash scripts/setup-bds.sh.
Làm việc trên nhánh claude/inspiring-knuth-ecukz1, commit + push lên đó.
```
Sau đó dùng lệnh:
```
/nhacuasao ep004 Taylor Swift — <dàn ý / link báo>
/phantichnhao pt002 <Tên dự án> — <link báo / ghi chú>
```
Ảnh luôn gửi **dạng file đính kèm** (ảnh dán thẳng vào chat thường không có file).

## 4. Trong repo có gì

| Thứ | Ở đâu |
|---|---|
| Luật kênh, quy trình, checklist | `CLAUDE.md` (phần đầu), `src/bds/CHANNEL.md`, `src/bds/STYLE-DAN-CHUYEN.md`, `src/bds/PROMPT-TAP-MOI.md` |
| Lệnh Nhà của sao (bộ edit ep003) | `.claude/skills/nhacuasao/SKILL.md` |
| Lệnh Phân tích nhà ở (bộ edit pt001 bản 2) | `.claude/skills/phantichnhao/SKILL.md` |
| Hướng dẫn chung làm tập BĐS | `.claude/skills/bds-tap-moi/SKILL.md` |
| Template video (đen · trắng · vàng, 1080×1920) | `src/bds/BdsReel.tsx`, `intro.tsx` (ảnh bìa, 3D, zoom bản đồ), `analysis.tsx` (kinetic), `parts.tsx`, `brand.ts` (màu, safe zone) |
| Bản đồ vector Việt Nam (có Hoàng Sa, Trường Sa) | `src/bds/map.tsx` + dữ liệu `src/bds/maps/vn-map.ts` (dựng bằng `scripts/bds-vnmap.py`) |
| Dữ liệu tập | `src/bds/episodes/s1-nha-cua-sao.ts` (ep001–ep007), `s2-phan-tich.ts` (pt001) · danh sách mùa `src/bds/series/s1-nha-cua-sao.md` |
| Ảnh, giọng, nguồn từng tập | `public/bds/<tập>/` (+ `CREDITS.md` = nguồn ảnh + bảng kiểm chứng) |
| Giọng mẫu kênh | `voice-presets/bds-news-voice/` (ref `segments/ref-5s-08_55-13_55.wav`) |
| Logo, nhạc nền, font | `public/bds/brand/` (logo VINIVERS), `public/bds/music/` (soft-bed.mp3), `public/bds/fonts/` (Goldman) |

| Script | Việc |
|---|---|
| `npm run voice:vieneu -- --episode <id> --speed 1.1` | Tạo giọng + in mốc kết thúc câu (bảng phát âm `PRONOUNCE` trong `scripts/vieneu-voice.py`) |
| `BROWSER=… npm run render:bds -- <id>` | Render + chuẩn hoá −14 LUFS → `outputs/bds/<id>.mp4` |
| `python3 scripts/bds-check.py <id> --title-sec <s>` | Ảnh khung + ảnh kiểm tra safe zone TikTok |
| `python3 scripts/bds-cutout.py <ảnh> <out.png> --bottom 0.6` | Xoá nền chân dung (ảnh bìa Nhà của sao) |
| `python3 scripts/bds-lineart.py <ảnh> <ảnh>-lines.png --glow 5` | Nét vàng cho mở đầu 3D |
| `python3 scripts/bds-vnmap.py [--detail "Tỉnh"]` | Dựng lại dữ liệu bản đồ vector (zoom sâu tỉnh khác) |
| `python3 scripts/fetch-commons.py search/get` | Tìm + tải ảnh Wikimedia Commons (không giả User-Agent) |
| `python3 scripts/bds-safezone.py <ảnh…> -o out.jpg` | Phủ lưới safe zone lên ảnh bất kỳ |

## 5. Tình trạng các tập (04/12/2026)
- **ep003 David Beckham** — xong, đã render. Còn chờ kênh duyệt phát âm: Beckham "bếch cầm", Zaha Hadid "da ha ha đi", Holland Park "hô lần pác".
- **pt001 Blanca City** — bản 2 xong (80,6s): đặc điểm · tiện ích · môi trường sống. Cần kênh chốt: độ dài (~80s, có thể rút còn ~60s),
  ngày đăng 06/12/2026, dùng đồ hoạ cao tốc của Dân Trí (đã ghi "Đồ hoạ: Dân Trí").
- **ep004–ep007** — mới có dàn ý trong `src/bds/series/s1-nha-cua-sao.md` / `s1-nha-cua-sao.ts`, chưa làm.

File mp4 không nằm trong repo (render lại bằng `npm run render:bds -- <id>`).

## 6. Lưu ý kỹ thuật đã gặp
- Render đa luồng bị lặp ô hình ở cảnh 3D nếu dùng CSS `drop-shadow` / `mask-image` / `preserve-3d` phủ cả màn → không thêm các thứ đó.
- Chạy `remotion still` lần lượt từng khung, không chạy 8 lệnh song song (dễ treo).
- Wikimedia Commons hay trả 429 → script tự chờ; chậm thì chạy nền.
- onnxruntime phải đúng 1.22.1 (bản mới lỗi đọc model VieNeu từ cache).
