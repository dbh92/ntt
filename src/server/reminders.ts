import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { and, eq, gte, lte, count, sql } from "drizzle-orm";
import { getDb } from "./db";
import { activityDays, reviewCards, user, userStats } from "./db/schema";
import { sendEmail } from "./email";
import { computeStreak } from "./data";
import { addDays, vnDay } from "@/lib/dates";
import { siteUrl } from "@/config/site";

/* ----------------------------- Link huỷ nhận email ----------------------------- */

function secret() {
  return process.env.BETTER_AUTH_SECRET || "dev-secret-chi-dung-tren-may";
}

/** Chữ ký cho link huỷ: không cần đăng nhập nhưng người khác không đoán được */
export function unsubscribeToken(userId: string) {
  return createHmac("sha256", secret()).update(`remind:${userId}`).digest("base64url");
}

export function verifyUnsubscribe(userId: string, token: string) {
  const a = Buffer.from(unsubscribeToken(userId));
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function unsubscribeLinks(userId: string) {
  const q = `u=${encodeURIComponent(userId)}&t=${unsubscribeToken(userId)}`;
  return { page: `${siteUrl()}/huy-nhac-hoc?${q}`, oneClick: `${siteUrl()}/api/huy-nhac-hoc?${q}` };
}

/** Bật/tắt email nhắc học */
export async function setRemindEmail(userId: string, on: boolean) {
  const db = await getDb();
  // Bỏ qua tài khoản đã bị xoá (link cũ trong email)
  const [exists] = await db.select({ id: user.id }).from(user).where(eq(user.id, userId)).limit(1);
  if (!exists) return;
  await db.insert(userStats).values({ userId }).onConflictDoNothing();
  await db.update(userStats).set({ remindEmail: on }).where(eq(userStats.userId, userId));
}

/* --------------------------------- Gửi nhắc học --------------------------------- */

const CHEERS = [
  { zh: "加油！", py: "Jiāyóu!", vi: "Cố lên!" },
  { zh: "每天进步一点点。", py: "Měitiān jìnbù yìdiǎndiǎn.", vi: "Mỗi ngày tiến bộ một chút." },
  { zh: "学而时习之。", py: "Xué ér shí xí zhī.", vi: "Học mà thường xuyên ôn luyện (Luận Ngữ)." },
  { zh: "慢慢来，比较快。", py: "Mànmàn lái, bǐjiào kuài.", vi: "Chậm mà chắc, hoá ra lại nhanh." },
];

/** Người cần nhắc hôm nay: hôm qua có học, hôm nay chưa học, đang bật nhắc, hôm nay chưa được nhắc */
async function findPending(today: string) {
  const db = await getDb();
  const yesterday = addDays(today, -1);
  return db
    .select({ id: user.id, name: user.name, email: user.email })
    .from(activityDays)
    .innerJoin(user, eq(user.id, activityDays.userId))
    .innerJoin(userStats, eq(userStats.userId, activityDays.userId))
    .where(
      and(
        eq(activityDays.day, yesterday),
        eq(userStats.remindEmail, true),
        sql`${userStats.lastRemindedOn} is distinct from ${today}`,
        sql`not exists (select 1 from ${activityDays} a2 where a2.user_id = ${activityDays.userId} and a2.day = ${today})`,
      ),
    );
}

/** Cho trang admin: hôm nay còn bao nhiêu người chưa được nhắc */
export async function countPendingReminders() {
  return (await findPending(vnDay())).length;
}

export type ReminderResult = { candidates: number; sent: number };

/**
 * Gửi email cho người hôm qua có học nhưng hôm nay (giờ VN) chưa học, để giữ chuỗi ngày.
 * Mỗi người tối đa 1 email/ngày, kể cả khi hàm được gọi nhiều lần.
 * Nên gọi 1 lần mỗi tối, khoảng 19–20 giờ (xem /api/cron/nhac-hoc).
 */
export async function sendStreakReminders(): Promise<ReminderResult> {
  const db = await getDb();
  const today = vnDay();
  const candidates = await findPending(today);

  let sent = 0;
  for (const c of candidates) {
    // "Giữ chỗ" trước khi gửi để hai lần chạy song song không gửi trùng
    const claimed = await db
      .update(userStats)
      .set({ lastRemindedOn: today })
      .where(and(eq(userStats.userId, c.id), sql`${userStats.lastRemindedOn} is distinct from ${today}`))
      .returning({ userId: userStats.userId });
    if (claimed.length === 0) continue;

    const days = await db
      .select({ day: activityDays.day })
      .from(activityDays)
      .where(and(eq(activityDays.userId, c.id), gte(activityDays.day, addDays(today, -400))));
    const streak = computeStreak(new Set(days.map((d) => d.day)), today);
    const [{ value: due }] = await db
      .select({ value: count() })
      .from(reviewCards)
      .where(and(eq(reviewCards.userId, c.id), lte(reviewCards.due, new Date())));

    const cheer = CHEERS[(streak + c.id.length) % CHEERS.length];
    const firstName = c.name.trim().split(/\s+/).at(-1) || c.name;
    await sendEmail({
      to: c.email,
      subject: streak > 1 ? `🔥 Đừng để mất chuỗi ${streak} ngày học tiếng Trung` : "🔥 Học tiếp hôm nay để bắt đầu chuỗi ngày nhé",
      heading: streak > 1 ? `${firstName} ơi, chuỗi ${streak} ngày đang chờ bạn!` : `${firstName} ơi, hôm nay mình học tiếp nhé!`,
      paragraphs: [
        "Hôm nay bạn chưa học. Chỉ cần 5 phút: một lượt luyện nhanh 10 câu là đủ giữ chuỗi.",
        ...(due > 0 ? [`Bạn đang có ${due} thẻ từ vựng đến hạn ôn. Ôn đúng lúc là cách nhớ lâu nhất.`] : []),
        `${cheer.zh} (${cheer.py}) – ${cheer.vi}`,
      ],
      button: due > 0 ? { label: "Ôn tập ngay", url: `${siteUrl()}/on-tap` } : { label: "Học tiếp", url: `${siteUrl()}/hoc` },
      footnote: "Bạn nhận email này vì đã bật nhắc học khi sắp mất chuỗi ngày.",
      unsubscribe: unsubscribeLinks(c.id),
    });
    sent++;
  }
  return { candidates: candidates.length, sent };
}
