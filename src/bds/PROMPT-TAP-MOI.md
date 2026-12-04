# Prompt mẫu — dán vào một Claude khác để làm tập mới

## Cách nhanh nhất: lệnh `/nhacuasao`
Trong Claude Code mở repo này, gõ:
```
/nhacuasao ep004 Taylor Swift — <dàn ý nháp / link báo, có thể bỏ trống>
```
Claude chạy trọn bộ edit như ep003 (kịch bản → kiểm chứng → ảnh → ảnh bìa xoá nền → mở đầu 3D → phát âm ⏸ → giọng →
safe zone → render → kiểm tra → bàn giao ⏸). Gửi ảnh **dạng file đính kèm** (ảnh dán vào chat không xoá nền được).

## Phân tích nhà ở: lệnh `/phantichnhao`
```
/phantichnhao pt002 Vinhomes Green Paradise Cần Giờ — <link báo / ghi chú, có thể bỏ trống>
```
Claude chạy trọn bộ edit như pt001 (nghiên cứu + kiểm chứng → kịch bản đặc điểm · tiện ích · môi trường sống → ảnh
→ mở đầu zoom bản đồ vector → căn nhà 3D → phát âm ⏸ → giọng → safe zone → render → kiểm tra → bàn giao ⏸).
Nên gửi kèm (file đính kèm): ảnh toàn cảnh dự án, ảnh căn nhà mẫu, ảnh tiện ích thật, đồ hoạ hạ tầng.

## Cách dài (mạch khác hoặc Claude không có skill)

Claude Code (cloud hoặc máy) mở repo `vygoldensea-ux/clip_ai_automation` sẽ tự có skill **`bds-tap-moi`**
(`.claude/skills/bds-tap-moi/SKILL.md`). Chỉ cần dán prompt dưới, sửa phần trong `<…>`:

```
Làm tập <ep004> (<Taylor Swift>) kênh Vũ Trụ BĐS, mạch "<Nhà của sao>" (series: <celeb>).
Làm trên nhánh <claude/inspiring-knuth-ecukz1>. Dùng skill bds-tap-moi.

Đọc trước: CLAUDE.md, src/bds/CHANNEL.md, src/bds/STYLE-DAN-CHUYEN.md, .claude/skills/bds-tap-moi/SKILL.md.
Xem ep003 (Beckham) trong src/bds/episodes/s1-nha-cua-sao.ts + public/bds/ep003/CREDITS.md làm mẫu.

1. Viết script theo công thức kể chuyện, khoảng 300 từ (~70s).
2. Kiểm chứng mọi con số → refs + public/bds/<ep004>/CREDITS.md (bảng nháp → đúng/sai → đã sửa).
3. Ảnh mình gửi kèm lưu vào public/bds/<ep004>/; thiếu thì tự tìm Wikimedia Commons (scripts/fetch-commons.py).
   Ảnh mờ/nhỏ thì báo; ảnh không phải chính căn nhà ghi "Ảnh minh hoạ".
4. Thêm từ nước ngoài vào PRONOUNCE (scripts/vieneu-voice.py), cho mình duyệt trước khi tạo giọng.
   Giọng: npm run voice:vieneu -- --episode <ep004> --speed 1.1
5. Điền voice, voiceSec, canh sec theo mốc câu.
6. Render: BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome npm run render:bds -- <ep004>
   Gửi mình video + 4 khung hình mẫu, commit và push.

Dàn ý nháp (CẦN KIỂM CHỨNG): <…>
```

## Dùng ở claude.ai (chat / Project, không có repo)
Không chạy được Remotion/VieNeu — chỉ dùng để **viết & kiểm chứng kịch bản**. Tải 3 file sau lên Project knowledge:
`src/bds/CHANNEL.md`, `src/bds/STYLE-DAN-CHUYEN.md`, `.claude/skills/bds-tap-moi/SKILL.md` (+ ep003 làm mẫu),
rồi mang kịch bản về Claude Code để tạo giọng & render.
