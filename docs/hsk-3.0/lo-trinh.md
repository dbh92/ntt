# Lộ trình nội dung HSK 1 → HSK 3 (chuẩn HSK 3.0)

Tài liệu đối chiếu (chép từ bộ 《新HSK教程》, bản gốc ở `F:\HSK`):
[tu-vung-hsk1.md](tu-vung-hsk1.md), [tu-vung-hsk2.md](tu-vung-hsk2.md), [tu-vung-hsk3.md](tu-vung-hsk3.md).
Kế hoạch chi tiết của HSK 1: [ke-hoach-hsk1.md](ke-hoach-hsk1.md).

## 1. Quy mô

| Cấp | Số bài (sách) | Từ chuẩn (bảng từ) | Từ vượt chuẩn | Điểm ngữ pháp | Chặng trong app |
|---|---|---|---|---|---|
| HSK 1 | 15 | 299 | 8 | 40 | 3 chặng × 5 bài |
| HSK 2 | 15 | 196 | 10 | 45 | 3 chặng × 5 bài |
| HSK 3 | 18 | 457 | 22 | 63 | 3 chặng × 6 bài |
| **Cộng** | **48** | **952** | | **148** | 9 chặng |

- Mỗi bài HSK 3 có 20–28 từ mới, nhiều hơn HSK 1–2 (trung bình 13–20). Ngữ pháp HSK 3 phần lớn là câu ghép
  (如果……就……, 不但……而且……, 只有……才……), câu chữ 把, câu bị động 被, bổ ngữ khả năng và bổ ngữ xu hướng nghĩa mở rộng.
- Bảng từ sách HSK 3 có 457 từ chuẩn, ít hơn con số 500 của chuẩn. Phần chênh có lẽ là từ đã dạy sớm ở sách 1–2
  (dạng vượt chuẩn) hoặc nghĩa mới của từ cũ. Có 23 từ xuất hiện ở cả bảng HSK 3 lẫn HSK 1/2
  (还 huán, 只 zhǐ, 长 zhǎng, 会, 点…): ở HSK 3 đó là nghĩa mới, cần thẻ riêng hoặc bổ sung nghĩa vào thẻ cũ.
- App hiện chỉ có thẻ cho 16/457 từ HSK 3 (rải rác trong HSK 2 cũ).

## 2. Thứ tự làm

Phải làm tuần tự **HSK 1 → HSK 2 → HSK 3**. Kiểm tra tự động (`content:check`) cộng dồn chữ đã học theo đúng thứ tự
lộ trình, nên hội thoại HSK 3 chỉ viết được khi HSK 1–2 đã đúng chuẩn.

| Giai đoạn | Nội dung | Số bài mới |
|---|---|---|
| A. HSK 1 | **Xong** (15 bài, 299/299 từ chuẩn). Bài cũ đã xoá | 15 |
| B. HSK 2 | Viết lại 15 bài theo sách HSK 2 (`hsk2-chang-*.ts`, số 16–30 trên lộ trình), tái dùng thẻ từ HSK 2 cũ khi khớp; bỏ hẳn bài cũ. **Xong** (15 bài, đủ từ chuẩn); bài HSK 2 cũ đã xoá. Thẻ nghĩa thứ hai của một chữ dùng mã riêng: 过 guò `w-过-qua`, 点 (gọi món) `w-点-goi-mon`. Thẻ 过 (guo, trợ từ) ở bài 4 giữ mã `w-过` | 15 |
| C. HSK 3 | 18 bài mới, chia 3 chặng × 6 bài (`hsk3-chang-*.ts`, số 31–48 trên lộ trình). Bài 1–6 (Chặng 7) **xong**, bài 7–12 (Chặng 8) **xong**, bài 13–18 (Chặng 9) **xong**: đủ 435/435 từ chuẩn, mỗi chặng có một truyện (Truyện 7, 8, 9). Nghĩa mới của chữ đã học dùng mã riêng: 长 zhǎng `w-长-zhang`, 只 zhǐ `w-只-chi`, 还 huán `w-还-huan`, 干 gàn `w-干-gan`, 得 děi `w-得-dei`, 回 (lượng từ) `w-回-luong-tu`, 为 wèi `w-为-wei`, 把 (lượng từ) `w-把-luong-tu`, 张 (mở ra) `w-张-mo`; `content:check` chấp nhận các âm đọc phụ mà chuẩn liệt kê (`sense`). Đã có thành tích “Tốt nghiệp HSK 3” | 18 |
| D. Thi thử | **Xong**: đề dạng mới cho cả 3 cấp, có phần Viết ở HSK 2 và HSK 3 (xem mục 4) | — |

Mỗi bài HSK 3 dày gấp rưỡi bài HSK 1, nên một đợt HSK 3 nên là 3 bài thay vì 5.

## 3. Việc kỹ thuật cho HSK 3

