import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/* ------------------------------------------------------------------ */
/* Bảng của Better Auth (tên trường JS phải giữ đúng như Better Auth)  */
/* ------------------------------------------------------------------ */

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => new Date())
      .notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [index("session_user_id_idx").on(t.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (t) => [index("account_user_id_idx").on(t.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)],
);

/* ------------------------------------------------------------------ */
/* Bảng của ứng dụng                                                    */
/* ------------------------------------------------------------------ */

/** Gói thành viên: free | monthly | lifetime */
export const membership = pgTable("membership", {
  userId: text("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  plan: text("plan").$type<"free" | "monthly" | "lifetime">().default("free").notNull(),
  premiumUntil: timestamp("premium_until"),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

/** Đơn nâng cấp. `code` là nội dung chuyển khoản, dùng để đối soát (sau này webhook SePay/PayOS). */
export const orders = pgTable(
  "orders",
  {
    id: text("id").primaryKey(),
    code: text("code").notNull().unique(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    plan: text("plan").$type<"monthly" | "lifetime">().notNull(),
    amount: integer("amount").notNull(),
    status: text("status")
      .$type<"pending" | "paid" | "rejected" | "cancelled">()
      .default("pending")
      .notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    reviewedAt: timestamp("reviewed_at"),
    reviewedBy: text("reviewed_by"),
    note: text("note"),
  },
  (t) => [index("orders_user_idx").on(t.userId), index("orders_status_idx").on(t.status)],
);

/** Tiến độ từng bài: các phần đã xong + điểm luyện tập cao nhất */
export const lessonProgress = pgTable(
  "lesson_progress",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    lessonSlug: text("lesson_slug").notNull(),
    stepsDone: jsonb("steps_done").$type<string[]>().default([]).notNull(),
    bestScore: integer("best_score").default(0).notNull(),
    completedAt: timestamp("completed_at"),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.lessonSlug] })],
);

/** Thẻ ôn tập FSRS cho từng từ của từng người */
export const reviewCards = pgTable(
  "review_cards",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    wordId: text("word_id").notNull(),
    lessonSlug: text("lesson_slug").notNull(),
    /** Trạng thái thẻ ts-fsrs (đã chuẩn hoá ngày tháng thành chuỗi ISO) */
    card: jsonb("card").$type<Record<string, unknown>>().notNull(),
    due: timestamp("due").notNull(),
    reps: integer("reps").default(0).notNull(),
    lapses: integer("lapses").default(0).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.wordId] }), index("review_due_idx").on(t.userId, t.due)],
);

/** Ngày có học (giờ Việt Nam) – để tính chuỗi ngày học */
export const activityDays = pgTable(
  "activity_days",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    day: date("day", { mode: "string" }).notNull(),
    xp: integer("xp").default(0).notNull(),
    /** true = ngày này được giữ chuỗi bằng "đóng băng", không phải học thật */
    frozen: boolean("frozen").default(false).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.day] })],
);

/** Số liệu tổng của người học */
export const userStats = pgTable("user_stats", {
  userId: text("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  xp: integer("xp").default(0).notNull(),
  streakFreezes: integer("streak_freezes").default(1).notNull(),
  dailyGoal: integer("daily_goal").default(30).notNull(),
  /** Số lượt luyện tập nhanh đã hoàn thành */
  practiceSessions: integer("practice_sessions").default(0).notNull(),
  /** Tổng số câu luyện tai thanh điệu trả lời đúng */
  toneCorrect: integer("tone_correct").default(0).notNull(),
  /** Đã từng đúng trọn một lượt luyện thanh cấp 2 (từ hai âm tiết) */
  tonePerfectPair: boolean("tone_perfect_pair").default(false).notNull(),
  /** Tổng số câu nghe chép đúng */
  dictationCorrect: integer("dictation_correct").default(0).notNull(),
  /** Nhận email nhắc học khi sắp mất chuỗi ngày */
  remindEmail: boolean("remind_email").default(true).notNull(),
  /** Ngày (giờ VN) đã gửi nhắc gần nhất – để mỗi ngày gửi tối đa 1 lần */
  lastRemindedOn: date("last_reminded_on", { mode: "string" }),
  /** Bài bắt đầu theo kết quả kiểm tra đầu vào: các bài trước đó được bỏ qua khi chọn "bài tiếp theo". null = học từ đầu */
  startLesson: text("start_lesson"),
});

/** Kết quả bài kiểm tra cuối chặng */
export const unitTests = pgTable(
  "unit_tests",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    unitId: text("unit_id").notNull(),
    bestScore: integer("best_score").default(0).notNull(),
    lastScore: integer("last_score").default(0).notNull(),
    attempts: integer("attempts").default(0).notNull(),
    /** Lần đầu đạt ≥ 80% */
    passedAt: timestamp("passed_at"),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.unitId] })],
);

/** Truyện đọc ngắn đã đọc xong (làm xong câu hỏi đọc hiểu) */
export const storyReads = pgTable(
  "story_reads",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    storySlug: text("story_slug").notNull(),
    /** Số câu đọc hiểu đúng nhiều nhất / tổng số câu */
    bestCorrect: integer("best_correct").default(0).notNull(),
    total: integer("total").default(0).notNull(),
    reads: integer("reads").default(0).notNull(),
    /** Lần đầu đọc xong */
    completedAt: timestamp("completed_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.storySlug] })],
);

/** Mỗi lượt thi thử HSK (giữ cả lịch sử để học viên thấy mình tiến bộ) */
export const mockExams = pgTable(
  "mock_exams",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    /** "hsk1" | "hsk2" | "hsk3" */
    level: text("level").notNull(),
    /** Điểm theo thang đề thật: mỗi phần 0–100; tổng 0–200 (HSK 1) hoặc 0–300 (HSK 2, 3 có phần Viết) */
    listening: integer("listening").notNull(),
    reading: integer("reading").notNull(),
    /** Phần Viết: null với đề không có phần này (HSK 1, và lượt thi trước khi có phần Viết) */
    writing: integer("writing"),
    total: integer("total").notNull(),
    seconds: integer("seconds").notNull(),
    takenAt: timestamp("taken_at").defaultNow().notNull(),
  },
  (t) => [index("mock_exams_user_level_idx").on(t.userId, t.level)],
);
