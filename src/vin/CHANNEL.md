# Vũ Trụ Nhà Vin (VINIVERS) — quy tắc kênh & quy trình ra clip

> Template: `src/vin/VinReel.tsx` (composition `Vin-<id>`) · Dữ liệu mỗi tập: `src/vin/episodes/epXX-*.ts`
> Rule kênh crypto trong `CLAUDE.md` gốc KHÔNG áp dụng cho kênh này.

## 1. Format (học từ 2 video mẫu dạng "góp nhặt bài đăng", 63–68s)

| Phần | Nội dung |
|---|---|
| Nền | Lưới ô vuông **trôi liên tục**, trên đen → dưới đỏ phát sáng (bản gốc là đen → xanh) |
| Góc | Nhãn kênh có khung góc `⌜ Vũ Trụ Nhà Vin · @handle ⌟` trên trái · **logo VINIVERS tách nền góc trên phải** · handle góc dưới phải |
| Thẻ CHỦ ĐỀ | Ghim phía trên suốt clip, giọng đọc ngay câu đầu |
| Thẻ trả lời | Thay lần lượt bên dưới, mỗi thẻ 5–8s, giọng đọc **nguyên văn** thẻ, có số `1/5` |
| Thẻ hỏi | "Còn … thì sao?" → kéo bình luận (giống câu kết của mẫu) |
| Outro | Logo bật giữa màn + nhãn CTA + handle (~3s) |

Mọi thẻ chữ / ảnh đều có **viền giấy xé** (kem + sợi giấy trắng); nhãn MẸO là nhãn dán xé nghiêng.
Từ khoá bọc `**…**` → tô vạch vàng, chữ đỏ.

**Giọng:** đọc liền mạch, gần như không nghỉ, ~5,5 âm tiết/giây (đo từ mẫu) → `--speed 1.12`.
Giọng trong video mẫu có nhạc lót suốt nên không tách sạch để clone → dùng giọng dẫn tin VieNeu của hệ kênh (`voice-presets/bds-news-voice`).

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
   - Ảnh minh hoạ trong thẻ: `image: 'img-01.jpg'` (đặt ở `public/vin/<id>/`) + `credit`.
   - Số liệu phải có nguồn (`refs`); không bịa bài đăng / lời của người thật — thẻ đứng tên kênh.
2. Giọng: `npm run voice:vin -- --episode <id>` → `public/vin/<id>/line-XX.wav` + tự ghi độ dài vào `src/vin/voice-durations.ts`.
   Tạo lại 1 thẻ: `--only N` (0 = chủ đề).
3. Preview: `npm run preview` → `Vin-<id>`.
4. Render: `npm run render:vin -- <id>` → `outputs/vin/<id>.mp4` (-14 LUFS). Trên cloud thêm `BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.
