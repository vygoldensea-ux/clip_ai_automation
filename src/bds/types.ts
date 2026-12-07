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
  /**
   * Chữ động kiểu kinetic (mạch Phân tích): mỗi dòng cách nhau bằng \n.
   *   '# ' đầu dòng = chữ TO · '==từ==' = từ có dải highlight vàng · còn lại = chữ nhỏ.
   *   vd '# Giá chung cư\n==Hà Nội== tăng\nkhoảng 12% trong quý 4'
   */
  kinetic?: string;
  /** Nét vẽ tay vàng trên ảnh (mạch Phân tích) — mặc định xoay vòng theo thứ tự segment */
  doodle?: 'arrow' | 'circle' | 'underline' | 'none';
  facts?: Fact[];
  lowerThird?: LowerThird;
};

/**
 * Ảnh bìa 0,2s ở frame đầu (= thumbnail khi đăng) — mẫu: ảnh nhà tràn màn, SỐ TO vàng giữa màn,
 * chữ trắng đè lên số, dưới cùng: dòng phụ + TÊN TO + nhãn địa điểm có ghim.
 */
export type Cover = {
  media: Media;
  /** Số to giữa màn, vd '24,6' */
  big: string;
  /** 1–2 dòng chữ trắng đè lên số to, vd ['triệu', 'USD'] */
  over?: string[];
  /** Dòng nhỏ phía trên tên, vd 'Penthouse tầng 59 · Zaha Hadid' */
  kicker: string;
  /** Tên to, vd 'DAVID BECKHAM' */
  name: string;
  /** Nhãn địa điểm có ghim, vd 'Miami, Mỹ' */
  place?: string;
  /**
   * Ảnh ngôi sao ĐÃ XOÁ NỀN (PNG trong suốt, tạo bằng scripts/bds-cutout.py), đứng giữa thumbnail,
   * phần dưới mờ vào tên. Số to + chữ luôn nằm trên ảnh người. vd 'bds/ep003/beckham-cutout.png'
   */
  cutout?: string;
  /** Chiều cao ảnh người (px, mặc định 1080) */
  cutoutH?: number;
};

/** Một điểm trên màn hình, đơn vị % (0–100) theo khung 1080×1920 */
export type ScreenPt = [number, number];

/**
 * Mở đầu "mô hình 3D" (mạch Nhà của sao) — thay cho title card thường, dài = title.sec (tối thiểu 3s):
 *  0–1,2s  ảnh tối + đường bao vàng phát sáng tự vẽ (lô đất / tầng / khối nhà) + nhãn số đo
 *  1,2–2,2s bản vẽ nét vàng của công trình tự vẽ (ảnh nét tạo bằng scripts/bds-lineart.py)
 *  2,2–3s  ảnh thật hiện từ dưới lên sau vạch quét vàng; camera nghiêng 3D về thẳng
 *  sau đó  tiêu đề + nhãn series hiện ở nửa dưới.
 */
export type Hook3D = {
  /** Ảnh công trình (dọc thì đẹp nhất) */
  media: Media;
  /** Ảnh nét vàng nền trong suốt, cùng khung với media — tạo bằng `python3 scripts/bds-lineart.py <ảnh> <ảnh-lines.png>` */
  lines?: string;
  /** Đường bao vàng (đa giác khép kín) theo % màn hình */
  outline?: ScreenPt[];
  /** Nhãn số đo, vd {text: 'TẦNG 59', at: [62, 20]} — at = vị trí % màn hình */
  labels?: {text: string; at: ScreenPt}[];
};

