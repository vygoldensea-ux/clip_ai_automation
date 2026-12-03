import type {VinEpisode} from '../types';

/** Tập 1 — Mẹo nhỏ khi sống ở chung cư (mẹo phổ thông, không có số liệu cần dẫn nguồn) */
export const ep01: VinEpisode = {
  id: 'ep01',
  date: '03/12/2026',
  topic: {
    tag: 'CHỦ ĐỀ',
    text: 'Những **mẹo nhỏ khi sống ở chung cư** mà ai dọn về nhà mới cũng nên biết',
    say: 'Hôm nay mình nói về những mẹo nhỏ khi sống ở chung cư, mà ai dọn về nhà mới cũng nên biết.',
  },
  cards: [
    {
      tag: 'MẸO 01',
      text: 'Ngày nhận bàn giao nhớ mang theo cục sạc điện thoại. Cắm thử **từng ổ cắm**, mở hết vòi nước, xả thử bồn cầu. Chỗ nào lỗi thì **chụp ảnh gửi ban quản lý** ngay hôm đó.',
    },
    {
      tag: 'MẸO 02',
      text: 'Thoát sàn nhà tắm bốc mùi chưa chắc đã tắc đâu. Nhiều khi là **bẫy nước bị khô** do lâu không dùng, cứ đổ một gáo nước vào là đỡ ngay.',
    },
    {
      tag: 'MẸO 03',
      text: 'Mùa nồm đừng mở toang cửa cho thoáng nha, hơi ẩm vào còn đọng nước nhiều hơn. **Đóng kín cửa, bật điều hoà chế độ Dry** hoặc máy hút ẩm là nhà khô ráo hẳn.',
      say: 'Mùa nồm đừng mở toang cửa cho thoáng nha, hơi ẩm vào còn đọng nước nhiều hơn. Đóng kín cửa, bật điều hoà chế độ hút ẩm, hoặc máy hút ẩm là nhà khô ráo hẳn.',
    },
    {
      tag: 'MẸO 04',
      text: 'Đi vắng dài ngày thì **khoá van nước tổng** và ngắt aptomat bình nóng lạnh. Lỡ có rò rỉ cũng không ngập sang nhà hàng xóm tầng dưới.',
      say: 'Đi vắng dài ngày thì khoá van nước tổng, và ngắt áp tô mát bình nóng lạnh. Lỡ có rò rỉ cũng không ngập sang nhà hàng xóm tầng dưới.',
    },
    {
      tag: 'MẸO 05',
      text: 'Nhà có bé thì **đừng kê ghế, chậu cây sát lan can** ban công, bé có thể trèo lên được. Lắp thêm lưới an toàn cho yên tâm.',
    },
  ],
  ask: {
    tag: 'TỚI LƯỢT BẠN',
    text: 'Còn cư dân nhà Vin thì sao? Chia sẻ **mẹo nhỏ sống chung cư** của bạn ở phần bình luận nha! 👇',
    say: 'Còn cư dân nhà Vin thì sao? Chia sẻ mẹo nhỏ sống chung cư của bạn ở phần bình luận nha!',
  },
};
