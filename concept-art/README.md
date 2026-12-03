# Concept Art — toàn bộ kênh

Gom từ các template Remotion trong repo (ảnh tĩnh render ở 540×960, scale 0.5).
Bảng tổng mỗi kênh: `_sheet-<kênh>.jpg` · ảnh từng frame: thư mục `<kênh>/`.

| Kênh / template | Composition | Thư mục | Nhận diện |
|---|---|---|---|
| **Vũ Trụ Bất Động Sản** (Golden Sea Studio) | `Bds-demo-*`, `Bds-ep001…ep007` | `bds/` | Giấy xé đỏ `#A31215` / kem `#F8F4EB` / vàng `#FDCD00`, icon G gold `#D9A85B`, font **Goldman**. 3 mạch: TIN NÓNG BĐS (kem) · PHÂN TÍCH NHÀ Ở (vàng) · NHÀ CỦA SAO (đỏ). Nguồn: `src/bds/brand.ts`, `src/bds/CHANNEL.md` |
| **Crypto — BTC Strategy** (GoldenSea) | `BTCStrategyUpdate` | `crypto/` | Nền gradient tối xanh/tím/hồng + kết sáng kem, tiêu đề 3 dòng nhấn cyan/cam, thẻ số liệu, bảng BTC/ETH/SOL. Design system: `src/DesignSystem.tsx`, `Viral/background-style-presets.json` |
| **Crypto — BTC Today** | `BitcoinNews` | `crypto/` | Nền đen glow cam `#f7931a`, đỏ `#ff4f2f` / xanh `#20e08a`, giá to giữa màn |
| **Tin Vàng** | `GoldNewsClip` | `gold-news/` | Theo `DesignSystem.tsx` (FluidCurve, Pill, Highlight) |
| **AI News** | `VerticalAINews` | `ai-news/` | Cam `#ff4f2f` / hổ phách `#ffb02e` / trắng ngà |

Lưu ý:
- `VerticalAINews` thiếu `public/article-og.png` trong repo → khung ảnh bài báo trong concept là ô xám giữ chỗ.
- `LuxuryNewsTemplate` **chưa render được**: thiếu `public/news-backgrounds/*.png` và `public/news-template-bg.mp3`.
- Kênh **Xóm Làm Crypto** (host Tú Uyên) trong `CLAUDE.md` chưa có template trong repo (`src/config.ts`, `Video.tsx`, `styles.css`, ảnh `host-tuuyen.jpg` đều không có) → chưa có concept art.
- Các tập BĐS ep002–ep007 chưa có ảnh/clip → hiện ô "CLIP CHƯA CÓ".
