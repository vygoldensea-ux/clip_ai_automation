import type {VinEpisode} from '../types';

/**
 * Tập 3 — Nuôi chó thả rông trong khu dân cư: khó chịu hay khó tính?
 * Ảnh chụp màn hình do kênh cung cấp (nhóm "Vũ trụ cư dân Vinhomes Grand Park"), giữ nguyên ảnh, mỗi bình luận 1 file.
 * Bình luận Hoàng_bao có 2 bản (đứng riêng + trả lời Dann Sann) → chỉ dùng bản trả lời để giữ ngữ cảnh.
 */
export const ep03: VinEpisode = {
  id: 'ep03',
  date: '05/12/2026',
  topic: {
    shot: 'shot-00-cau-hoi.jpg',
    tag: 'NÓI THẬT',
    text: 'Nói thật chứ mình rất khó chịu với kiểu nuôi chó mà cứ thả rông trong khu dân cư. Chó chạy lung tung, gặp ai cũng sủa, rồi ị bậy, tè bậy ở hành lang, thang máy, công viên mà chủ cũng chẳng buồn dọn. Mình không hiểu sao có người lại xem những chuyện đó là bình thường. Thích nuôi thú cưng là quyền của mỗi người, nhưng đừng bắt những người xung quanh phải chịu đựng sự thiếu ý thức của mình chứ. Không biết mọi người có gặp tình trạng này không? Hay do mình khó tính quá :))?',
    say: 'Nói thật chứ mình rất khó chịu với kiểu nuôi chó mà cứ thả rông trong khu dân cư. Chó chạy lung tung, gặp ai cũng sủa, rồi ị bậy, tè bậy ở hành lang, thang máy, công viên, mà chủ cũng chẳng buồn dọn. Mình không hiểu sao có người lại xem những chuyện đó là bình thường. Thích nuôi thú cưng là quyền của mỗi người, nhưng đừng bắt những người xung quanh phải chịu đựng sự thiếu ý thức của mình chứ. Không biết mọi người có gặp tình trạng này không? Hay do mình khó tính quá?',
  },
  cards: [
    {
      shot: 'shot-01-thanh-tam.jpg',
      text: 'Bức minh',
      say: 'Bực mình!',
    },
    {
      shot: 'shot-02-softreindeer.jpg',
      text: 'Nuôi chó thì bênh chó, nhưng ai dọn hậu quả thì không thấy lên tiếng :))',
      say: 'Nuôi chó thì bênh chó, nhưng ai dọn hậu quả thì không thấy lên tiếng.',
    },
    {
      shot: 'shot-03-phuong-dien.jpg',
      text: 'Ủa chung cư cho phép nuôi thú cưng mà, ai thiếu ý thức thì nói người đó chứ mắc gì đánh đồng hết những người nuôi chó vậy :))',
      say: 'Ủa, chung cư cho phép nuôi thú cưng mà. Ai thiếu ý thức thì nói người đó, chứ mắc gì đánh đồng hết những người nuôi chó vậy?',
    },
    {
      shot: 'shot-04-dann-sann.jpg',
      text: 'Mình có nuôi mèo mỗi tháng cũng tốn 500 tới 1tr cho cát vs dịch vụ vệ sinh nhắm nuôi được thì phải có ý thức chăm sóc nó chứ để ảnh hưởng người khác vậy không thấy kì à trời — Dann Sann Đồng ý vụ dọn vệ sinh chứ còn vụ chó sủa thì hơi khó nha, chứ giờ bắt nó học cách giao tiếp bằng ngôn ngữ cơ thể hả :))',
      say: 'Mình có nuôi mèo, mỗi tháng cũng tốn năm trăm tới một triệu cho cát với dịch vụ vệ sinh. Nhắm nuôi được thì phải có ý thức chăm sóc nó, chứ để ảnh hưởng người khác vậy không thấy kì à trời. // Đồng ý vụ dọn vệ sinh, chứ còn vụ chó sủa thì hơi khó nha. Chứ giờ bắt nó học cách giao tiếp bằng ngôn ngữ cơ thể hả?',
    },
  ],
  ask: {
    tag: 'TỚI LƯỢT BẠN',
    text: 'Còn bạn đứng về phía nào? **Khó chịu thật** hay **khó tính quá**? Bình luận cho Vũ Trụ Nhà Vin biết nha! 👇',
    say: 'Còn bạn đứng về phía nào? Khó chịu thật, hay là khó tính quá? Bình luận cho Vũ Trụ Nhà Vin biết nha!',
  },
};
