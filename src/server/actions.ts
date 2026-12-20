"use server";

import { revalidatePath } from "next/cache";
import { and, eq, gt, inArray, sql } from "drizzle-orm";
import type { Grade } from "ts-fsrs";
import { getDb } from "./db";
import { lessonProgress, membership, mockExams, orders, reviewCards, storyReads, unitTests, user, userStats } from "./db/schema";
import { sendEmail } from "./email";
import { sendStreakReminders, setRemindEmail, verifyUnsubscribe, type ReminderResult } from "./reminders";
import { formatDateVi, formatVnd, vnDay } from "@/lib/dates";
import { canAccess, canAccessExam, canAccessStory, canAccessUnit, getCurrentUser, recordActivity, requireAdmin } from "./data";
import { buildMockExam, EXAMS, isExamLevel, maxScore, scoreExam, sectionSize, type ExamItem, type ExamLevel } from "@/lib/mock-exam";
import { firstLessonOf, getLesson, getStory, getUnit, getWord, levelLessons, levelWordPool } from "@/content";
import { storyXp } from "@/lib/story";
import { buildStage, isPlacementStage, type PlacementStageId } from "@/lib/placement";
import { PASS_SCORE, PRACTICE_SIZE } from "@/lib/quiz";
import { DRILL_SIZE } from "@/lib/tone-drill";
import { isStepValid, stepsFor } from "@/lib/lesson-steps";
import { deserializeCard, newCard, scheduler, serializeCard } from "@/lib/srs";
import { dailyGoals, pricing, siteUrl, type PaidPlan } from "@/config/site";

type Result<T = object> = ({ ok: true } & T) | { ok: false; reason: "auth" | "locked" | "invalid" | "notfound" };

/**
 * Thời điểm học thật. Khi học offline, kết quả được gửi lại lúc có mạng kèm thời điểm học,
 * để chuỗi ngày tính đúng ngày. Chỉ nhận thời điểm trong 3 ngày gần đây, không nhận tương lai.
 */
function studiedAt(at?: unknown): Date {
  const now = Date.now();
  const t = typeof at === "string" ? Date.parse(at) : NaN;
  if (!Number.isFinite(t) || t > now + 5 * 60_000 || t < now - 3 * 86_400_000) return new Date(now);
  return new Date(Math.min(t, now));
}

/* ------------------------------ Tiến độ bài học ------------------------------ */

export async function saveLessonStep(
  slug: string,
  step: string,
  score?: number,
  at?: string,
): Promise<Result<{ xp: number; completed: boolean; newWords: number }>> {
  const me = await getCurrentUser();
  const time = studiedAt(at);
  if (!me) return { ok: false, reason: "auth" };
  const lesson = getLesson(slug);
  if (!lesson) return { ok: false, reason: "notfound" };
  if (!canAccess(lesson, me)) return { ok: false, reason: "locked" };
  if (!isStepValid(lesson, step)) return { ok: false, reason: "invalid" };

  const safeScore = typeof score === "number" ? Math.max(0, Math.min(100, Math.round(score))) : undefined;
  const db = await getDb();
  const [row] = await db
    .select()
    .from(lessonProgress)
    .where(and(eq(lessonProgress.userId, me.id), eq(lessonProgress.lessonSlug, slug)))
    .limit(1);

  const before = new Set(row?.stepsDone ?? []);
  const firstTime = !before.has(step);
  before.add(step);
  const stepsDone = [...before];
  const allSteps = stepsFor(lesson).map((s) => s.id);
  const nowComplete = allSteps.every((s) => before.has(s));
  const completedAt = row?.completedAt ?? (nowComplete ? time : null);
  const bestScore = Math.max(row?.bestScore ?? 0, safeScore ?? 0);

  await db
    .insert(lessonProgress)
    .values({ userId: me.id, lessonSlug: slug, stepsDone, bestScore, completedAt })
    .onConflictDoUpdate({
      target: [lessonProgress.userId, lessonProgress.lessonSlug],
      set: { stepsDone, bestScore, completedAt },
    });

  // Thêm từ vựng của bài vào bộ thẻ ôn tập khi học xong phần từ vựng
  let newWords = 0;
  if (lesson.kind === "hsk" && step === "vocab") {
    const now = new Date();
    for (const word of lesson.words) {
      const card = newCard(now);
      const inserted = await db
        .insert(reviewCards)
        .values({ userId: me.id, wordId: word.id, lessonSlug: slug, card: serializeCard(card), due: card.due })
        .onConflictDoNothing()
        .returning({ wordId: reviewCards.wordId });
      newWords += inserted.length;
    }
  }

  let xp = firstTime ? 10 : 2;
  if (safeScore !== undefined) xp += Math.round(safeScore / 10);
  if (nowComplete && !row?.completedAt) xp += 20;
  await recordActivity(me.id, xp, vnDay(time));

  revalidatePath("/", "layout");
  return { ok: true, xp, completed: nowComplete, newWords };
}

