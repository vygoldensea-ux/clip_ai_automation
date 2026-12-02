# Cách dẫn chuyện · hook · nhấn nhá — học từ "Why Perfect Railroads Don't Work" (Rick's Clips)

> Phân tích video mẫu 65 giây: lời thoại tách bằng Whisper, đo nhịp nói, khoảng nghỉ, cao độ, độ to từng từ.
> Mục tiêu: áp **cách kể**, không sao chép giọng hay nội dung của kênh gốc.

---

## 1. Số đo giọng mẫu

| Chỉ số | Rick's Clips | Ý nghĩa cho kênh mình |
|---|---|---|
| Lời nói phủ | **98%** thời lượng | Gần như không có khoảng lặng — người xem không có lúc để lướt đi |
| Tốc độ | 201 từ/phút (3,4 từ/giây) | Nhanh nhưng rõ; tiếng Việt tương đương ~4,5–5 âm tiết/giây |
| Nghỉ giữa câu | trung vị **0,26s**, dài nhất 0,4s | Nghỉ ngắn, đều — `vieneu-voice.py` mặc định 0,22s |
| Câu | trung vị **8 từ**, dài nhất 20 | Câu ngắn; câu dài chỉ dùng khi kể diễn biến liên tục |
| Biên độ cao độ | **12,7 nửa cung** (145–302 Hz) | Lên xuống rất nhiều = giọng kể có cảm xúc, không đọc đều đều |
| Đổi tốc độ | câu chậm nhất 1,5 từ/s ↔ nhanh nhất 5,6 từ/s | **Chậm** ở cú lật / câu chốt, **nhanh** ở đoạn liệt kê / dồn dập |

**Từ được nhấn mạnh nhất** (to + cao + kéo dài): con số (*39, two*), mức cược (*whole country's business*), xung đột (*wrecking*), đối lập (*other, perfect*), mốc thời gian (*summer*).
→ Trong kịch bản: con số, chữ "nhưng", tên đối thủ, mốc thời gian là chỗ cần nhấn.

## 2. Cấu trúc kể chuyện (timeline video mẫu)

| Giây | Nhịp | Câu mẫu | Công thức |
|---|---|---|---|
| 0–3 | **Hook nghịch lý** | "He saw gaps into a railroad every 39 feet." | Một hành động **kỳ lạ + con số cụ thể**, vào thẳng giữa chuyện, không chào hỏi |
| 3–11 | Bối cảnh + mức cược | "Two companies are racing… whoever finishes first gets the whole country's business." | Ai đấu với ai, **được/mất cái gì** |
| 11–19 | Nhân vật + phản diện | "His boss… his face goes purple." | Một người chịu áp lực, một người phản đối |
| 19–36 | Thất bại tạm thời | "The other company… finishes first." | Nhân vật **có vẻ đã sai** — khán giả tò mò vì sao |
| 36 | **Cú lật** | "Then summer comes, and something weird happens." | Câu chuyển ngắn, đọc **chậm** |
| 38–54 | Leo thang bằng số đo | "In May, a coin. By July, barely a sheet of paper." | Bằng chứng **cụ thể, đo được**, đọc nhanh dần |
| 54–65 | Cao trào + bỏ lửng | "…kicks sideways like a snake, right as a train rolls onto it." | Kết ngay đỉnh điểm; **không giải thích** (giãn nở nhiệt không được nhắc tên) → người xem tự hiểu, bình luận, xem lại |

Hình ảnh: phụ đề **từng từ một** to giữa màn hình, camera luôn chuyển động, mỗi cảnh ~2–4 giây.

## 3. Công thức áp cho kênh Vũ Trụ BĐS

1. **Câu đầu = nghịch lý có số** — không "Xin chào", không "Hôm nay mình nói về".
   *"Ronaldo vừa xây xong căn nhà đắt nhất Bồ Đào Nha. Nhưng vài tuần sau… anh muốn bán nó."*
2. **Trong 10 giây đầu nói rõ mức cược**: bao nhiêu tiền, ai được, ai mất.
3. **Mỗi câu ≤ 12 từ**; đoạn liệt kê viết thành nhiều câu cụt: *"Gara ba mươi xe. Hồ bơi trong nhà. Rạp phim riêng."*
4. **Luôn có một chữ "Nhưng"/"Rồi"** ở khoảng 50–70% clip: điểm lật.
5. **Bằng chứng = con số đo được**, không tính từ chung chung ("rất đắt" → "khoảng 35 triệu euro").
6. **Kết ở câu chốt / câu hỏi**, không tóm tắt lại; nối sang tập sau.
7. **Không bịa lời thoại cho người thật.** Rick dùng thoại vì là nhân vật hư cấu; với người nổi tiếng chỉ kể, hoặc trích nguyên văn có nguồn.

## 4. Đánh dấu nhấn nhá trong `script`

`scripts/vieneu-voice.py` đọc các dấu này (không đọc thành tiếng):

| Dấu | Tác dụng | Dùng cho |
|---|---|---|
| `[chậm]` | các câu sau đọc 0,86×, hạ giọng 0,4 nửa cung + nghỉ 0,4s | hook, cú lật, câu chốt |
| `[nhanh]` | các câu sau đọc 1,14×, nâng giọng 0,5 nửa cung + nghỉ 0,18s | liệt kê, dồn dập, bằng chứng |
| `?` / `!` cuối câu | tự lên giọng +1 / +0,6 nửa cung | câu hỏi kết, câu cảm thán |
| `[thường]` | trở lại 1,0× + nghỉ 0,22s | kể diễn biến |
| `//` hoặc `…` | ngắt 0,35s giữa câu | trước con số / vế bất ngờ |

Ví dụ (tập 1):
```
[chậm] Ronaldo vừa xây xong một trong những căn nhà đắt nhất Bồ Đào Nha. // Nhưng chỉ vài tuần sau, báo chí đưa tin… anh muốn bán nó.
[nhanh] Gara chứa khoảng ba mươi chiếc xe. Hồ bơi trong nhà. Hồ bơi ngoài trời. Phòng chiếu phim riêng.
[chậm] Rồi khi căn nhà gần xong, một vấn đề lộ ra.
```
Script in ra **mốc kết thúc từng câu** → điền `sec` của từng đoạn hình cho khớp.

## 5. Về giọng

Không clone giọng Rick (giọng người thật, tiếng Anh). Kênh dùng giọng VieNeu clone giọng dẫn tin (`voice-presets/bds-news-voice/`) và học **nhịp + nhấn nhá** từ video mẫu qua các dấu ở mục 4.
