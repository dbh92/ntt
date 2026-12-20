import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { and, asc, count, desc, eq, gte, inArray, lte, notInArray, sql, type AnyColumn } from "drizzle-orm";
import { getAuth } from "./auth";
import { getDb } from "./db";
import { account, activityDays, lessonProgress, membership, mockExams, orders, reviewCards, session, storyReads, unitTests, user, userStats } from "./db/schema";
import { addDays, vnDay } from "@/lib/dates";
import {
  allLessons,
  getLesson,
  getWord,
  hskLessons,
  FREE_HSK_LESSONS,
  isFreeLesson,
  levelLessons,
  storyLesson,
  units,
  type Lesson,
  type Story,
  type Unit,
} from "@/content";
import type { ExamLevel } from "@/lib/mock-exam";
import { stepsFor } from "@/lib/lesson-steps";

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  isAdmin: boolean;
  plan: "free" | "monthly" | "lifetime";
  premiumUntil: Date | null;
  isPremium: boolean;
};

function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

/** Người dùng hiện tại (đọc cookie) – gọi bên trong <Suspense>. Trả null nếu chưa đăng nhập. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  // Đọc request TRƯỚC khi mở DB: lúc build, Next dừng ở đây (phần chạy theo từng request)
  // nên không mở cơ sở dữ liệu khi prerender.
  const h = await headers();
  // Thư viện đăng nhập đọc Date.now() khi kiểm tra phiên → báo cho Next đây là phần chạy theo từng request
  await io();
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: h });
  if (!session) return null;
  const db = await getDb();
  const [m] = await db.select().from(membership).where(eq(membership.userId, session.user.id)).limit(1);
  const plan = m?.plan ?? "free";
  const premiumUntil = m?.premiumUntil ?? null;
  const isPremium = plan === "lifetime" || (plan === "monthly" && !!premiumUntil && premiumUntil.getTime() > Date.now());
  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    image: session.user.image ?? null,
    isAdmin: adminEmails().includes(session.user.email.toLowerCase()),
    plan,
    premiumUntil,
    isPremium,
  };
});

export async function requireUser(next = "/hoc"): Promise<CurrentUser> {
  const u = await getCurrentUser();
  if (!u) redirect(`/dang-nhap?next=${encodeURIComponent(next)}`);
  return u;
}

export async function requireAdmin(): Promise<CurrentUser> {
  const u = await requireUser("/admin");
  if (!u.isAdmin) redirect("/hoc");
  return u;
}

export function canAccess(lesson: Lesson, u: CurrentUser | null): boolean {
  return isFreeLesson(lesson) || !!u?.isPremium;
}

/** Làm bài kiểm tra chặng khi mở được mọi bài trong chặng */
export function canAccessUnit(unit: Unit, u: CurrentUser | null): boolean {
  return unit.lessons.every((l) => canAccess(l, u));
}

/* ---------------------------- Tiến độ bài học ---------------------------- */

export type ProgressEntry = { stepsDone: string[]; bestScore: number; completedAt: string | null };

export const getProgressMap = cache(async (userId: string): Promise<Record<string, ProgressEntry>> => {
  const db = await getDb();
  const rows = await db.select().from(lessonProgress).where(eq(lessonProgress.userId, userId));
  return Object.fromEntries(
    rows.map((r) => [
      r.lessonSlug,
      { stepsDone: r.stepsDone, bestScore: r.bestScore, completedAt: r.completedAt ? r.completedAt.toISOString() : null },
    ]),
  );
});

export type UnitTestEntry = { bestScore: number; lastScore: number; attempts: number; passedAt: string | null };

export const getUnitTestMap = cache(async (userId: string): Promise<Record<string, UnitTestEntry>> => {
  const db = await getDb();
  const rows = await db.select().from(unitTests).where(eq(unitTests.userId, userId));
  return Object.fromEntries(
    rows.map((r) => [r.unitId, { bestScore: r.bestScore, lastScore: r.lastScore, attempts: r.attempts, passedAt: r.passedAt ? r.passedAt.toISOString() : null }]),
  );
});