/* ---------------------------- Kiểm tra cuối chặng ---------------------------- */

export async function saveUnitTest(
  unitId: string,
  score: number,
  at?: string,
): Promise<Result<{ xp: number; passed: boolean; firstPass: boolean; best: number }>> {
  const me = await getCurrentUser();
  const time = studiedAt(at);
  if (!me) return { ok: false, reason: "auth" };
  const unit = getUnit(unitId);
  if (!unit) return { ok: false, reason: "notfound" };
  if (!canAccessUnit(unit, me)) return { ok: false, reason: "locked" };
  if (typeof score !== "number" || !Number.isFinite(score)) return { ok: false, reason: "invalid" };
  const safe = Math.max(0, Math.min(100, Math.round(score)));

  const db = await getDb();
  const [row] = await db
    .select()
    .from(unitTests)
    .where(and(eq(unitTests.userId, me.id), eq(unitTests.unitId, unitId)))
    .limit(1);
  const passed = safe >= PASS_SCORE;
  const firstPass = passed && !row?.passedAt;
  const best = Math.max(row?.bestScore ?? 0, safe);
  const values = { bestScore: best, lastScore: safe, attempts: (row?.attempts ?? 0) + 1, passedAt: row?.passedAt ?? (passed ? time : null) };
  await db
    .insert(unitTests)
    .values({ userId: me.id, unitId, ...values })
    .onConflictDoUpdate({ target: [unitTests.userId, unitTests.unitId], set: values });

  // Thưởng: điểm/5, cộng 30 XP cho lần đầu đạt
  const xp = Math.round(safe / 5) + (firstPass ? 30 : 0);
  await recordActivity(me.id, xp, vnDay(time));
  revalidatePath("/", "layout");
  return { ok: true, xp, passed, firstPass, best };
}

/* -------------------------------- Truyện đọc -------------------------------- */

/** Lưu một lượt đọc truyện (đã làm câu hỏi đọc hiểu). XP xem `storyXp`. */
export async function saveStory(
  slug: string,
  correct: number,
  at?: string,
): Promise<Result<{ xp: number; firstTime: boolean; bestCorrect: number }>> {
  const me = await getCurrentUser();
  const time = studiedAt(at);
  if (!me) return { ok: false, reason: "auth" };
  const story = getStory(slug);
  if (!story) return { ok: false, reason: "notfound" };
  if (!canAccessStory(story, me)) return { ok: false, reason: "locked" };
  const total = story.questions.length;
  if (!Number.isInteger(correct) || correct < 0 || correct > total) return { ok: false, reason: "invalid" };

  const db = await getDb();
  const [row] = await db
    .select()
    .from(storyReads)
    .where(and(eq(storyReads.userId, me.id), eq(storyReads.storySlug, slug)))
    .limit(1);
  const firstTime = !row;
  const bestCorrect = Math.max(row?.bestCorrect ?? 0, correct);
  await db
    .insert(storyReads)
    .values({ userId: me.id, storySlug: slug, bestCorrect, total, reads: 1, completedAt: time })
    .onConflictDoUpdate({
      target: [storyReads.userId, storyReads.storySlug],
      set: { bestCorrect, total, reads: sql`${storyReads.reads} + 1` },
    });

  const xp = storyXp(correct, firstTime);
  await recordActivity(me.id, xp, vnDay(time));
  revalidatePath("/", "layout");
  return { ok: true, xp, firstTime, bestCorrect };
}

