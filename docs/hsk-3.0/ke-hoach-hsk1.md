# Kế hoạch: đưa HSK 1 về chuẩn HSK 3.0

Tài liệu đối chiếu: [tu-vung-hsk1.md](tu-vung-hsk1.md), chép từ sách 《新HSK教程 1》 (bản gốc ở `F:\HSK`).

## 1. Hiện trạng

| | Chuẩn HSK 3.0 (sách) | App hiện tại |
|---|---|---|
| Số bài HSK 1 | 15 | 12 |
| Từ vựng HSK 1 | 299 từ chuẩn, 8 từ vượt chuẩn, 12 tên riêng | 143 từ |
| Điểm ngữ pháp HSK 1 | 40 | 38, nhiều điểm thuộc HSK 2 cũ hoặc chưa có |

App đang theo khung HSK 2.0 cũ.
- **Có sẵn:** app có thẻ cho 193/299 từ HSK 1 mới.
  - 130 từ đã nằm ở phần HSK 1 của app.
  - 63 từ đang nằm ở phần HSK 2 cũ (起床, 手机, 知道, 可以, 漂亮, 电脑…). Nếu tính cả từ vượt chuẩn như 服务员, 机场, 药 thì là 66 từ.
- **Còn thiếu 106 từ.** 35 từ trong số đó đã xuất hiện trong câu nhưng chưa có thẻ từ.

## 2. Quyết định đề xuất (cần chủ dự án chốt)

1. **15 bài, khớp 1:1 với sách.** "Bài N trong app" có đúng bộ từ và điểm ngữ pháp của "Bài N trong sách".
   - Lợi ích: học viên học theo sách trên lớp hoặc tự học dùng app song song được, và nội dung bám đúng đề thi.
2. **3 chặng × 5 bài:**
   - Chặng 1 · Làm quen (bài 1–5)
   - Chặng 2 · Cuộc sống hằng ngày (bài 6–10)
   - Chặng 3 · Đi lại & kế hoạch (bài 11–15)
3. **Bài miễn phí:** giữ 3 bài HSK đầu (`FREE_HSK_LESSONS = 3`).
4. **Giữ nhân vật riêng của app:** Lan, Minh, cô Lý. Không dùng nhân vật của sách (李文, 王一飞, 白家月…).
5. **Khoá Pinyin giữ nguyên.** Sách dạy pinyin trong bài 1; app đã có khoá Pinyin riêng đứng trước.
6. **Làm trước khi ra mắt.** Đổi slug bài sẽ làm mất tiến độ cũ. Hiện mới có dữ liệu thử trên máy nên chấp nhận được.

## 3. Nguyên tắc nội dung

- **Lấy từ sách:**
  - danh sách từ và số bài;
  - danh sách điểm ngữ pháp;
  - chủ đề giao tiếp của từng bài.

  Đây là khung chương trình chuẩn, không phải phần sáng tác.
- **Tự viết toàn bộ:**
  - hội thoại;
  - câu ví dụ, giải thích, mẹo nhớ;
  - bài tập;
  - tên bài tiếng Việt.

  Không chép nguyên văn hội thoại, bài tập, tranh hay audio của sách.
- **Mỗi bài chỉ dùng từ đã học** đến bài đó, cộng tên riêng. Kiểm tra tự động bắt lỗi này (xem mục 5).
- **Dùng lại tối đa nội dung đang có:** nghĩa, âm Hán Việt, ghi chú, câu chuyện chữ Hán. `id` của từ là `w-<chữ Hán>`, nên chuyển từ sang bài khác vẫn giữ được thẻ ôn tập.

## 4. Phân bài

"Từ" ghi số từ dùng lại được / số từ phải viết mới. Ngữ pháp "cũ Lx" là điểm đang có ở bài x của app, chỉ cần sửa lại.

