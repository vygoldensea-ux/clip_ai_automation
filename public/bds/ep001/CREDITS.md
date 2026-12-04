# Nguồn ảnh tập 1 · Biệt thự Ronaldo ở Cascais

| File | Nội dung | Nguồn | Ghi chú |
|---|---|---|---|
| villa-aerial.jpg | Ảnh flycam biệt thự đã hoàn thiện | Do kênh cung cấp, tổng hợp từ báo chí | Phóng to từ ảnh 700px |
| villa-render-couple.jpg | Ảnh phối cảnh thiết kế + ảnh tròn Ronaldo & Georgina | Do kênh cung cấp, tổng hợp | Là ảnh RENDER, không phải ảnh chụp |
| villa-render-front.jpg | Ảnh phối cảnh thiết kế (nửa trên ảnh ghép) | Ảnh ghép gốc có watermark "Millionaire Homes" | Là ảnh RENDER, không phải ảnh chụp |
| ronaldo-portrait.jpg | Ronaldo nửa người, áo Al Nassr (09/2023) — dùng xoá nền cho ảnh bìa + đoạn cuối | Wikimedia Commons — Mehrdad Esfahani / SNN, giấy phép Attribution | https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis,_September_2023_(cropped).jpg |
| ronaldo-cutout.png | Ronaldo đã xoá nền (scripts/bds-cutout.py --bottom 0.75) từ ronaldo-portrait.jpg — ảnh bìa | như trên (tác phẩm phái sinh) | |
| ronaldo-portrait-2.jpg | Ronaldo dẫn bóng, Al Nassr (19/09/2023) | Wikimedia Commons — Mehdi Marizad, CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_with_Al_Nassr,_19_September_2023_-_26.jpg |
| villa-render-vertical.jpg | Ảnh dọc 1080×1920 dựng từ villa-render-front.jpg (scripts/bds-vertical.py) — mở đầu 3D | như villa-render-front.jpg | |
| villa-render-vertical-lines.png | Nét vàng tách từ villa-render-vertical.jpg (bds-lineart.py --keep 0.08 --glow 5) | như trên | |
| ronaldo-3.jpg (không dùng nữa) | Cristiano Ronaldo (Al Nassr, 2023) | Wikimedia Commons — Mehrdad Esfahani / SNN, giấy phép Attribution | https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_in_Al_Nassr_in_2023.jpg |

`voice.wav` = giọng tạo bằng VieNeu-TTS (clone giọng dẫn tin từ `voice-presets/bds-news-voice/`, `--speed 1.3` theo kênh — 12/2026), có watermark AI mặc định của VieNeu.

Nên bổ sung tên báo/nguồn gốc chính xác của 3 ảnh biệt thự vào `credit` trong `src/bds/episodes/s1-nha-cua-sao.ts` trước khi đăng.
