# Nghiền Tiếng Trung

Web học tiếng Trung sơ cấp (Pinyin + HSK 1) dành cho người Việt, có gói miễn phí và Premium.

## Chạy trên máy

```bash
npm install      # lần đầu
npm run dev      # mở http://localhost:3000
```

Không cần cài PostgreSQL. Khi chưa có `DATABASE_URL`, web dùng **PGlite** (PostgreSQL chạy ngay trong Node), dữ liệu nằm ở thư mục `.data/pglite`. Xoá thư mục này (khi đã tắt `npm run dev`) là có cơ sở dữ liệu trống.

### Tài khoản quản trị

- Đăng nhập `admin@nghientiengtrung.local` / `matkhau123` rồi vào **/admin**.
- Ai có email nằm trong `ADMIN_EMAILS` (file `.env.local`, cách nhau dấu phẩy) đều là quản trị viên. Muốn dùng email của bạn: thêm vào `ADMIN_EMAILS`, đăng ký tài khoản với email đó.
- Đổi mật khẩu tài khoản mẫu, hoặc xoá nó khỏi `ADMIN_EMAILS`, trước khi đưa web lên mạng.

## Vận hành

| Việc | Làm ở đâu |
|---|---|
| Duyệt đơn chuyển khoản | /admin → đối chiếu mã đơn (NTT…) trong sao kê → **Duyệt** |
| Cấp hoặc thu hồi Premium thủ công | /admin → bảng Học viên → chọn gói |
| Xem chi tiết một học viên (học đến đâu, đang dừng ở phần nào, từ hay quên, lịch sử đơn) để hỗ trợ khi họ hỏi | /admin → ô **Tìm học viên** (tên hoặc email) → bấm vào tên |
| Xem thống kê: người học mỗi ngày, phễu từ đăng ký đến trả phí, bài hay bỏ dở, từ hay quên | /admin/thong-ke (tab **Thống kê**). Bài có từ 3 người bắt đầu mà dưới 60% học xong được gắn nhãn **Cần xem lại** |
| Hiện mã QR ngân hàng thật | Điền `BANK_ID` (ví dụ `VCB`, `MB`, `TCB`), `BANK_ACCOUNT_NO`, `BANK_ACCOUNT_NAME` trong `.env.local`, rồi chạy lại `npm run dev` |
| Đổi giá, quyền lợi gói | `src/config/site.ts` |
| Đổi số bài HSK miễn phí | `FREE_HSK_LESSONS` trong `src/content/index.ts` |
| Đăng nhập bằng Google | Điền `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (nút Google tự hiện) |
| Gửi email thật (đặt lại mật khẩu, báo Premium) | Đăng ký Resend, điền `RESEND_API_KEY` và `EMAIL_FROM`. Khi chưa điền, nội dung email (kèm link) được in ra cửa sổ chạy `npm run dev` |
| Điều khoản sử dụng, Chính sách bảo mật | /dieu-khoan, /chinh-sach-bao-mat. Điền tên người vận hành và email liên hệ trong `legal` ở `src/config/site.ts` (khi còn thiếu, hai trang hiện ô nhắc màu vàng). Số giờ kích hoạt, điều kiện hoàn tiền, số ngày báo trước khi ngừng dịch vụ, số ngày xoá dữ liệu cũng sửa ở đó. Nội dung chữ nằm ở `src/app/(site)/dieu-khoan/page.tsx` và `chinh-sach-bao-mat/page.tsx` |
| Đưa lên tên miền thật | Đặt `SITE_URL` và `BETTER_AUTH_URL` là địa chỉ web, ví dụ `https://ten-mien.vn` |

## Email nhắc học

- **Ai nhận:** học viên hôm qua có học mà hôm nay chưa học. Mỗi người tối đa 1 email mỗi ngày. Email có số thẻ cần ôn và nút vào học.
- **Tắt:** học viên tắt trong **Tài khoản → Email nhắc học**, bằng link cuối email, hoặc bằng nút "Huỷ đăng ký" của Gmail (đã có header `List-Unsubscribe`).
- **Gửi thử:** /admin → ô **Email nhắc học** → **Gửi nhắc học ngay**. Khi chưa có `RESEND_API_KEY`, nội dung email được in ra cửa sổ chạy `npm run dev`.
- **Gửi tự động mỗi tối khi đưa lên mạng:**
  1. Đặt `CRON_SECRET` (chuỗi bí mật dài bất kỳ) trong biến môi trường.
  2. Cài lịch gọi `GET /api/cron/nhac-hoc` mỗi ngày lúc khoảng 19 giờ tối giờ Việt Nam (12:00 UTC), kèm header `Authorization: Bearer <CRON_SECRET>`.
     - **Vercel:** thêm vào `vercel.json`: `{ "crons": [{ "path": "/api/cron/nhac-hoc", "schedule": "0 12 * * *" }] }`. Vercel tự gửi header khi đã đặt `CRON_SECRET`.
     - **VPS:** thêm dòng crontab `0 19 * * * curl -s -H "Authorization: Bearer <CRON_SECRET>" https://<tên-miền>/api/cron/nhac-hoc` (máy chủ đặt giờ Việt Nam).
  - Gọi nhiều lần trong ngày cũng không gửi trùng.