/* -------------------------------- Truyện đọc -------------------------------- */

/** Đọc được truyện khi mở được bài mà truyện đứng sau */
export function canAccessStory(story: Story, u: CurrentUser | null): boolean {
  return canAccess(storyLesson(story), u);
}

export type StoryEntry = { bestCorrect: number; total: number; reads: number; completedAt: string };

export const getStoryMap = cache(async (userId: string): Promise<Record<string, StoryEntry>> => {
  const db = await getDb();
  const rows = await db.select().from(storyReads).where(eq(storyReads.userId, userId));
  return Object.fromEntries(
    rows.map((r) => [r.storySlug, { bestCorrect: r.bestCorrect, total: r.total, reads: r.reads, completedAt: r.completedAt.toISOString() }]),
  );
});

/* --------------------------------- Thi thử --------------------------------- */

/** Thi thử một cấp khi mở được mọi bài của cấp đó (đề hỏi cả cấp) */
export function canAccessExam(level: ExamLevel, u: CurrentUser | null): boolean {
  return levelLessons(level).every((l) => canAccess(l, u));
}

export type MockExamEntry = { id: string; level: ExamLevel; listening: number; reading: number; writing: number | null; total: number; seconds: number; takenAt: string };

/** Các lượt thi thử gần nhất, mới nhất trước */
export const getMockExams = cache(async (userId: string): Promise<MockExamEntry[]> => {
  const db = await getDb();
  const rows = await db.select().from(mockExams).where(eq(mockExams.userId, userId)).orderBy(desc(mockExams.takenAt)).limit(60);
  return rows.map((r) => ({
    id: r.id,
    level: r.level as ExamLevel,
    listening: r.listening,
    reading: r.reading,
    writing: r.writing,
    total: r.total,
    seconds: r.seconds,
    takenAt: r.takenAt.toISOString(),
  }));
});

/* ------------------------- Chuỗi ngày & thống kê ------------------------- */

export type Stats = {
  xp: number;
  todayXp: number;
  dailyGoal: number;
  streak: number;
  /** Chuỗi dài nhất trong khoảng một năm gần đây */
  bestStreak: number;
  freezes: number;
  practiceSessions: number;
  toneCorrect: number;
  tonePerfectPair: boolean;
  dictationCorrect: number;
  remindEmail: boolean;
  studiedToday: boolean;
  wordsLearned: number;
  dueCount: number;
  lessonsCompleted: number;
  activity: { day: string; xp: number; frozen: boolean }[];
};

/** Bài bắt đầu theo kết quả kiểm tra đầu vào (null = học từ đầu) */
export const getStartLesson = cache(async (userId: string): Promise<string | null> => (await ensureStats(userId)).startLesson ?? null);

export async function ensureStats(userId: string) {
  const db = await getDb();
  await db.insert(userStats).values({ userId }).onConflictDoNothing();
  const [s] = await db.select().from(userStats).where(eq(userStats.userId, userId)).limit(1);
  return s;
}

