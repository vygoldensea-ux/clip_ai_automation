/**
 * Dữ liệu 1 tập kênh Vũ Trụ Nhà Vin — phong cách "góp nhặt bài đăng":
 *   thẻ CHỦ ĐỀ ghim phía trên  +  từng thẻ trả lời hiện lần lượt bên dưới  +  thẻ hỏi xóm  +  outro logo.
 *
 * Chữ hiển thị: bọc **từ khoá** để tô vàng nổi bật.
 * Lời đọc: mặc định đọc đúng `text` (bỏ dấu **); ghi `say` nếu cần đọc khác (số, chữ tiếng Anh…).
 */
export type VinCard = {
  /** ảnh chụp màn hình bài đăng/bình luận (public/vin/<id>/) — hiện NGUYÊN ẢNH thay cho thẻ chữ.
   *  Khi có shot: `text` = chép lại nội dung ảnh (để đọc), `say` = bản đọc trơn (viết tắt → đầy đủ) */
  shot?: string;
  /** nhãn nhỏ cạnh tên, vd 'MẸO 01' */
  tag?: string;
  text: string;
  say?: string;
  /** ảnh minh hoạ trong thẻ (đặt trong public/vin/<id>/) — có viền giấy xé */
  image?: string;
  credit?: string;
  /** sticker mặt cảm xúc (tự vẽ, màu kênh) bật ra ở chỗ "chốt" câu — kiểu meme phản ứng của clip mẫu */
  react?: VinReact;
  /** true = giữ thẻ trước, thẻ này xếp chồng ngay bên dưới (bình luận nối nhau) */
  keep?: boolean;
  /** giọng đọc riêng cho thẻ này = tên giọng có sẵn của VieNeu (xem `npm run voice:vieneu -- --list-voices`),
   *  chọn theo giới tính đoán từ tên / ảnh đại diện người bình luận. Bỏ trống = giọng kênh (clone clip mẫu). */
  voice?: string;
};

/** tên hiệu ứng trong SFX (src/vin/brand.ts) */
export type VinSfx = 'whoosh' | 'impact' | 'pop' | 'tear' | 'ding' | 'boing' | 'wahwah' | 'quack' | 'crying' | 'cheering' | 'shocked' | 'aww' | 'violin' | 'scream' | 'reveal' | 'run' | 'confetti' | 'cricket' | 'boom';

export type VinReactKind = 'cuoi' | 'khoc' | 'soc' | 'liec' | 'tim' | 'tien' | 'gat' | 'nghi';
export type VinReact = {
  /** cuoi = cười chảy nước mắt · khoc = khóc tu tu · soc = há hốc · liec = liếc ngang
   *  tim = mắt tim · tien = mắt tiền · gat = gật gù chuẩn · nghi = nhướng mày suy nghĩ */
  kind?: VinReactKind;
  /** ảnh meme (public/vin/<id>/) thay cho mặt tự vẽ — khung giấy xé; mặc định kêu tiếng vịt */
  image?: string;
  /** chữ trên nhãn dán dưới mặt, vd 'TOANG!' */
  text?: string;
  /** giây tính từ đầu thẻ — mặc định: ngay lúc giọng đọc xong câu */
  at?: number;
  /** đổi tiếng hiệu ứng (mặc định theo kiểu mặt: khoc → crying, soc → shocked, cuoi/tim/tien → cheering, liec/nghi → quack, gat → boing) */
  sfx?: VinSfx;
  volume?: number;
};

export type VinEpisode = {
  id: string;
  /** ngày đăng, vd '03/12/2026' */
  date: string;
  topic: VinCard;
  cards: VinCard[];
  /** thẻ cuối: câu hỏi kéo bình luận */
  ask: VinCard;
  /** nguồn tham khảo nội bộ (không hiện trên video) */
  refs?: string[];
  /** file nhạc nền khác (trong public/), '' để tắt */
  music?: string;
  /** âm lượng nhạc dưới giọng, mặc định VIN.musicVolume */
  musicVolume?: number;
};