/* ---------------------------------- Thi thử ---------------------------------- */

/** Đề thi thử mới (nút "Làm đề khác") */
export async function newMockExam(level: ExamLevel): Promise<Result<{ items: ExamItem[] }>> {
  const me = await getCurrentUser();
  if (!me) return { ok: false, reason: "auth" };
  if (!isExamLevel(level)) return { ok: false, reason: "notfound" };
  if (!canAccessExam(level, me)) return { ok: false, reason: "locked" };
  return { ok: true, items: buildMockExam(level, levelLessons(level), levelWordPool(level)) };
}

/**
 * Lưu một lượt thi thử. Điểm tính lại trên máy chủ từ số câu đúng mỗi phần (Nghe, Đọc, Viết).
 * Tối đa 20 XP, tỉ lệ với điểm. Từ trả lời sai được đưa về hàng ôn tập ngay.
 */
export async function saveMockExam(
  level: ExamLevel,
  listeningCorrect: number,
  readingCorrect: number,
  writingCorrect: number,
  seconds: number,
  wrongWordIds: string[],
  at?: string,
): Promise<Result<{ xp: number; listening: number; reading: number; writing: number | null; total: number; passed: boolean; best: number }>> {
  const me = await getCurrentUser();
  const time = studiedAt(at);
  if (!me) return { ok: false, reason: "auth" };
  if (!isExamLevel(level)) return { ok: false, reason: "notfound" };
  if (!canAccessExam(level, me)) return { ok: false, reason: "locked" };
  const nL = sectionSize(level, "listening");
  const nR = sectionSize(level, "reading");
  const nW = sectionSize(level, "writing");
  const okCount = (n: unknown, max: number) => Number.isInteger(n) && (n as number) >= 0 && (n as number) <= max;
  if (!okCount(listeningCorrect, nL) || !okCount(readingCorrect, nR) || !okCount(writingCorrect, nW) || !Array.isArray(wrongWordIds))
    return { ok: false, reason: "invalid" };
  const secs = Number.isFinite(seconds) ? Math.max(0, Math.min(Math.round(seconds), EXAMS[level].minutes * 60 + 120)) : 0;
  const score = scoreExam(level, { listening: listeningCorrect, reading: readingCorrect, writing: writingCorrect });

  const db = await getDb();
  const [{ best }] = await db
    .select({ best: sql<number>`coalesce(max(${mockExams.total}), 0)` })
    .from(mockExams)
    .where(and(eq(mockExams.userId, me.id), eq(mockExams.level, level)));
  await db.insert(mockExams).values({
    id: crypto.randomUUID(),
    userId: me.id,
    level,
    listening: score.listening,
    reading: score.reading,
    writing: score.writing,
    total: score.total,
    seconds: secs,
    takenAt: time,
  });

  const ids = [...new Set(wrongWordIds.filter((id) => typeof id === "string" && getWord(id)))].slice(0, nL + nR + nW);
  if (ids.length > 0) {
    const now = new Date();
    await db
      .update(reviewCards)
      .set({ due: now })
      .where(and(eq(reviewCards.userId, me.id), inArray(reviewCards.wordId, ids), gt(reviewCards.due, now)));
  }

  const xp = Math.round((score.total / maxScore(level)) * 20);
  await recordActivity(me.id, xp, vnDay(time));
  revalidatePath("/", "layout");
  return { ok: true, xp, ...score, best: Math.max(Number(best), score.total) };
}

/* ---------------------------- Kiểm tra đầu vào ---------------------------- */

