/**
 * Nhận diện kênh VŨ TRỤ NHÀ VIN (logo VINIVERS).
 * Màu lấy trực tiếp từ logo gốc public/vin/brand/logo-source.jpg.
 * Logo đã tách nền: public/vin/brand/logo.png (tạo lại bằng scripts/vin-logo.py).
 * Đổi tên / handle / màu → chỉ sửa file này, mọi tập tự cập nhật.
 */
import {staticFile} from 'remotion';

export const VIN = {
  name: 'Vũ Trụ Nhà Vin',
  handle: '@vutrunhavin', // TODO: chốt handle thật
  logo: 'vin/brand/logo.png',
  cta: 'THEO DÕI VŨ TRỤ NHÀ VIN',
  /** nhạc nền (kênh sở hữu, tạo bằng scripts/gen-bds-audio.py) */
  music: 'bds/music/news-bed.mp3',
  /** âm lượng nhạc nền dưới giọng đọc (mẫu để nhạc lót rõ suốt clip) — màn kết tự tăng gấp ~2 */
  musicVolume: 0.18,
};

export const C = {
  red: '#8E020D', // đỏ nền logo
  redHi: '#C0101F', // đỏ sáng (glow lưới, nhãn)
  black: '#070203',
  yellow: '#FDD400', // vàng dải V
  yellowDeep: '#E8A800', // vàng đậm (bóng dải V)
  cream: '#FFF5E1', // kem chữ VINIVERS
  ink: '#1E0A0B', // chữ trên giấy kem
  inkSoft: '#6B4A45',
};

export const FPS = 30;

export const HEAD = '"Goldman", sans-serif'; // tiêu đề / nhãn (font kênh BĐS, đủ dấu)
export const BODY = '"InterVin", sans-serif'; // chữ thân thẻ — dễ đọc như bài đăng mạng xã hội

export const fontCss = () => `
@font-face { font-family: "Goldman"; src: url("${staticFile('bds/fonts/Goldman-400.ttf')}") format("truetype"); font-weight: 400; }
@font-face { font-family: "Goldman"; src: url("${staticFile('bds/fonts/Goldman-700.ttf')}") format("truetype"); font-weight: 700 900; }
@font-face { font-family: "InterVin"; src: url("${staticFile('vin/fonts/Inter-Medium.otf')}") format("opentype"); font-weight: 400 500; }
@font-face { font-family: "InterVin"; src: url("${staticFile('vin/fonts/Inter-Bold.otf')}") format("opentype"); font-weight: 600 700; }
@font-face { font-family: "InterVin"; src: url("${staticFile('vin/fonts/Inter-ExtraBold.otf')}") format("opentype"); font-weight: 800 900; }
* { box-sizing: border-box; margin: 0; padding: 0; }
`;

export const SFX = {
  whoosh: 'bds/sfx/whoosh.wav',
  impact: 'bds/sfx/impact.wav',
  pop: 'bds/sfx/pop.wav',
  tear: 'bds/sfx/tear.wav',
  ding: 'bds/sfx/ding.wav',
  boing: 'vin/sfx/boing.wav', // scripts/vin-sfx.py
  wahwah: 'vin/sfx/wahwah.wav',
  // do kênh cung cấp, đã cắt đoạn chính + chuẩn hoá -18 LUFS (xem src/vin/CHANNEL.md)
  quack: 'vin/sfx/quack.wav', // vịt kêu — liếc / nghi ngờ
  crying: 'vin/sfx/crying.wav', // khóc tu tu
  cheering: 'vin/sfx/cheering.wav', // trẻ con hò reo
  shocked: 'vin/sfx/shocked.wav', // sốc
  aww: 'vin/sfx/aww.wav', // "aww" tiếc nuối
  violin: 'vin/sfx/violin.wav', // violin buồn
  scream: 'vin/sfx/scream.wav', // hét
  reveal: 'vin/sfx/reveal.wav', // vút lên lộ diện (đỉnh ~1,1s sau khi bắt đầu)
  run: 'vin/sfx/run.wav', // chạy bịch bịch
  confetti: 'vin/sfx/confetti.wav', // pháo giấy — vui / đồng tình
  cricket: 'vin/sfx/cricket.wav', // dế kêu — im lặng ngượng / nghi ngờ
  boom: 'vin/sfx/boom.wav', // nổ (kênh cung cấp)
} as const;