## Cài như ứng dụng trên điện thoại

Web có sẵn manifest và biểu tượng app. Trên điện thoại: Chrome → menu ⋮ → **Thêm vào màn hình chính**; Safari (iPhone) → nút Chia sẻ → **Thêm vào MH chính**. App mở toàn màn hình, vào thẳng trang Lộ trình. Tính năng này cần web chạy trên HTTPS, nên chỉ thử được khi đã đưa lên mạng (hoặc trên chính máy tính qua localhost).

## Học offline

- Trang **Lộ trình** có thẻ **Học offline** → **Tải về máy**: lưu mọi bài học viên đã mở khoá, truyện đọc, bài kiểm tra chặng, các trang ôn luyện (Ôn tập, Luyện tập, Nghe chép, Luyện thanh, Bảng pinyin, Sổ từ vựng, Luyện viết, Tiến độ) và dữ liệu nét chữ. Trang nào đã mở khi có mạng cũng tự được lưu.
- Mất mạng: bài đã lưu vẫn mở và học được. Kết quả học (bước bài, ôn thẻ, luyện tập, kiểm tra) được ghi tạm trên máy kèm thời điểm học, rồi tự gửi lên khi có mạng lại, nên chuỗi ngày vẫn tính đúng (chấp nhận kết quả trong 3 ngày). Góc dưới màn hình có nhãn "Đang offline · N kết quả sẽ lưu khi có mạng".
- Trang chưa lưu → hiện trang **/offline** với danh sách bài đã có trên máy.
- Không lưu: trang quản trị, tài khoản, thanh toán, đăng nhập. Đăng xuất hoặc đăng nhập tài khoản khác thì trang đã lưu bị xoá.
- Âm thanh dùng giọng đọc của máy nên vẫn đọc được khi offline nếu máy có sẵn giọng tiếng Trung (giọng "Online" của Edge cần mạng).
- **Chỉ chạy ở bản build** (`npm run build` rồi `npm start`), vì service worker (`public/sw.js`) bị tắt khi chạy `npm run dev` để không giữ file cũ. Khi đổi cách lưu trong `public/sw.js`, tăng `VERSION` ở đầu file.

## Nội dung bài học

Bài học là file TypeScript trong `src/content/`:

- `pinyin-course.ts`: 4 bài Pinyin.
- `hsk1-chang-1.ts`, `hsk1-chang-2.ts`, `hsk1-chang-3.ts`: 15 bài HSK 1 theo chuẩn HSK 3.0 (Chặng 1–3, mỗi chặng 5 bài). Bài số N khớp bài N của giáo trình 《新HSK教程 1》 và có trường `hsk3`.
- `hsk2-chang-1.ts`, `hsk2-chang-2.ts`, `hsk2-chang-3.ts`: 15 bài HSK 2 theo chuẩn HSK 3.0 (Chặng 4–6, số 16–30 trên lộ trình), khớp bài 1–15 của 《新HSK教程 2》.
- `hsk3-chang-1.ts`: HSK 3 theo chuẩn HSK 3.0, Chặng 7 (bài 1–6 của 《新HSK教程 3》, số 31–36 trên lộ trình). HSK 3 có 18 bài, mỗi chặng 6 bài.
- `hsk3-chang-2.ts`: HSK 3, Chặng 8 (bài 7–12 của 《新HSK教程 3》, số 37–42 trên lộ trình).
- `hsk3-chang-3.ts`: HSK 3, Chặng 9 (đang viết: bài 13–15 của 《新HSK教程 3》, số 43–45 trên lộ trình).
- Một chữ có nghĩa thứ hai thì thẻ thứ hai đặt mã riêng (`{ ...w(...), id: "w-过-qua" }`) để không trùng thẻ ôn tập.
- Bài HSK 1–2 cũ (chuẩn HSK 2.0, `hsk1-part*.ts`, `hsk2-part*.ts`) đã xoá; cần tham khảo thì lấy từ git (commit `5f533e1`).

Kế hoạch và danh sách từ chuẩn nằm ở `docs/hsk-3.0/` (`lo-trinh.md` là lộ trình HSK 1 → 3). Với bài có trường `hsk3`, `npm run content:check` đòi đủ thẻ cho từ chuẩn của bài và báo lỗi khi câu dùng chữ chưa học.

