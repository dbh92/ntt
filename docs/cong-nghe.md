# Lựa chọn công nghệ

**Ngày chọn:** 14/12/2026. Phiên bản lấy từ npm cùng ngày.
**Căn cứ:** [nghien-cuu-doi-thu.md](nghien-cuu-doi-thu.md). Mục tiêu là đẹp và mượt như app quốc tế, nhanh trên điện thoại ở Việt Nam, paywall an toàn, dễ mở rộng lên HSK 2–3 và AI.

---

## 1. Tổng quan

| Lớp | Lựa chọn | Phiên bản |
|---|---|---|
| Khung web | **Next.js** (App Router, Server Components) + **React** + **TypeScript** | next 16.5, react 19.3 |
| Giao diện | **Tailwind CSS** + **shadcn/ui** (dựng trên Radix) + **lucide** icon | tailwindcss 4.3 |
| Hiệu ứng | **Motion** (trước đây là Framer Motion) | motion 15 |
| Cơ sở dữ liệu | **PostgreSQL** (Neon, máy chủ Singapore) | — |
| ORM | **Drizzle ORM** + drizzle-kit (migration) | drizzle-orm 0.45 |
| Đăng nhập | **Better Auth**: email/mật khẩu + đăng nhập Google | better-auth 1.7 |
| Kiểm tra dữ liệu | **Zod** | zod 4.6 |
| Chữ Hán | **Hanzi Writer**: hoạt hình thứ tự nét + chấm tập viết | hanzi-writer 3.7 |
| Pinyin | **pinyin-pro**: xử lý pinyin, dấu thanh, tách âm | pinyin-pro 3.29 |
| Ôn tập ngắt quãng | **ts-fsrs**: thuật toán FSRS (Anki dùng từ bản 23.10) | ts-fsrs 6.0 |
| Audio | **Azure AI Speech** (giọng neural zh-CN), tạo trước thành file mp3 → lưu trên **Cloudflare R2** | — |
| Nhận dạng giọng nói | Giai đoạn 1: **Web Speech API** của trình duyệt. Giai đoạn 3: **Azure Pronunciation Assessment** | — |
| PWA (cài ra màn hình chính) | **Serwist** | @serwist/next 9.6 |
| Email | **Resend** (xác thực email, quên mật khẩu, xác nhận thanh toán) | resend 6.44 |
| Thanh toán | Giai đoạn 1: mã **VietQR** + admin duyệt. Giai đoạn 2: webhook **SePay/PayOS** | — |
| Hosting | **Vercel** (gói Pro) + Neon + R2. Phương án rẻ: VPS + Coolify | — |
| Theo dõi | **PostHog** (phễu miễn phí → trả phí), **Sentry** (lỗi) | — |
| Kiểm thử | **Vitest** (logic), **Playwright** (luồng đăng ký → học → thanh toán) | — |

---

## 2. Lý do từng lựa chọn

### Next.js + React + TypeScript
- Một dự án gồm cả giao diện và máy chủ, không cần dựng backend riêng.
- **Server Components giúp paywall an toàn**: nội dung bài Premium chỉ được tạo ra trên máy chủ sau khi đã kiểm tra quyền. Nội dung bị khóa không bao giờ gửi xuống trình duyệt, nên không thể "mở khóa" bằng cách xem mã nguồn trang.
- Tốt cho SEO: các trang công khai như bảng pinyin hay trang giới thiệu bài học được Google đọc tốt. Đây là kênh kéo người học miễn phí.
- Hệ sinh thái lớn nhất, dễ tuyển người làm tiếp.

### Tailwind + shadcn/ui + Motion: để đẹp hơn đối thủ
- **shadcn/ui** không phải thư viện "đóng hộp": mã giao diện nằm ngay trong dự án, nên tùy biến được 100% theo bộ nhận diện riêng (đỏ son, mực đen, nền kem), không bị nhìn "giống mọi web khác".
- Có sẵn các thành phần chuẩn tiếp cận (accessibility): hộp thoại, tab, menu, toast.
- **Motion** cho các hiệu ứng tạo cảm giác "app xịn": lật thẻ flashcard, chuyển bài mượt, hiệu ứng khi trả lời đúng, vòng tiến độ, bản đồ lộ trình.