/** Câu hỏi một phần của bài kiểm tra đầu vào. Ai cũng làm được, không cần đăng nhập. */
export async function placementStage(stage: PlacementStageId): Promise<Result<{ items: ExamItem[] }>> {
  if (!isPlacementStage(stage)) return { ok: false, reason: "invalid" };
  return { ok: true, items: buildStage(stage, (level) => ({ lessons: levelLessons(level), pool: levelWordPool(level) })) };
}

/**
 * Lưu kết quả kiểm tra đầu vào: học tiếp từ bài đầu tiên của phần `stage`, các bài trước đó được bỏ qua
 * khi chọn "bài tiếp theo" (vẫn học lại được). null = học từ đầu.
 */
export async function savePlacement(stage: PlacementStageId | null): Promise<Result<{ start: string | null }>> {
  const me = await getCurrentUser();
  if (!me) return { ok: false, reason: "auth" };
  if (stage !== null && !isPlacementStage(stage)) return { ok: false, reason: "invalid" };
  const start = stage === null || stage === "pinyin" ? null : firstLessonOf(stage).slug;
  const db = await getDb();
  await db.insert(userStats).values({ userId: me.id, startLesson: start }).onConflictDoUpdate({ target: userStats.userId, set: { startLesson: start } });
  revalidatePath("/", "layout");
  return { ok: true, start };
}

/* ------------------------------ Luyện tập nhanh ------------------------------ */

/**
 * Lưu kết quả một lượt luyện tập nhanh: +1 XP mỗi câu đúng.
 * Từ trả lời sai được đưa về hàng ôn tập ngay (đến hạn bây giờ), để học viên gặp lại trong phiên ôn.
 */
export async function savePractice(
  correct: number,
  wrongWordIds: string[],
  kind: "quiz" | "dictation" = "quiz",
  at?: string,
): Promise<Result<{ xp: number; requeued: number }>> {
  const me = await getCurrentUser();
  const time = studiedAt(at);
  if (!me) return { ok: false, reason: "auth" };
  if (!Number.isInteger(correct) || correct < 0 || correct > PRACTICE_SIZE || !Array.isArray(wrongWordIds) || (kind !== "quiz" && kind !== "dictation"))
    return { ok: false, reason: "invalid" };
  const ids = [...new Set(wrongWordIds.filter((id) => typeof id === "string"))].slice(0, PRACTICE_SIZE);

  let requeued = 0;
  if (ids.length > 0) {
    const db = await getDb();
    const now = new Date();
    const rows = await db
      .update(reviewCards)
      .set({ due: now })
      .where(and(eq(reviewCards.userId, me.id), inArray(reviewCards.wordId, ids), gt(reviewCards.due, now)))
      .returning({ wordId: reviewCards.wordId });
    requeued = rows.length;
  }
  await recordActivity(me.id, correct, vnDay(time));
  const db = await getDb();
  await db
    .update(userStats)
    .set({
      practiceSessions: sql`${userStats.practiceSessions} + 1`,
      ...(kind === "dictation" ? { dictationCorrect: sql`${userStats.dictationCorrect} + ${correct}` } : {}),
    })
    .where(eq(userStats.userId, me.id));
  revalidatePath("/", "layout");
  return { ok: true, xp: correct, requeued };
}

/** Luyện tai thanh điệu: mỗi câu đúng 1 XP */
export async function saveToneDrill(correct: number, mode: "single" | "pair" = "single", at?: string): Promise<Result<{ xp: number }>> {
  const me = await getCurrentUser();
  const time = studiedAt(at);
  if (!me) return { ok: false, reason: "auth" };
  if (!Number.isInteger(correct) || correct < 0 || correct > DRILL_SIZE || (mode !== "single" && mode !== "pair")) return { ok: false, reason: "invalid" };
  await recordActivity(me.id, correct, vnDay(time));
  const db = await getDb();
  await db
    .update(userStats)
    .set({
      practiceSessions: sql`${userStats.practiceSessions} + 1`,
      toneCorrect: sql`${userStats.toneCorrect} + ${correct}`,
      ...(mode === "pair" && correct === DRILL_SIZE ? { tonePerfectPair: true } : {}),
    })
    .where(eq(userStats.userId, me.id));
  revalidatePath("/", "layout");
  return { ok: true, xp: correct };
}