| Bài | Chủ đề | Từ | Ngữ pháp theo sách → nguồn |
|---|---|---|---|
| 1 | Chào hỏi, cảm ơn, tạm biệt | 12 (11/1) | Không có. Có thể thêm mẹo 你好 / 您好 / 你们好 |
| 2 | Hỏi tên, xin lỗi | 15 (13/2) | Trật tự câu → **mới** (gộp "phủ định với 不" cũ L2) |
| 3 | Quốc tịch, công việc | 18 (15/3) | 是 → cũ L2 · 的 → cũ L4 · 吗 → cũ L1 |
| 4 | Gia đình, số đếm, tuổi | 35 (32/3) | 有 → cũ L6 · số → cũ L5 · 呢 (1) → cũ L1 · lượng từ → cũ L6 |
| 5 | Ngày tháng, ngày nghỉ | 22 (13/9) | thời gian (1) → cũ L7 · câu vị ngữ danh từ → cũ L5 + L7 · 会 → cũ L12 |
| 6 | Số điện thoại, đi siêu thị | 20 (14/6) | 想 → cũ L9 · câu liên động → **mới** · 怎么 → cũ L11 |
| 7 | Giờ giấc, lịch làm việc | 24 (17/7) | giờ → cũ L8 · 吧 (1) → **mới** · vị trí trạng ngữ → cũ L7/L8 · 呢 (2) → **mới** (dựa trên 正在…呢 cũ L14) |
| 8 | Nơi làm việc, đồ vật trong phòng | 19 (8/11) | phương vị từ → cũ L11 · giới từ 在 → cũ L18 · 能 → cũ L22 |
| 9 | Trường học, sở thích | 20 (7/13) | câu tồn hiện (1) → **mới** · thứ tự thời gian – nơi chốn → **mới** · 第 → cũ L19 |
| 10 | Mua hoa quả, quần áo | 23 (13/10) | số tiền → cũ L10 · vị ngữ tính từ → cũ L1 · 怎么样 → cũ L12 |
| 11 | Học hành, sinh hoạt | 23 (12/11) | câu hỏi chính phản → **mới** · 在 / 正在 → cũ L14 · 要 → cũ L9 |
| 12 | Thời tiết, ốm đau | 22 (16/6) | câu không chủ – vị → **mới** · 了 (1) → cũ L17 · 太…了 → cũ L10 |
| 13 | Gọi đồ ăn uống | 17 (11/6) | 可以 → **mới** · động từ + 一下 → cũ L16 · hai tân ngữ → cũ L18 |
| 14 | Xem phim, trường lớp | 23 (6/17) | 了 (2) → cũ L17 · từ ly hợp → **mới** · 都 → cũ L4 |
| 15 | Đón người ở sân bay | 14 (8/6) | câu ghép 还 / 也 → **mới** (dựa trên "vị trí của 也" cũ L1) |

Tổng cộng có khoảng 106 thẻ từ mới và 11 điểm ngữ pháp mới. Khoảng 29 điểm ngữ pháp dùng lại được nhưng phải sửa. Mỗi bài viết mới 2–3 hội thoại, chữ Hán và bài sắp xếp câu.

**Từ của HSK 1 cũ không thuộc HSK 1 mới:**
- **Chuyển sang HSK 2:** 姓, 生日, 前面, 后面.
- **Tách:** 火车站 thành 火车 (HSK 1) và 站 (HSK 2).
- **Gộp:** 客气 vào 不客气; 吃饭 và 多大 chuyển thành câu ví dụ hoặc ghi chú.
- **Giữ làm tên riêng:** 中国, 越南, 汉语, 北京, 汉字. Riêng 越南 giữ vì có ích cho người Việt.

## 5. Thay đổi kỹ thuật

1. **Dữ liệu chuẩn:**
   - Lưu bảng từ HSK 1 (từ → bài) dạng máy đọc được, ví dụ `scripts/data/hsk3-hsk1.json`.
   - `content:check` báo lỗi khi một từ chuẩn không có thẻ ở đúng bài.
   - `content:check` cảnh báo khi bài HSK 1 có từ nằm ngoài danh sách, trừ tên riêng.
2. **Kiểm tra "chữ chưa học" cho bài học**, giống truyện đọc. Hội thoại, ví dụ và câu ngữ pháp chỉ được dùng chữ đã học đến bài đó.
3. **File nội dung:** thay `hsk1-part1.ts` và `hsk1-part2.ts` bằng 3 file, mỗi file 5 bài.
   - Slug mới `bai-1-…` đến `bai-15-…`.
   - HSK 2 cũ đánh số lại thành bài 16–27 cho tới khi làm lại HSK 2.
