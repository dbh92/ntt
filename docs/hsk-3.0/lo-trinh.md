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
| C. HSK 3 | 18 bài mới, chia 3 chặng × 6 bài (`hsk3-chang-*.ts`, số 31–48 trên lộ trình). Bài 1–6 (Chặng 7) **xong**, bài 7–12 (Chặng 8) **xong**, bài 13–18 (Chặng 9) **xong**: đủ 435/435 từ chuẩn, mỗi chặng có một truyện (Truyện 7, 8, 9). Nghĩa mới của chữ đã học dùng mã riêng: 长 zhǎng `w-长-zhang`, 只 zhǐ `w-只-chi`, 还 huán `w-还-huan`, 干 gàn `w-干-gan`, 得 děi `w-得-dei`, 回 (lượng từ) `w-回-luong-tu`, 为 wèi `w-为-wei`, 把 (lượng từ) `w-把-luong-tu`, 张 (mở ra) `w-张-mo`; `content:check` chấp nhận các âm đọc phụ mà chuẩn liệt kê (`sense`). Đã có thành tích “Tốt nghiệp HSK 3” và đề thi thử HSK 3 dạng cũ (Nghe 35 + Đọc 25, chưa có 10 câu Viết) | 18 |
| D. Thi thử | Đề dạng mới cho từng cấp (xem mục 4), gồm phần Viết của HSK 2 và HSK 3 | — |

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

| Cấp | Đề mới (theo sách) | App hiện tại |
|---|---|---|
| HSK 1 | 40 câu: Nghe 4 phần × 5, Đọc 4 phần × 5; nhiều câu dùng tranh | 40 câu, mỗi kỹ năng 3 phần, không tranh |
| HSK 2 | 60 câu: Nghe 25, Đọc 25, **Viết 10** | Nghe 35 + Đọc 25, không có Viết |
| HSK 3 | 70 câu (đề mẫu cuối sách bài tập HSK 3): Nghe câu 1–35, Đọc 36–60, **Viết 61–70** (viết chữ theo pinyin; nhìn tranh đặt câu với từ cho sẵn) | Chưa có |

Cách chia phần trong Nghe và Đọc HSK 3 mới xem lướt, cần đối chiếu kỹ khi làm đề.

Làm sau khi xong nội dung từng cấp. Câu hỏi dùng tranh cần bộ tranh minh hoạ riêng (không dùng tranh của sách).

## 5. Nguyên tắc nội dung (áp dụng cho cả 3 cấp)

- Chỉ lấy từ sách: danh sách từ, số bài, điểm ngữ pháp, chủ đề. Tự viết hội thoại, ví dụ, bài tập, truyện.
- Giữ nhân vật của app (Lan, Minh, cô Lý), không dùng nhân vật của sách.
- Nội dung do máy soạn cần người giỏi tiếng Trung duyệt trước khi bán.