Thêm chặng mới: soạn bài theo mẫu có sẵn, rồi khai báo trong `units` ở `src/content/index.ts` (có `level` để hiện nhãn cấp độ trên lộ trình).

Mỗi chặng (`units` trong `src/content/index.ts`) có một **bài kiểm tra cuối chặng** 20 câu, tự sinh từ từ vựng và hội thoại của các bài trong chặng; đạt từ 80% (`PASS_SCORE` trong `src/lib/quiz.ts`) thì được huy hiệu trên lộ trình. Chặng có bài Premium thì chỉ tài khoản Premium mới làm được bài kiểm tra. **Sổ từ vựng** (`/tu-vung`) và **Luyện tập nhanh** (`/luyen-tap`, 10 câu từ các từ đã học, ưu tiên từ hay quên) tự lấy từ trong bài, không cần khai báo thêm. **Nghe chép** (`/nghe-chep`) đọc từ đã học và câu hội thoại ngắn (tối đa 7 âm tiết) của các bài đã học phần Hội thoại; học viên gõ pinyin bằng số thanh (`ni3 hao3`) hoặc có dấu. Cách chấm nằm ở `src/lib/dictation.ts`: chấp nhận biến điệu thanh 3 và 不/一, không tính lỗi thanh nhẹ. **Luyện tai thanh điệu** (`/luyen-thanh`, mở cho cả khách) có 2 cấp: nghe một âm tiết chọn thanh (dùng 77 âm tiết có đủ 4 chữ thông dụng trong bảng pinyin), và nghe từ hai âm tiết chọn cặp thanh (từ HSK 1 – HSK 2, bỏ từ có thanh nhẹ, 3+3, 不, 一). Thống kê nhầm lẫn lưu trên trình duyệt của học viên; thanh hay nhầm được hỏi nhiều hơn. Mẹo phân biệt từng cặp thanh nằm ở `src/lib/tone-drill.ts`. Danh sách thành tích trên trang Tiến độ (17 thành tích, gồm 3 thành tích luyện nghe: *Thính tai*, *Tai chuẩn*, *Chép chuẩn*, và *Ham đọc* khi đọc xong 3 truyện) nằm ở `src/lib/achievements.ts`.

### Truyện đọc ngắn

`src/content/stories.ts`: mỗi chặng HSK một truyện, hiện trên lộ trình ngay sau bài ghi ở `afterLesson` và ở trang **/truyen**. Truyện miễn phí khi bài đó miễn phí (hiện Truyện 1, sau Bài 3), còn lại cần Premium.

- **Chỉ dùng từ đã học:** máy tự tách từ trong câu theo từ vựng của các bài đến `afterLesson`. Tên riêng và từ chưa học phải khai báo trong `glossary` (hiện ở mục "Từ mới trong truyện"). `npm run content:check` báo lỗi nếu truyện có chữ nằm ngoài phạm vi đó, ví dụ 天 đứng một mình (chỉ có trong 今天, 天气…).
- **Máy tách từ sai:** chèn dấu `|` vào câu chữ Hán để ép ranh giới, ví dụ `"中|国人"`. Dấu này không hiện ra.
- Học viên đọc với pinyin trên từng từ, bấm từ để xem nghĩa, nghe cả truyện, rồi trả lời câu hỏi đọc hiểu (`questions`, `answer` là vị trí đáp án đúng, máy tự xáo). Đọc xong lần đầu +15 XP, đọc lại +5 XP, mỗi câu đúng +2 XP. Kết quả lưu ở bảng `story_reads`.

Sau khi sửa nội dung, chạy:

```bash
npm run content:check   # kiểm tra pinyin, số âm Hán Việt, trùng id…
npm run pinyin:build    # chỉ khi cần tạo lại bảng pinyin
```

Dữ liệu nét chữ (Hanzi Writer) được tự chép cho mọi chữ có trong bài mỗi lần chạy `npm run dev` hoặc `npm run build`.

## Âm thanh

Hiện dùng giọng đọc máy của trình duyệt. Khi có file thu âm, đặt mp3 vào `public/audio/` và khai báo trong `public/audio/manifest.json`, ví dụ `{ "你好": "ni-hao.mp3" }`. Web sẽ tự ưu tiên file thu âm.

## Lệnh khác

```bash
npm run build        # bản production (kèm kiểm tra nội dung)
npm start            # chạy bản production đã build (để thử học offline)
npm run typecheck    # kiểm tra kiểu TypeScript
npm run lint
npm run db:generate  # tạo migration sau khi sửa src/server/db/schema.ts
```

Tài liệu thiết kế: [docs/nghien-cuu-doi-thu.md](docs/nghien-cuu-doi-thu.md), [docs/cong-nghe.md](docs/cong-nghe.md).