4. **`src/content/index.ts`:** đổi thành 3 chặng HSK 1, mỗi chặng 5 bài.
5. **HSK 2 cũ:**
   - Gỡ 66 từ đã chuyển sang HSK 1 (63 từ chuẩn và 3 từ vượt chuẩn). Kiểm tra trùng `id` sẽ bắt từ còn sót.
   - Nhận về 姓, 生日, 前面, 后面.
   - Vài bài sẽ mỏng đi; chấp nhận tạm cho tới đợt làm HSK 2.
6. **Cập nhật theo:**
   - `afterLesson` của truyện, rồi kiểm tra lại từ của truyện;
   - câu "khoảng 150 từ" ở trang chủ và lời tổng kết cuối HSK 1;
   - README;
   - các test có nhắc tên slug.
7. **Tự cập nhật, không phải sửa:**
   - đề thi thử HSK 1 (lấy từ của các bài HSK 1, nên tự có 300 từ);
   - bài kiểm tra cuối chặng;
   - sổ từ, luyện nhanh;
   - sitemap.

## 6. Các đợt làm

Sau mỗi đợt đều chạy `content:check`, `npm test`, `typecheck`, `lint`, `build` và mở thử trên máy.

| Đợt | Việc | Trạng thái |
|---|---|---|
| 0 | Dữ liệu chuẩn + kiểm tra độ phủ trong `content:check` (mục 5.1, 5.2), để đo được tiến độ | Xong |
| 1 | Bài 1–5 (Chặng 1) | Xong |
| 2 | Bài 6–10 (Chặng 2) | Xong |
| 3 | Bài 11–15 (Chặng 3). Đưa lại thẻ 弟弟, 卖, 这个, 都, 汉语, 北京 | Xong: 299/299 từ chuẩn có thẻ đúng bài |
| 4 | Dọn HSK 2 cũ, truyện, trang chủ, README; kiểm tra toàn bộ rồi commit | Xong cùng HSK 2: bài cũ đã xoá, truyện 1–6 đặt sau bài mới. |

Thẻ của bài cũ không còn trong khoá học: 客气, 帮助 (HSK 3 bài 1–2), 菜单, 宾馆, 欢迎 (bài 2, 4), 西瓜 (bài 7), 同事 (bài 11), 报纸 (bài 14), 回答 (bài 17) sẽ có lại khi viết HSK 3, giữ nguyên mã `w-<chữ>` nên thẻ ôn tập cũ dùng lại được. Ngoài chuẩn 3.0, không làm lại: 多大, 吃饭, 火车站, 踢足球, 打篮球, 唱歌, 公共汽车, 红, 白, 黑, 上海, 第一, 羊肉, 铅笔, 出, 男人, 女人 (phần lớn học qua từ khác: 红色, 公交车, 踢 + 足球…).

## 7. Rủi ro và lưu ý

- **Bài 4 có 35 từ** (phần lớn là số đếm), phần Từ vựng sẽ dài. Cân nhắc chia từ theo từng hội thoại.
- **Bài 1 không có điểm ngữ pháp.** Cần kiểm tra trình học bài chạy đúng khi danh sách ngữ pháp rỗng, hoặc thêm một mẹo nhỏ.
- **Bảng từ được chép tay từ bản scan.** Khi viết từng bài nên mở lại trang sách để đối chiếu.
- **Nội dung do máy soạn.** Cần người giỏi tiếng Trung duyệt trước khi bán.

## 8. Ngoài phạm vi (làm sau)

- **Đề thi thử HSK 1 theo dạng mới:**
  - Nghe 4 phần × 5 câu, Đọc 4 phần × 5 câu.
  - Đáp án bằng tiếng Trung có pinyin, nhiều câu dùng tranh.
- **HSK 2 theo chuẩn mới:** 15 bài, khoảng 200 từ, 45 điểm ngữ pháp. Đề thi thêm phần Viết. Xem [tu-vung-hsk2.md](tu-vung-hsk2.md).
- **HSK 3:** 18 bài, thêm 500 từ. Lộ trình chung: [lo-trinh.md](lo-trinh.md).