/* ---------------------------------- Ôn tập ---------------------------------- */

export async function reviewWord(wordId: string, grade: Grade, at?: string): Promise<Result<{ due: string }>> {
  const me = await getCurrentUser();
  const time = studiedAt(at);
  if (!me) return { ok: false, reason: "auth" };
  if (![1, 2, 3, 4].includes(grade)) return { ok: false, reason: "invalid" };
  if (!getWord(wordId)) return { ok: false, reason: "notfound" };

  const db = await getDb();
  const [row] = await db
    .select()
    .from(reviewCards)
    .where(and(eq(reviewCards.userId, me.id), eq(reviewCards.wordId, wordId)))
    .limit(1);
  if (!row) return { ok: false, reason: "notfound" };

  const { card } = scheduler.next(deserializeCard(row.card), time, grade);
  await db
    .update(reviewCards)
    .set({ card: serializeCard(card), due: card.due, reps: card.reps, lapses: card.lapses })
    .where(and(eq(reviewCards.userId, me.id), eq(reviewCards.wordId, wordId)));
  await recordActivity(me.id, 2, vnDay(time));
  return { ok: true, due: card.due.toISOString() };
}

/** Gọi khi rời trang ôn tập để làm mới số thẻ đến hạn trên thanh điều hướng */
export async function finishReviewSession() {
  revalidatePath("/", "layout");
}

