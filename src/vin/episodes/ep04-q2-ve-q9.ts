import type {VinEpisode} from '../types';

/**
 * Tập 4 — Từ Q2 chuyển về Q9 (Vinhomes Grand Park): lên đời hay hụt hẫng? — bản HÀI.
 * Ảnh do kênh cung cấp (16.jpg, 17.jpg, 18.png), giữ nguyên ảnh, mỗi bình luận 1 file.
 * Ảnh câu hỏi = 19.png (bản kênh gửi lại, che tên người đăng); meme = 18.png. Ảnh gốc nhỏ (~500px) → phóng ×2 + làm nét nhẹ.
 * Giọng: mỗi người bình luận 1 giọng VieNeu riêng, đoán giới tính theo tên / ảnh đại diện / cách xưng hô
 *   (Trang Minh Võ xưng "c" = chị → nữ; HappyUglyBee, ẩn danh 206 không rõ → chọn nữ cho xen kẽ); bài đăng, meme, câu chốt của trang, câu hỏi = giọng kênh.
 * Miếng hài học từ clip mẫu: sticker mặt cảm xúc bật ra đúng lúc "chốt" câu + tiếng boing / kèn buồn,
 * bình luận nối nhau xếp chồng (keep). Thứ tự bình luận sắp theo nhịp: hỏi → cà khịa → than → khen → chốt.
 */