- **Dữ liệu chuẩn:** đã có cấp 3 trong `scripts/data/hsk3.ts`; `content:check` đã nhận `hsk3: { level: 3, lesson }`.
- **File nội dung:** `src/content/hsk3-chang-*.ts`, mỗi file một chặng 6 bài, gắn `hsk3: { level: 3, lesson: N }`.
- **Lộ trình (`index.ts`):** thêm 3 chặng nhãn `HSK 3`; `levelLessons` nhận thêm `"hsk3"`.
- **Gói:** HSK 3 nằm chung gói Premium hiện tại (chủ dự án chốt ngày 20/12/2026). Quy tắc miễn phí (`number <= FREE_HSK_LESSONS`) chỉ mở 3 bài đầu HSK 1, nên mọi bài HSK 3 là Premium; khi HSK 3 có bài, sửa câu quyền lợi gói trong `src/config/site.ts` (đang ghi "HSK 1 & HSK 2").
- **Trang giới thiệu, bảng giá (`src/config/site.ts`), README:** đang ghi "HSK 1 – HSK 2"; sửa khi HSK 3 có bài.
- **Truyện đọc:** thêm 1 truyện mỗi chặng như HSK 1–2.
- **Từ nhiều nghĩa** (还, 只, 长, 为…): quyết định cách làm thẻ trước khi viết HSK 3. Id thẻ đang là `w-<chữ Hán>`,
  nên nghĩa mới của cùng một chữ cần id khác (ví dụ `w-还-huan`) để không ghi đè thẻ ôn tập cũ.

## 4. Thi thử theo dạng đề mới

Cấu trúc lấy từ đề mẫu (模拟试卷) cuối sách bài tập mỗi cấp. App làm theo đúng số phần, số câu và thời gian (`src/lib/mock-exam.ts`, `EXAMS`).

| Cấp | Đề mẫu trong sách | Thời gian (Nghe + Đọc + Viết) |
|---|---|---|
| HSK 1 | 40 câu. Nghe: chọn tranh 5, chọn câu trả lời 5, nối hội thoại với tranh 5, nghe câu + câu hỏi 5. Đọc: nối câu với tranh 5, nối hỏi – đáp 5, điền từ 5, đọc câu + câu hỏi 5 | 12 + 20 phút |
| HSK 2 | 60 câu. Nghe: chọn tranh 5, nối hội thoại với tranh 10, hội thoại + câu hỏi 10. Đọc: nối câu với tranh 5, điền từ 5, nối hỏi – đáp 10, đọc đoạn + câu hỏi 5. Viết: điền bộ kiện cho chữ 5, viết chữ theo pinyin 5 | 17 + 25 + 10 phút |
| HSK 3 | 70 câu. Nghe: nối hội thoại với tranh 10, hội thoại ngắn + câu hỏi 10, đoạn dài + câu hỏi 10. Đọc: nối câu 10, điền từ 10, đọc đoạn + câu hỏi 10. Viết: viết chữ theo pinyin 5, nhìn tranh đặt câu với từ cho sẵn 5 | 23 + 30 + 20 phút |

Dạng thay thế trong app (chưa có tranh riêng; không dùng tranh của sách):

- Chọn tranh, nối với tranh → chọn nghĩa tiếng Việt của từ / câu.
- Câu hỏi về nội dung bài nghe → chọn từ được nhắc đến (phương án nhiễu cùng từ loại, không có trong bài nghe).
- Đọc đoạn + câu hỏi → chọn nội dung (bản dịch) đúng của đoạn hội thoại.
- Nối hỏi – đáp → mỗi câu 3 phương án, không dùng chung một bảng A–F (tránh hai đáp án cùng hợp).
- Điền bộ kiện (HSK 2) → chọn chữ còn thiếu trong từ, phương án nhiễu ưu tiên chữ đồng âm.
- Viết chữ theo pinyin → viết trên màn hình theo thứ tự nét (hanzi-writer), không chữ mờ; sai quá 3 nét tính là sai.
- Nhìn tranh đặt câu (HSK 3) → sắp xếp các mảnh thành câu (lấy từ phần Sắp xếp câu của bài).

Sách không ghi cách chấm đề mới: app quy mỗi phần về 100 điểm, đạt từ 60% tổng (120/200 cho HSK 1, 180/300 cho HSK 2 và 3), như cách chấm HSK trước đây.

## 5. Nguyên tắc nội dung (áp dụng cho cả 3 cấp)

- Chỉ lấy từ sách: danh sách từ, số bài, điểm ngữ pháp, chủ đề. Tự viết hội thoại, ví dụ, bài tập, truyện.
- Giữ nhân vật của app (Lan, Minh, cô Lý), không dùng nhân vật của sách.
- Nội dung do máy soạn cần người giỏi tiếng Trung duyệt trước khi bán.