/** 1 cảnh zoom trong mở đầu bản đồ (hookMap) */
export type ZoomStage = {
  /** Ảnh (bản đồ, ảnh toàn cảnh dự án…) */
  media: Media;
  /** Kích thước gốc của ảnh [rộng, cao] px — để tính zoom chính xác */
  size: [number, number];
  /** Điểm zoom tới, % theo ẢNH (không phải màn hình), vd Vũng Tàu trên bản đồ VN [51.2, 82.3] */
  at: ScreenPt;
  /** Điểm nhìn lúc bắt đầu (% ảnh) — bỏ trống = bằng `at` */
  startAt?: ScreenPt;
  /** Độ phóng lúc đầu / lúc cuối, so với kiểu "vừa khung" (contain) — vd 2.8 → 10 */
  zoom: [number, number];
  /** Nhãn vàng hiện ở điểm zoom, vd 'VŨNG TÀU' */
  label?: string;
  /** Dòng phụ dưới nhãn, vd 'KHOẢNG 96 HA' */
  sub?: string;
  /** Có ghim (chấm vàng nhấp nháy) tại điểm zoom */
  pin?: boolean;
};

/** Cảnh bản đồ VECTOR Việt Nam (sắc nét ở mọi mức zoom) — dữ liệu `python3 scripts/bds-vnmap.py` */
export type MapStage = {
  vector: true;
  /** Tâm khung lúc đầu [kinh độ, vĩ độ] — vd cả nước + Hoàng Sa, Trường Sa: [108.6, 15.6] */
  startAt: [number, number];
  /** Điểm zoom tới [kinh độ, vĩ độ] — vd Blanca City [107.125, 10.365] */
  at: [number, number];
  /** Bề ngang khung nhìn (km) lúc đầu / cuối — vd [1700, 6] */
  spanKm: [number, number];
  label?: string;
  sub?: string;
  pin?: boolean;
};

/**
 * Mở đầu "zoom bản đồ" (Phân tích / dự án): bản đồ → zoom vào thành phố (ghim + nhãn)
 * → ảnh toàn cảnh dự án hiện ra từ chỗ ghim, zoom vào 1 căn → căn nhà dựng 3D từ mặt đất (dùng lại Hook3D) → tiêu đề.
 * Cần title.sec ≥ 6s.
 */
export type HookMap = {
  /** Bản đồ: vector (khuyên dùng, không vỡ nét) hoặc ảnh */
  map: MapStage | ZoomStage;
  site: ZoomStage;
  /** Căn nhà dựng 3D từ đất lên: đường bao móng → nét vàng mọc lên → ảnh thật (như hook3d) */
  build: Hook3D;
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
  /** Ảnh bìa 0,2s ở đầu video (thumbnail) — có thì voice lùi lại 0,2s */
  cover?: Cover;
  /** Mở đầu mô hình 3D (thay title card thường) */
  hook3d?: Hook3D;
  /** Mở đầu zoom bản đồ → dự án → căn nhà dựng 3D (thay title card) */
  hookMap?: HookMap;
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
  /**
   * Mức hiệu ứng âm thanh: 'full' (mặc định) · 'light' = chỉ 4 tiếng chính (bay vào bản đồ, nhà dựng xong, logo màn kết, chuông chốt)
   * · 'none' = tắt hết. Phân tích nhà ở dùng 'light' (kênh 12/2026: nhịp chậm, bớt sound effect).
   */
  sfx?: 'full' | 'light' | 'none';
  /** Độ dài outro (giây) — mặc định 2.5 */
  outroSec?: number;
  /**
   * Bộ edit kinetic (Phân tích / Tin nóng): cỡ khung ảnh/clip thân bài. 'large' = khung to hơn
   * (840 rộng, cao 680 · 580 khi có thẻ số, đẩy lên sát chữ) — kênh yêu cầu 12/2026 (tn002). Mặc định khung cũ 790×560.
   */
  mediaSize?: 'normal' | 'large';
  /** Bộ edit kinetic: true = ảnh thân bài giữ MÀU (bỏ đen trắng + chấm halftone) — kênh yêu cầu 07/12/2026 (tn002). Mặc định đen trắng; clip video luôn giữ màu. */
  mediaColor?: boolean;
};