### Font chữ: chi tiết tạo khác biệt
- **Be Vietnam Pro**: font thiết kế cho tiếng Việt, dấu đẹp, không lệch.
- **Chữ Hán dùng kiểu Khải thư (楷体)**, ví dụ **LXGW WenKai** (giấy phép OFL, dùng thương mại được). Khải thư giống chữ viết tay, giúp người mới nhìn rõ từng nét, khớp với phần tập viết. Font Hei/Sans thông thường làm nét bị biến dạng so với chữ viết tay.
- **Noto Sans SC** cho chữ Hán cỡ nhỏ trong giao diện.
- Tự host font qua `next/font`, chia nhỏ theo bộ ký tự để trang không phải tải cả file font chữ Hán nặng nhiều MB.

### PostgreSQL thay vì SQLite (đổi so với lựa chọn ban đầu)
Lúc đầu chọn SQLite cho đơn giản. Sau khi cân nhắc hosting, **đề xuất đổi sang PostgreSQL** vì:
- Vercel (và các nền tảng serverless khác) **không giữ được file SQLite** giữa các lần chạy, nên dữ liệu người dùng sẽ mất.
- Nhiều người học cùng lúc ghi tiến độ thì PostgreSQL chịu tải tốt hơn.
- **Neon** có máy chủ Singapore (gần Việt Nam), có gói miễn phí để bắt đầu, tự sao lưu.
- Khi phát triển trên máy vẫn chạy được PostgreSQL cục bộ (Docker) hoặc dùng nhánh dữ liệu dev của Neon.

### Drizzle ORM
- Nhẹ, nhanh, viết truy vấn gần với SQL, kiểu dữ liệu TypeScript chặt.
- Không cần tải thêm engine nhị phân, chạy tốt trên serverless.
- Đổi qua lại Neon ↔ PostgreSQL tự host chỉ cần đổi chuỗi kết nối.

### Better Auth
- Thư viện đăng nhập TypeScript đang được bảo trì tích cực, tích hợp sẵn với Drizzle.
- Có sẵn: email/mật khẩu, đăng nhập Google (người Việt rất hay dùng), xác thực email, quên mật khẩu, giới hạn số lần thử đăng nhập, phân quyền admin.
- (Auth.js/NextAuth: bản ổn định vẫn là v4 cũ, cập nhật lần cuối tháng 7/2026, nên không chọn.)

### Nội dung bài học: lưu trong mã nguồn, không lưu trong DB
- Mỗi bài là một file TypeScript có kiểu, được kiểm tra bằng Zod, ví dụ `content/hsk1/bai-03.ts`.
- **Lợi ích:** lưu lịch sử chỉnh sửa (git), dễ rà soát nội dung, máy tự báo lỗi nếu thiếu pinyin hay Hán Việt, trang tải rất nhanh.
- **Cơ sở dữ liệu chỉ chứa dữ liệu người dùng:** tài khoản, tiến độ, thẻ ôn tập, đơn hàng.
- **Âm Hán Việt** do mình tự biên soạn và rà soát trong file nội dung, vì không có thư viện mã nguồn mở nào đủ tin cậy cho việc này.
- Sau này nếu cần người không biết code soạn bài, có thể thêm trang soạn bài trong admin.

### Ôn tập ngắt quãng bằng FSRS (hơn đối thủ)
- FSRS là thuật toán thế hệ mới, Anki dùng từ bản 23.10, chính xác hơn kiểu "hộp Leitner" mà nhiều app dùng.
- Mỗi từ có lịch ôn riêng cho từng người, ưu tiên từ hay sai, lần ôn đầu trong 24 giờ.