export const ep04: VinEpisode = {
  id: 'ep04',
  date: '05/12/2026',
  topic: {
    shot: 'shot-00-cau-hoi.jpg',
    tag: 'HỎI XÓM',
    text: 'TỪ Q2 CHUYỂN VỀ QUẬN 9, TƯỞNG LÊN ĐỜI AI NGỜ LẠI CÓ CHÚT HỤT HẪNG? Moé, có 25km thôi mà đi vào trung tâm Sài Gòn có khi mất hơn 1 tiếng tưởng đi phượt không á 😢 … Có ai từng chuyển từ trung tâm về rồi lại muốn chuyển ngược lại không? 😆',
    say: 'Từ quận hai chuyển về quận chín, tưởng lên đời, ai ngờ lại có chút hụt hẫng? Mòe, có hai mươi lăm cây số thôi mà đi vào trung tâm Sài Gòn có khi mất hơn một tiếng, tưởng đi phượt không á! Có ai từng chuyển từ trung tâm về, rồi lại muốn chuyển ngược lại không?',
  },
  cards: [
    {
      shot: 'shot-01-meme.jpg',
      tag: 'MEME',
      text: 'TỪ Q2 CHUYỂN VỀ QUẬN 9, CÓ PHẢI LÀ MỘT QUYẾT ĐỊNH SAI LẦM? Nhà đẹp, sống thoáng… nhưng đi làm gần 25km mỗi ngày',
      say: 'Từ quận hai chuyển về quận chín, có phải là một quyết định sai lầm? Nhà đẹp, sống thoáng, nhưng đi làm gần hai mươi lăm cây số mỗi ngày.',
      react: {kind: 'nghi', text: 'SAI LẦM??', sfx: 'shocked'},
    },
    {
      shot: 'shot-02-teo-truong.jpg',
      voice: 'Adam',
      text: 'Thế ngày đầu đi tới không thấy nó xa à ? ở chây chét rồi mới thấy xa là sao ta? lọa thặc !',
      say: 'Thế ngày đầu đi tới không thấy nó xa à? Ở chây chét rồi mới thấy xa là sao ta? Lọa thặc!',
      react: {kind: 'liec', text: 'LỌA THẶC!', sfx: 'quack'},
    },
    {
      shot: 'shot-03-truong-nhat.jpg',
      voice: 'Đức Trí',
      text: 'Toác mịa người, thôi ở Q2 đi. 😆',
      say: 'Toác mịa người, thôi ở quận hai đi!',
      react: {kind: 'cuoi', text: 'CHẠY VỀ Q2!', sfx: 'run'},
    },
    {
      shot: 'shot-04-trang-minh-vo.jpg',
      voice: 'Thùy Dung',
      text: 'C làm remote nên về đây ổn hơn. Mà ở đây đất thiêng hay sao mà qua đây c dậy sớm hẳn thấy ngày dài làm quá chời viêc.',
      say: 'Chị làm ri mốt nên về đây ổn hơn. Mà ở đây đất thiêng hay sao, mà qua đây chị dậy sớm hẳn, thấy ngày dài, làm quá trời việc.',
      react: {kind: 'soc', text: 'ĐẤT THIÊNG?!', sfx: 'scream', volume: 0.55},
    },
    {
      shot: 'shot-05-tuan-tuan.jpg',
      voice: 'Thái Sơn',
      text: 'có, rât muốn chuyển mà lười quá ,huhuh . đc cái Q9 ở rộng rãi thật, nhưng đồ ăn thì ko ngon bằng các Quận tt',
      say: 'Có, rất muốn chuyển mà lười quá, hu hu. Được cái quận chín ở rộng rãi thật, nhưng đồ ăn thì không ngon bằng các quận trung tâm.',
      react: {kind: 'khoc', text: 'HUHU', sfx: 'crying'},
    },
    {
      shot: 'shot-06-happyuglybee.jpg',
      voice: 'Mỹ Duyên',
      text: 'Mình chuyển từ Tân Định,Q1 xuống Vin nè, thật sự hài lòng thích hơn hồi ở nhà phố nhiều.',
      say: 'Mình chuyển từ Tân Định, quận một, xuống Vin nè. Thật sự hài lòng, thích hơn hồi ở nhà phố nhiều.',
      react: {kind: 'tim', text: 'MÊ VIN!', sfx: 'cheering'},
    },
    {
      shot: 'shot-07-tuan-quoc-nguyen.jpg',
      voice: 'Quốc Tuấn',
      text: 'Cứ nghĩ số tiền dư ra mỗi tháng bao nhiêu khi về q9 là ok hết',
      say: 'Cứ nghĩ số tiền dư ra mỗi tháng bao nhiêu khi về quận chín là ô kê hết.',
      react: {kind: 'tien', text: 'DƯ TIỀN!', sfx: 'quack'},
    },
    {
      shot: 'shot-08-nam-vo.jpg',
      voice: 'Adam bựa',
      text: 'bạn có thể ở biệt thự đơn lập tại Thảo Điền mà phải không, nếu vậy thì nên về quận 2 Còn nếu đang ở trọ cái phòng 15m2 giá 7trieu/tháng thì về Quận 9 sẽ vui vẻ hơn đấy',
      say: 'Bạn có thể ở biệt thự đơn lập tại Thảo Điền mà, phải không? Nếu vậy thì nên về quận hai. Còn nếu đang ở trọ cái phòng mười lăm mét vuông, giá bảy triệu một tháng, thì về quận chín sẽ vui vẻ hơn đấy.',
      react: {kind: 'nghi', text: 'CÓ LÝ…', sfx: 'boing', volume: 0.5},
    },
    {
      shot: 'shot-09-an-danh.jpg',
      voice: 'Kim Thanh',
      keep: true,
      text: 'Đúng nhe. Phải đánh đổi thôi',
      say: 'Đúng nhe. Phải đánh đổi thôi.',
      react: {kind: 'gat', text: 'CHUẨN!', sfx: 'aww'},
    },
    {
      shot: 'shot-10-vu-tru-nha-vin.jpg',
      text: 'Quận nào cũng kẹt xe thôi 😭😭',
      say: 'Quận nào cũng kẹt xe thôi!',
      react: {kind: 'khoc', text: 'KẸT XE!', sfx: 'violin'},
    },
  ],
  ask: {
    tag: 'TỚI LƯỢT BẠN',
    text: 'Còn bạn: **team Q2** hay **team Q9**? Bình luận cho Vũ Trụ Nhà Vin biết nha! 👇',
    say: 'Còn bạn, team quận hai hay là team quận chín? Bình luận cho Vũ Trụ Nhà Vin biết nha!',
  },
  // nhạc nền hài do kênh cung cấp (to hơn nhạc tin ~5 dB → hạ âm lượng)
  music: 'vin/music/comedy.mp3',
  musicVolume: 0.13,
  refs: ['Nhóm Facebook "Vũ trụ cư dân Vinhomes Grand Park" — bài đăng + bình luận do kênh chụp màn hình'],
};
