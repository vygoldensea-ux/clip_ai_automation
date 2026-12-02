/**
 * Kiểu dữ liệu cho 1 tập của kênh Vũ Trụ Bất Động Sản.
 * Mỗi tập = 1 file trong src/bds/episodes/*.ts — chỉ sửa dữ liệu, không sửa layout.
 */

/** 3 mạch nội dung của kênh */
export type Series = 'news' | 'analysis' | 'celeb';

export type Media = {
  /** 'video' | 'image' — để trống src sẽ hiện placeholder */
  kind: 'video' | 'image';
  /** Đường dẫn trong /public, ví dụ 'bds/ep001/clip-01.mp4' — '' = placeholder */
  src: string;
  /** Giây bắt đầu cắt trong clip gốc (chỉ cho video) */
  startFrom?: number;
  /** Ghi chú hiện trên placeholder khi chưa có file */
  hint?: string;
  /**
   * Dòng nhỏ dưới ảnh: mô tả + tác giả/giấy phép.
   * BẮT BUỘC với ảnh CC BY / CC BY-SA, vd 'Ảnh minh hoạ khu Quinta da Marinha · Vitor Oliveira / CC BY-SA 2.0'
   */
  credit?: string;
  /** Điểm lấy nét khi ảnh bị cắt (CSS object-position), vd '80% 40%' = lệch phải, hơi lên trên */
  focus?: string;
  /** Phóng to sẵn (1 = vừa khung). Dùng cùng `focus` để soi vào 1 góc ảnh, vd zoom 1.8 + focus '95% 5%' */
  zoom?: number;
};

export type Caption = {
  /** Dòng phụ đề (viết thường, template tự IN HOA) */
  text: string;
  /** Giây bắt đầu, tính từ đầu segment */
  from: number;
  /** Giây kết thúc, tính từ đầu segment */
  to: number;
};

export type Fact = {
  /** Nhãn nhỏ, ví dụ 'GIÁ MUA' */
  label: string;
  /** Giá trị to, ví dụ '200 TRIỆU USD' */
  value: string;
  /** Giây xuất hiện trong segment (mặc định 0.4s) */
  at?: number;
};

export type LowerThird = {
  /** Tên người, ví dụ 'TS. Nguyễn Văn A' */
  name: string;
  /** 1–3 dòng chức danh */
  lines: string[];
};

export type Segment = {
  media: Media;
  /** Độ dài segment (giây) */
  sec: number;
  /**
   * 'band'  = footage nằm giữa, nền blur (giống clip tin tức ngang)
   * 'full'  = footage tràn màn hình (giống clip phỏng vấn dọc)
   */
  fit?: 'band' | 'full';
  captions?: Caption[];
  facts?: Fact[];
  lowerThird?: LowerThird;
};

export type Episode = {
  /** Mã tập, dùng cho tên file render — ví dụ 'ep001' */
  id: string;
  series: Series;
  /** Ngày đăng hiển thị — 'DD/MM/YYYY' */
  date: string;
  /** Dòng nguồn ở góc trên trái — ví dụ ['Nguồn: Reuters, Bloomberg', 'Hình ảnh tổng hợp'] */
  source: string[];
  /** Màn mở đầu (title card) */
  title: {
    /** Tiêu đề 2–3 dòng, mỗi phần tử = 1 dòng */
    headline: string[];
    /** Ghi chú nhỏ góc dưới, ví dụ '*Chuyên gia chia sẻ' — có thể bỏ */
    note?: string;
    /** Độ dài title card (giây) — mặc định 3.5 */
    sec?: number;
    /** Media phía trên title card — mặc định lấy media của segment đầu */
    media?: Media;
  };
  segments: Segment[];
  /** Kịch bản voice đã chốt — gửi NGUYÊN VĂN cho npm run voice:bds */
  script?: string;
  /** Link bài gốc để kiểm chứng số liệu (không hiện trên video) */
  refs?: string[];
  /** File voice trong /public (vd 'bds/ep001/voice.wav') — '' = không có */
  voice?: string;
  /**
   * Độ dài file voice (giây) — điền sau khi tạo voice (ffprobe).
   * Khi có, các segment tự co giãn theo tỷ lệ `sec` để hình khớp đúng giọng đọc.
   * Lưu ý: mốc giây của captions KHÔNG tự co giãn.
   */
  voiceSec?: number;
  /** Nhạc nền trong /public — '' = không có */
  music?: string;
  /** Độ dài outro (giây) — mặc định 2.5 */
  outroSec?: number;
};