function longestStreak(sortedDays: string[]): number {
  let best = 0;
  let run = 0;
  let prev = "";
  for (const d of sortedDays) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

export function computeStreak(days: Set<string>, today: string): number {
  let cursor = days.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (days.has(cursor)) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export const getStats = cache(async (userId: string): Promise<Stats> => {
  const db = await getDb();
  const s = await ensureStats(userId);
  const today = vnDay();
  const since = addDays(today, -370);
  const rows = await db
    .select()
    .from(activityDays)
    .where(and(eq(activityDays.userId, userId), gte(activityDays.day, since)))
    .orderBy(asc(activityDays.day));
  const daySet = new Set(rows.map((r) => r.day));
  const todayRow = rows.find((r) => r.day === today);

  const [{ value: wordsLearned }] = await db.select({ value: count() }).from(reviewCards).where(eq(reviewCards.userId, userId));
  const [{ value: dueCount }] = await db
    .select({ value: count() })
    .from(reviewCards)
    .where(and(eq(reviewCards.userId, userId), lte(reviewCards.due, new Date())));
  const [{ value: lessonsCompleted }] = await db
    .select({ value: count() })
    .from(lessonProgress)
    .where(and(eq(lessonProgress.userId, userId), sql`${lessonProgress.completedAt} is not null`));

  return {
    xp: s.xp,
    todayXp: todayRow?.xp ?? 0,
    dailyGoal: s.dailyGoal,
    streak: computeStreak(daySet, today),
    bestStreak: longestStreak(rows.map((r) => r.day)),
    freezes: s.streakFreezes,
    practiceSessions: s.practiceSessions,
    toneCorrect: s.toneCorrect,
    tonePerfectPair: s.tonePerfectPair,
    dictationCorrect: s.dictationCorrect,
    remindEmail: s.remindEmail,
    studiedToday: !!todayRow && !todayRow.frozen,
    wordsLearned,
    dueCount,
    lessonsCompleted,
    activity: rows.map((r) => ({ day: r.day, xp: r.xp, frozen: r.frozen })),
  };
});

/**
 * Ghi nhận hoạt động học hôm nay + cộng XP.
 * Nếu hôm qua bỏ lỡ nhưng hôm kia có học và còn "đóng băng" → tự dùng 1 lần đóng băng để giữ chuỗi.
 * Mỗi mốc 7 ngày liên tiếp được thưởng 1 lần đóng băng (tối đa 2).
 */
/** Ghi XP vào ngày học. `day` khác hôm nay khi kết quả học offline được đồng bộ muộn. */
export async function recordActivity(userId: string, xp: number, day = vnDay()) {
  const db = await getDb();
  const s = await ensureStats(userId);
  const today = day;
  const yesterday = addDays(today, -1);
  const dayBefore = addDays(today, -2);

  const [existingToday] = await db
    .select()
    .from(activityDays)
    .where(and(eq(activityDays.userId, userId), eq(activityDays.day, today)))
    .limit(1);

  let freezes = s.streakFreezes;
  if (!existingToday) {
    const recent = await db
      .select({ day: activityDays.day })
      .from(activityDays)
      .where(and(eq(activityDays.userId, userId), gte(activityDays.day, dayBefore)));
    const have = new Set(recent.map((r) => r.day));
    if (!have.has(yesterday) && have.has(dayBefore) && freezes > 0) {
      await db.insert(activityDays).values({ userId, day: yesterday, xp: 0, frozen: true }).onConflictDoNothing();
      freezes--;
    }
  }

  await db
    .insert(activityDays)
    .values({ userId, day: today, xp })
    .onConflictDoUpdate({
      target: [activityDays.userId, activityDays.day],
      set: { xp: sql`${activityDays.xp} + ${xp}`, frozen: false },
    });

  if (!existingToday) {
    const rows = await db
      .select({ day: activityDays.day })
      .from(activityDays)
      .where(and(eq(activityDays.userId, userId), gte(activityDays.day, addDays(today, -400))));
    const streak = computeStreak(new Set(rows.map((r) => r.day)), today);
    if (streak > 0 && streak % 7 === 0) freezes = Math.min(2, freezes + 1);
  }

  await db
    .update(userStats)
    .set({ xp: sql`${userStats.xp} + ${xp}`, streakFreezes: freezes })
    .where(eq(userStats.userId, userId));
}

/* --------------------------------- Ôn tập --------------------------------- */

export async function getDueCards(userId: string, limit = 50) {
  const db = await getDb();
  return db
    .select()
    .from(reviewCards)
    .where(and(eq(reviewCards.userId, userId), lte(reviewCards.due, new Date())))
    .orderBy(asc(reviewCards.due))
    .limit(limit);
}

export async function getNextDue(userId: string): Promise<Date | null> {
  const db = await getDb();
  const [row] = await db
    .select({ due: reviewCards.due })
    .from(reviewCards)
    .where(eq(reviewCards.userId, userId))
    .orderBy(asc(reviewCards.due))
    .limit(1);
  return row?.due ?? null;
}

export async function getCardsByLesson(userId: string) {
  const db = await getDb();
  return db
    .select({ wordId: reviewCards.wordId, lessonSlug: reviewCards.lessonSlug, reps: reviewCards.reps, lapses: reviewCards.lapses, due: reviewCards.due })
    .from(reviewCards)
    .where(eq(reviewCards.userId, userId));
}

/** Id các từ đã học, từ yếu lên trước: hay quên, ít lần ôn, đã đến hạn ôn */
export async function getWeakWordIds(userId: string): Promise<string[]> {
  const cards = await getCardsByLesson(userId);
  const now = Date.now();
  const weakness = (c: (typeof cards)[number]) => c.lapses * 3 - c.reps + (c.due.getTime() <= now ? 2 : 0);
  return cards.sort((a, b) => weakness(b) - weakness(a)).map((c) => c.wordId);
}

/** Tài khoản đăng ký bằng email + mật khẩu (không phải chỉ đăng nhập Google) */
export async function hasPassword(userId: string) {
  const db = await getDb();
  const [row] = await db
    .select({ id: account.id })
    .from(account)
    .where(and(eq(account.userId, userId), eq(account.providerId, "credential")))
    .limit(1);
  return !!row;
}

/* --------------------------------- Đơn hàng --------------------------------- */

export async function getMyOrders(userId: string) {
  const db = await getDb();
  return db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt)).limit(20);
}