### Hanzi Writer
- Thư viện MIT, chuẩn cho hoạt hình thứ tự nét và chấm tập viết từng nét (giống Skritter).
- Dữ liệu nét chữ (`hanzi-writer-data`) sẽ **tự host trên site của mình**, không phụ thuộc CDN ngoài. Phải giữ file giấy phép của dữ liệu này (gốc từ Make Me a Hanzi).

### Audio: điểm quyết định chất lượng
- **Không dựa vào giọng đọc của trình duyệt** cho nội dung chính, vì mỗi máy một giọng và nhiều máy không có giọng tiếng Trung.
- **Cách làm:** script tạo audio **một lần** bằng Azure Neural TTS (giọng nam/nữ cho hội thoại), lưu mp3 lên Cloudflare R2. Học viên chỉ tải file tĩnh: nhanh, ổn định, không tốn phí mỗi lượt nghe.
- **Bảng pinyin (từng âm × 4 thanh):** cần audio từng âm tiết đúng thanh. TTS đọc âm đơn lẻ dễ sai thanh. Phương án: dùng SSML chỉ định pinyin của Azure (cần thử chất lượng), hoặc tốt nhất là **thu âm người bản xứ** (~1.600 file).
- Giọng trình duyệt chỉ dùng **dự phòng** khi chưa có file.

### Nhận dạng giọng nói (luyện nói)
- **Giai đoạn 1:** Web Speech API kiểm tra người học nói đúng từ chưa, miễn phí. Chỉ chạy tốt trên Chrome/Edge, nên các trình duyệt khác sẽ chuyển sang chế độ "ghi âm và tự so sánh với audio mẫu".
- **Giai đoạn 3:** Azure Pronunciation Assessment hỗ trợ zh-CN, chấm điểm phát âm, ngang bằng SuperChinese/Prep.

### Thanh toán
- **Giai đoạn 1:** trang nâng cấp hiển thị mã QR theo chuẩn VietQR, kèm số tiền và **mã đơn riêng** trong nội dung chuyển khoản (ví dụ `NTT8K2F`). Admin xác nhận trong trang quản trị, hệ thống tự mở Premium và gửi email.
- **Thiết kế sẵn cho giai đoạn 2:** bảng đơn hàng đã có mã đơn riêng, nên khi gắn SePay/PayOS chỉ cần thêm một endpoint nhận thông báo tiền về để tự duyệt, không phải sửa cấu trúc.

### Hosting
| | Vercel Pro + Neon + R2 (đề xuất) | VPS + Coolify (tiết kiệm) |
|---|---|---|
| Chi phí khởi đầu | ~$20/tháng (Vercel Pro). Neon, R2, Resend có gói miễn phí để bắt đầu | ~$5–10/tháng |
| Vận hành | Gần như không cần quản trị máy chủ | Tự lo cập nhật, sao lưu, bảo mật |
| Tốc độ ở VN | Tốt (CDN toàn cầu, có điểm Singapore) | Tốt nếu đặt máy chủ ở VN hoặc Singapore |

- **Lưu ý:** gói Hobby (miễn phí) của Vercel **không cho dùng thương mại**. Web có thu phí phải dùng gói Pro.
- Code viết để **chạy được trên cả hai**. Có thể bắt đầu bằng VPS rồi chuyển sau, hoặc ngược lại.

---

## 3. Kiến trúc dữ liệu (dự kiến)

```
users            ─ tài khoản (Better Auth quản lý), role: user | admin
subscriptions    ─ plan: free | monthly | lifetime, premium_until
orders           ─ mã đơn, gói, số tiền, trạng thái: pending | paid | rejected, người duyệt
lesson_progress  ─ user × bài: đã xong từng phần, điểm bài tập cao nhất
review_cards     ─ user × từ: trạng thái FSRS (độ ổn định, độ khó, hạn ôn)
activity_days    ─ ngày có học → tính chuỗi ngày, số lần "đóng băng chuỗi"
```

Nội dung (bài, từ, hội thoại, ngữ pháp, chữ Hán) nằm trong `content/`, không nằm trong DB.

