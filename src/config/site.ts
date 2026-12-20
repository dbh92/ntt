export const site = {
  name: "Nghiện Tiếng Trung",
  shortName: "Nghiện Trung",
  tagline: "Tiếng Trung sơ cấp – học như người Việt",
  description:
    "Học tiếng Trung HSK 1 – HSK 3 dành riêng cho người Việt: âm Hán Việt làm đường tắt, thanh điệu giải thích bằng dấu tiếng Việt, luyện viết chữ Hán từng nét, ôn tập thông minh.",
};

/** Địa chỉ gốc của web (dùng cho sitemap, ảnh chia sẻ, email). Đặt SITE_URL khi đưa lên mạng. */
export function siteUrl() {
  return (process.env.SITE_URL ?? process.env.BETTER_AUTH_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

export type PaidPlan = "monthly" | "lifetime";

/** Bảng giá – đổi ở đây là đổi toàn site */
export const pricing: Record<PaidPlan, { name: string; price: number; period: string; months: number | null; highlight?: string }> = {
  monthly: { name: "Premium tháng", price: 99_000, period: "/ tháng", months: 1 },
  lifetime: { name: "Premium trọn đời", price: 599_000, period: "một lần", months: null, highlight: "Tiết kiệm nhất" },
};

export const premiumFeatures = [
  "Mở toàn bộ bài HSK 1, HSK 2, HSK 3 (và các bài sắp ra mắt)",
  "Luyện viết tất cả chữ Hán trong khoá",
  "Ôn tập flashcard không giới hạn",
  "Bài luyện tập & điểm số mọi bài",
  "Ủng hộ đội ngũ làm nội dung chất lượng",
];

export const freeFeatures = [
  "Toàn bộ khoá Pinyin & bảng pinyin tương tác",
  "Bài kiểm tra đầu vào: bỏ qua các bài đã biết",
  "3 bài HSK 1 đầu tiên – đầy đủ mọi phần",
  "Flashcard ôn tập từ các bài miễn phí",
  "Theo dõi tiến độ & chuỗi ngày học",
];

/** Mục tiêu XP mỗi ngày người học có thể chọn (1 bài học trọn vẹn ≈ 70 XP, 1 thẻ ôn = 2 XP) */
export const dailyGoals = [
  { xp: 10, label: "Nhẹ nhàng", desc: "khoảng 5 phút" },
  { xp: 20, label: "Đều đặn", desc: "khoảng 10 phút" },
  { xp: 30, label: "Nghiêm túc", desc: "khoảng 15 phút" },
  { xp: 50, label: "Tăng tốc", desc: "khoảng 25 phút" },
] as const;

/**
 * Thông tin cho trang Điều khoản sử dụng & Chính sách bảo mật.
 * PHẢI điền operator và contactEmail trước khi mở bán. Còn trống thì hai trang hiện ô nhắc màu vàng.
 * Các con số (thời gian kích hoạt, hoàn tiền) là bản nháp đề xuất: chủ web tự quyết rồi sửa ở đây.
 */
export const legal = {
  /** Tên cá nhân / hộ kinh doanh / công ty vận hành web */
  operator: "",
  /** Email nhận hỗ trợ, yêu cầu hoàn tiền, yêu cầu xoá dữ liệu */
  contactEmail: "",
  /** Không bắt buộc */
  phone: "",
  /** Không bắt buộc với cá nhân; nên có nếu là hộ kinh doanh / công ty */
  address: "",
  /** Ngày cập nhật hai trang, dạng YYYY-MM-DD */
  updatedAt: "2026-12-14",
  /** Kích hoạt Premium chậm nhất bao nhiêu giờ sau khi nhận được tiền */
  activationHours: 24,
  /** Được yêu cầu hoàn tiền trong bao nhiêu ngày kể từ khi kích hoạt */
  refundDays: 7,
  /** …với điều kiện chưa học xong quá bao nhiêu bài Premium */
  refundMaxPremiumLessons: 3,
  /** Báo trước ít nhất bao nhiêu ngày nếu ngừng hẳn dịch vụ (ảnh hưởng gói trọn đời) */
  shutdownNoticeDays: 30,
  /** Xoá dữ liệu trong bao nhiêu ngày kể từ khi nhận yêu cầu xoá tài khoản */
  deletionDays: 30,
};