/** Chuỗi tìm kiếm cho ILIKE: thoát ký tự đặc biệt % _ \\ */
const like = (q: string) => `%${q.replace(/[\\%_]/g, (c) => "\\" + c)}%`;

export async function getAdminOverview(search = "") {
  const db = await getDb();
  const pending = await db
    .select({ order: orders, email: user.email, name: user.name })
    .from(orders)
    .innerJoin(user, eq(orders.userId, user.id))
    .where(eq(orders.status, "pending"))
    .orderBy(asc(orders.createdAt));
  const recent = await db
    .select({ order: orders, email: user.email, name: user.name })
    .from(orders)
    .innerJoin(user, eq(orders.userId, user.id))
    .orderBy(desc(orders.createdAt))
    .limit(30);
  const users = await db
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      plan: membership.plan,
      premiumUntil: membership.premiumUntil,
    })
    .from(user)
    .leftJoin(membership, eq(membership.userId, user.id))
    .where(search ? sql`(${user.email} ilike ${like(search)} escape '\\' or ${user.name} ilike ${like(search)} escape '\\')` : undefined)
    .orderBy(desc(user.createdAt))
    .limit(200);
  const [{ value: totalUsers }] = await db.select({ value: count() }).from(user);
  const [{ value: paidOrders }] = await db.select({ value: count() }).from(orders).where(eq(orders.status, "paid"));
  const [{ value: revenue }] = await db
    .select({ value: sql<number>`coalesce(sum(${orders.amount}), 0)::int` })
    .from(orders)
    .where(eq(orders.status, "paid"));
  // Đếm trên toàn bộ học viên (danh sách bên trên chỉ lấy tối đa 200 người và có thể đang lọc)
  const [{ value: premiumCount }] = await db
    .select({ value: count() })
    .from(membership)
    .where(sql`${membership.plan} = 'lifetime' or (${membership.plan} = 'monthly' and ${membership.premiumUntil} > now())`);
  return { pending, recent, users, totalUsers, paidOrders, revenue, premiumCount };
}