---

## 4. Cấu trúc thư mục (dự kiến)

```
src/
  app/
    (marketing)/        trang chủ, bảng giá, bảng pinyin (công khai, tốt cho SEO)
    (auth)/             đăng ký, đăng nhập, quên mật khẩu
    (learn)/            lộ trình, bài học, ôn tập, luyện viết, tiến độ
    admin/              duyệt đơn, quản lý học viên
    api/                endpoint (đăng nhập, lưu tiến độ, webhook thanh toán sau này)
  components/           giao diện dùng chung (shadcn/ui đã tùy biến)
  features/             theo tính năng: lesson, flashcard, writing, quiz, pinyin, paywall
  lib/                  db, auth, fsrs, quyền truy cập
content/
  pinyin/               khóa pinyin
  hsk1/                 các bài HSK 1
scripts/                tạo audio TTS, kiểm tra nội dung
```

---

## 5. Những gì KHÔNG dùng, và vì sao

| Không dùng | Lý do |
|---|---|
| SQLite (khi chạy thật) | Mất dữ liệu trên serverless, khó mở rộng. Vẫn dùng được nếu chọn VPS, nhưng PostgreSQL an toàn hơn. |
| Prisma | Nặng hơn Drizzle trên serverless, hiện bản mới nhất trên npm đang là bản thử nghiệm (8.0 RC). |
| NextAuth/Auth.js | Bản ổn định cũ (v4), cập nhật chậm. |
| WordPress / LMS có sẵn | Khó làm trải nghiệm tương tác như app (tập viết, flashcard, bản đồ lộ trình), khó làm đẹp khác biệt. |
| Làm app di động riêng ngay từ đầu | Tốn gấp đôi công sức. PWA đủ cho giai đoạn đầu. |
| Giọng đọc trình duyệt cho nội dung chính | Chất lượng không đồng đều, chỉ dùng làm dự phòng. |

## 6. Ghi chú khi triển khai (14/12/2026)

Những điểm thực tế khác với kế hoạch ở trên:

- **Cơ sở dữ liệu khi chạy trên máy:** dùng **PGlite** (PostgreSQL chạy trong Node, lưu ở `.data/pglite`), không cần Docker. Khi đặt `DATABASE_URL` (Neon hoặc PostgreSQL bất kỳ), web tự chuyển sang dùng PostgreSQL thật. Migration chạy tự động lúc khởi động.
- **Giao diện:** không dùng shadcn CLI và Radix. Các component (nút, thẻ, thanh tiến độ…) được viết tay theo cùng cách làm của shadcn (Tailwind + class-variance-authority) trong `src/components/ui/`. Lý do: số component cần ít, và bộ nhận diện riêng (đỏ son, nền kem, nút có bóng đổ dày) khác xa giao diện mặc định.
- **Âm thanh:** đang dùng giọng đọc của trình duyệt (Web Speech). Đã có sẵn cơ chế ưu tiên file mp3 qua `public/audio/manifest.json` cho khi có giọng thu âm. Azure TTS và Cloudflare R2 chưa dùng.
- **Email:** gọi thẳng API của Resend bằng `fetch` (`src/server/email.ts`), không cần cài SDK. Chưa có `RESEND_API_KEY` thì nội dung email được in ra terminal.
- **PWA:** dùng manifest và icon có sẵn của Next (`app/manifest.ts`, `app/icon.tsx`). Icon và ảnh chia sẻ được vẽ từ dữ liệu nét chữ nên không cần file ảnh. Chưa có service worker (Serwist), nên chưa học offline được.
- **Chưa làm:** học offline, PostHog, Sentry, bộ kiểm thử tự động (Vitest/Playwright) trong dự án.
- **Next.js 16:** bật `cacheComponents` và `partialPrefetching`. Mọi trang đều là trang tĩnh hoặc "Partial Prerender" (khung tĩnh và phần cá nhân truyền về sau), nên chuyển trang gần như tức thì.
