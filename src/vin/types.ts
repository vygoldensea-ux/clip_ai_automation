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