/** Toàn bộ thông tin một học viên cho trang chi tiết của admin. null nếu không có. */
export async function getLearnerDetail(userId: string) {
  const db = await getDb();
  const [u] = await db
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      plan: membership.plan,
      premiumUntil: membership.premiumUntil,
    })
    .from(user)
    .leftJoin(membership, eq(membership.userId, user.id))
    .where(eq(user.id, userId))
    .limit(1);
  if (!u) return null;

  const [stats, progress, tests, cards, myOrders, providers, [lastSession], [st]] = await Promise.all([
    getStats(userId),
    getProgressMap(userId),
    getUnitTestMap(userId),
    getCardsByLesson(userId),
    db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt)),
    db.select({ provider: account.providerId }).from(account).where(eq(account.userId, userId)),
    db.select({ at: session.updatedAt }).from(session).where(eq(session.userId, userId)).orderBy(desc(session.updatedAt)).limit(1),
    db.select({ lastRemindedOn: userStats.lastRemindedOn }).from(userStats).where(eq(userStats.userId, userId)).limit(1),
  ]);

  const plan = u.plan ?? "free";
  const isPremium = plan === "lifetime" || (plan === "monthly" && !!u.premiumUntil && u.premiumUntil.getTime() > Date.now());
  const wordsByLesson: Record<string, number> = {};
  for (const c of cards) wordsByLesson[c.lessonSlug] = (wordsByLesson[c.lessonSlug] ?? 0) + 1;
  const weakWords = cards
    .filter((c) => c.lapses > 0)
    .sort((a, b) => b.lapses - a.lapses)
    .slice(0, 10)
    .flatMap((c) => {
      const hit = getWord(c.wordId);
      return hit ? [{ ...hit.word, lapses: c.lapses, reps: c.reps, lesson: hit.lesson.number }] : [];
    });
  const lastStudied = [...stats.activity].reverse().find((a) => !a.frozen && a.xp > 0)?.day ?? null;

  return {
    user: { ...u, plan, isPremium, isAdmin: adminEmails().includes(u.email.toLowerCase()) },
    loginMethods: [...new Set(providers.map((p) => (p.provider === "credential" ? "Email + mật khẩu" : p.provider === "google" ? "Google" : p.provider)))],
    lastSeen: lastSession?.at ?? null,
    lastStudied,
    lastRemindedOn: st?.lastRemindedOn ?? null,
    stats,
    progress,
    tests,
    wordsByLesson,
    weakWords,
    orders: myOrders,
  };
}

export type LessonStat = {
  slug: string;
  number: number;
  kind: Lesson["kind"];
  title: string;
  free: boolean;
  started: number;
  completed: number;
  avgScore: number | null;
  /** Bước mà người học dở dang hay dừng nhất */
  stuckAt: { label: string; count: number } | null;
};