/* --------------------------------- Đơn hàng --------------------------------- */

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function orderCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return "NTT" + [...bytes].map((b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join("");
}

export async function createOrder(plan: PaidPlan): Promise<Result<{ code: string }>> {
  const me = await getCurrentUser();
  if (!me) return { ok: false, reason: "auth" };
  if (!(plan in pricing)) return { ok: false, reason: "invalid" };
  const db = await getDb();

  const [pending] = await db
    .select()
    .from(orders)
    .where(and(eq(orders.userId, me.id), eq(orders.plan, plan), eq(orders.status, "pending")))
    .limit(1);
  if (pending) return { ok: true, code: pending.code };

  const code = orderCode();
  await db.insert(orders).values({ id: crypto.randomUUID(), code, userId: me.id, plan, amount: pricing[plan].price });
  revalidatePath("/nang-cap");
  return { ok: true, code };
}

export async function cancelOrder(id: string): Promise<Result> {
  const me = await getCurrentUser();
  if (!me) return { ok: false, reason: "auth" };
  const db = await getDb();
  await db
    .update(orders)
    .set({ status: "cancelled" })
    .where(and(eq(orders.id, id), eq(orders.userId, me.id), eq(orders.status, "pending")));
  revalidatePath("/nang-cap");
  return { ok: true };
}

/* ---------------------------------- Admin ---------------------------------- */

async function grantPlan(userId: string, plan: PaidPlan) {
  const db = await getDb();
  const [m] = await db.select().from(membership).where(eq(membership.userId, userId)).limit(1);
  if (plan === "lifetime" || m?.plan === "lifetime") {
    await db
      .insert(membership)
      .values({ userId, plan: "lifetime", premiumUntil: null })
      .onConflictDoUpdate({ target: membership.userId, set: { plan: "lifetime", premiumUntil: null } });
    return;
  }
  const base = m?.premiumUntil && m.premiumUntil.getTime() > Date.now() ? new Date(m.premiumUntil) : new Date();
  base.setMonth(base.getMonth() + (pricing.monthly.months ?? 1));
  await db
    .insert(membership)
    .values({ userId, plan: "monthly", premiumUntil: base })
    .onConflictDoUpdate({ target: membership.userId, set: { plan: "monthly", premiumUntil: base } });
}

export async function approveOrder(id: string): Promise<Result> {
  const admin = await requireAdmin();
  const db = await getDb();
  // Chuyển trạng thái và kiểm tra "pending" trong cùng một câu lệnh: bấm Duyệt hai lần (hoặc hai admin
  // cùng duyệt) thì chỉ một lần đổi được đơn, nên Premium không bị cộng hai lần.
  const [order] = await db
    .update(orders)
    .set({ status: "paid", reviewedAt: new Date(), reviewedBy: admin.email })
    .where(and(eq(orders.id, id), eq(orders.status, "pending")))
    .returning();
  if (!order) return { ok: false, reason: "invalid" };
  await grantPlan(order.userId, order.plan);
  const [u] = await db.select({ email: user.email, name: user.name }).from(user).where(eq(user.id, order.userId)).limit(1);
  const [m] = await db.select().from(membership).where(eq(membership.userId, order.userId)).limit(1);
  if (u) {
    void sendEmail({
      to: u.email,
      subject: "Premium đã được kích hoạt",
      heading: `Chào ${u.name}, Premium của bạn đã sẵn sàng!`,
      paragraphs: [
        `Chúng tôi đã nhận thanh toán ${formatVnd(order.amount)} cho đơn ${order.code}.`,
        m?.plan === "lifetime"
          ? "Bạn đã có Premium trọn đời: mở toàn bộ bài học hiện tại và các khoá sau này."
          : `Premium có hiệu lực đến ngày ${m?.premiumUntil ? formatDateVi(m.premiumUntil) : "?"}.`,
      ],
      button: { label: "Vào học ngay", url: `${siteUrl()}/hoc` },
    });
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function rejectOrder(id: string): Promise<Result> {
  const admin = await requireAdmin();
  const db = await getDb();
  await db
    .update(orders)
    .set({ status: "rejected", reviewedAt: new Date(), reviewedBy: admin.email })
    .where(and(eq(orders.id, id), eq(orders.status, "pending")));
  revalidatePath("/admin");
  return { ok: true };
}

export async function setUserPlan(userId: string, plan: "free" | PaidPlan): Promise<Result> {
  await requireAdmin();
  const db = await getDb();
  if (plan === "free") {
    await db
      .insert(membership)
      .values({ userId, plan: "free", premiumUntil: null })
      .onConflictDoUpdate({ target: membership.userId, set: { plan: "free", premiumUntil: null } });
  } else {
    await grantPlan(userId, plan);
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

/* --------------------------------- Tài khoản --------------------------------- */

/* ------------------------------- Email nhắc học ------------------------------- */

export async function setReminder(on: boolean): Promise<Result> {
  const me = await getCurrentUser();
  if (!me) return { ok: false, reason: "auth" };
  await setRemindEmail(me.id, on);
  revalidatePath("/tai-khoan");
  return { ok: true };
}

/** Từ link "Tắt email nhắc học" trong email: không cần đăng nhập, xác thực bằng chữ ký */
export async function unsubscribeReminders(userId: string, token: string): Promise<Result> {
  if (typeof userId !== "string" || typeof token !== "string" || !verifyUnsubscribe(userId, token)) return { ok: false, reason: "invalid" };
  await setRemindEmail(userId, false);
  return { ok: true };
}

/** Admin bấm gửi ngay (để thử, hoặc khi chưa cài lịch chạy tự động) */
export async function sendRemindersNow(): Promise<Result<ReminderResult>> {
  await requireAdmin();
  return { ok: true, ...(await sendStreakReminders()) };
}

export async function setDailyGoal(goal: number): Promise<Result> {
  const me = await getCurrentUser();
  if (!me) return { ok: false, reason: "auth" };
  if (!dailyGoals.some((g) => g.xp === goal)) return { ok: false, reason: "invalid" };
  const db = await getDb();
  await db.insert(userStats).values({ userId: me.id, dailyGoal: goal }).onConflictDoUpdate({ target: userStats.userId, set: { dailyGoal: goal } });
  revalidatePath("/", "layout");
  return { ok: true };
}