/** Số liệu cho trang Thống kê của admin */
export async function getAdminStats() {
  const db = await getDb();
  const today = vnDay();
  const from30 = addDays(today, -29);
  const from7 = addDays(today, -6);

  // Không tính tài khoản quản trị vào thống kê (admin hay tự học thử để kiểm tra bài)
  const admins = adminEmails();
  const adminIds = admins.length
    ? (await db.select({ id: user.id }).from(user).where(inArray(sql`lower(${user.email})`, admins))).map((r) => r.id)
    : [];
  const learner = (col: AnyColumn) => (adminIds.length ? notInArray(col, adminIds) : undefined);

  // Đăng ký mới & hoạt động theo ngày (30 ngày, giờ Việt Nam)
  const [{ value: totalUsers }] = await db.select({ value: count() }).from(user).where(learner(user.id));
  const recentUsers = await db
    .select({ createdAt: user.createdAt })
    .from(user)
    .where(and(gte(user.createdAt, new Date(Date.now() - 31 * 86_400_000)), learner(user.id)));
  const activeRows = await db
    .select({ day: activityDays.day, value: count() })
    .from(activityDays)
    .where(and(gte(activityDays.day, from30), sql`${activityDays.xp} > 0`, learner(activityDays.userId)))
    .groupBy(activityDays.day);
  const activeByDay = new Map(activeRows.map((r) => [r.day, r.value]));
  const signupByDay = new Map<string, number>();
  for (const r of recentUsers) {
    const d = vnDay(r.createdAt);
    signupByDay.set(d, (signupByDay.get(d) ?? 0) + 1);
  }
  const days = Array.from({ length: 30 }, (_, i) => {
    const day = addDays(from30, i);
    return { day, active: activeByDay.get(day) ?? 0, signups: signupByDay.get(day) ?? 0 };
  });

  const activeSince = async (since: string) => {
    const [r] = await db
      .select({ value: sql<number>`count(distinct ${activityDays.userId})::int` })
      .from(activityDays)
      .where(and(gte(activityDays.day, since), sql`${activityDays.xp} > 0`, learner(activityDays.userId)));
    return r.value;
  };
  const [activeToday, active7, active30] = await Promise.all([activeSince(today), activeSince(from7), activeSince(from30)]);
  const newUsers7 = days.slice(-7).reduce((a, d) => a + d.signups, 0);

  // Giữ chân: trong số người đã học ít nhất 1 ngày, bao nhiêu người quay lại ngày khác
  const [{ learners, returning }] = await db
    .select({
      learners: sql<number>`count(*)::int`,
      returning: sql<number>`count(*) filter (where t.n >= 2)::int`,
    })
    .from(
      db
        .select({ n: sql<number>`count(*)`.as("n") })
        .from(activityDays)
        .where(and(sql`${activityDays.xp} > 0`, learner(activityDays.userId)))
        .groupBy(activityDays.userId)
        .as("t"),
    );

  // Phễu chuyển đổi
  const lastFree = hskLessons.find((l) => l.number === FREE_HSK_LESSONS);
  const [{ value: finishedOne }] = await db
    .select({ value: sql<number>`count(distinct ${lessonProgress.userId})::int` })
    .from(lessonProgress)
    .where(and(sql`${lessonProgress.completedAt} is not null`, learner(lessonProgress.userId)));
  const [{ value: finishedFree }] = lastFree
    ? await db
        .select({ value: count() })
        .from(lessonProgress)
        .where(and(eq(lessonProgress.lessonSlug, lastFree.slug), sql`${lessonProgress.completedAt} is not null`, learner(lessonProgress.userId)))
    : [{ value: 0 }];
  const [{ value: ordered }] = await db
    .select({ value: sql<number>`count(distinct ${orders.userId})::int` })
    .from(orders)
    .where(learner(orders.userId));
  const [{ value: paid }] = await db
    .select({ value: sql<number>`count(distinct ${orders.userId})::int` })
    .from(orders)
    .where(and(eq(orders.status, "paid"), learner(orders.userId)));
  const funnel = [
    // nested: mọi người ở bước này đều đã qua bước trước → so sánh với bước trước mới có nghĩa
    { label: "Đăng ký tài khoản", value: totalUsers, nested: false },
    { label: "Học xong ít nhất 1 bài", value: finishedOne, nested: true },
    { label: `Học hết bài miễn phí (đến Bài ${FREE_HSK_LESSONS})`, value: finishedFree, nested: true },
    { label: "Đặt đơn nâng cấp", value: ordered, nested: false },
    { label: "Đã thanh toán", value: paid, nested: true },
  ];

  const [{ value: revenue30 }] = await db
    .select({ value: sql<number>`coalesce(sum(${orders.amount}), 0)::int` })
    .from(orders)
    .where(and(eq(orders.status, "paid"), gte(orders.reviewedAt, new Date(Date.now() - 30 * 86_400_000)), learner(orders.userId)));

  // Từng bài: bắt đầu / hoàn thành / điểm / bước hay bỏ dở
  const lessonRows = await db
    .select({
      slug: lessonProgress.lessonSlug,
      started: count(),
      completed: sql<number>`count(${lessonProgress.completedAt})::int`,
      avgScore: sql<number | null>`round(avg(${lessonProgress.bestScore}) filter (where ${lessonProgress.bestScore} > 0))::int`,
    })
    .from(lessonProgress)
    .where(learner(lessonProgress.userId))
    .groupBy(lessonProgress.lessonSlug);
  const unfinished = await db
    .select({ slug: lessonProgress.lessonSlug, stepsDone: lessonProgress.stepsDone })
    .from(lessonProgress)
    .where(and(sql`${lessonProgress.completedAt} is null`, learner(lessonProgress.userId)));
  const stuck = new Map<string, Map<string, number>>();
  for (const r of unfinished) {
    const lesson = getLesson(r.slug);
    if (!lesson) continue;
    const next = stepsFor(lesson).find((st) => !r.stepsDone.includes(st.id));
    if (!next) continue;
    const m = stuck.get(r.slug) ?? new Map<string, number>();
    m.set(next.label, (m.get(next.label) ?? 0) + 1);
    stuck.set(r.slug, m);
  }
  const bySlug = new Map(lessonRows.map((r) => [r.slug, r]));
  const lessons: LessonStat[] = allLessons.map((l) => {
    const r = bySlug.get(l.slug);
    const top = [...(stuck.get(l.slug) ?? new Map<string, number>())].sort((a, b) => b[1] - a[1])[0];
    return {
      slug: l.slug,
      number: l.number,
      kind: l.kind,
      title: l.title,
      free: isFreeLesson(l),
      started: r?.started ?? 0,
      completed: r?.completed ?? 0,
      avgScore: r?.avgScore ?? null,
      stuckAt: top ? { label: top[0], count: top[1] } : null,
    };
  });

  // Bài kiểm tra chặng
  const testRows = await db
    .select({
      unitId: unitTests.unitId,
      takers: count(),
      attempts: sql<number>`sum(${unitTests.attempts})::int`,
      passed: sql<number>`count(${unitTests.passedAt})::int`,
      avgBest: sql<number>`round(avg(${unitTests.bestScore}))::int`,
    })
    .from(unitTests)
    .where(learner(unitTests.userId))
    .groupBy(unitTests.unitId);
  const testsByUnit = new Map(testRows.map((r) => [r.unitId, r]));
  const tests = units.map((u) => {
    const r = testsByUnit.get(u.id);
    return { id: u.id, title: u.title, takers: r?.takers ?? 0, attempts: r?.attempts ?? 0, passed: r?.passed ?? 0, avgBest: r?.avgBest ?? null };
  });

  // Từ hay quên nhất (theo số lần quên trong flashcard)
  const hardRows = await db
    .select({
      wordId: reviewCards.wordId,
      lapses: sql<number>`sum(${reviewCards.lapses})::int`,
      learners: sql<number>`count(*) filter (where ${reviewCards.lapses} > 0)::int`,
    })
    .from(reviewCards)
    .where(learner(reviewCards.userId))
    .groupBy(reviewCards.wordId)
    .having(sql`sum(${reviewCards.lapses}) > 0`)
    .orderBy(sql`sum(${reviewCards.lapses}) desc`)
    .limit(10);
  const hardWords = hardRows.flatMap((r) => {
    const hit = getWord(r.wordId);
    return hit ? [{ ...r, hanzi: hit.word.hanzi, pinyin: hit.word.pinyin, meaning: hit.word.meaning, lesson: hit.lesson.number }] : [];
  });

  return {
    totalUsers,
    newUsers7,
    activeToday,
    active7,
    active30,
    learners,
    returning,
    revenue30,
    days,
    funnel,
    lessons,
    tests,
    hardWords,
  };
}

export { getLesson };
