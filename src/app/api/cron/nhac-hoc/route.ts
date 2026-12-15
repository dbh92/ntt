import { sendStreakReminders } from "@/server/reminders";

/**
 * Gửi email nhắc học cho người sắp mất chuỗi ngày.
 * Gọi mỗi tối khoảng 19–20 giờ (giờ VN) bằng một lịch chạy tự động (cron), kèm header:
 *   Authorization: Bearer <CRON_SECRET>
 * Vercel Cron tự gửi header này khi đã đặt biến CRON_SECRET.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return Response.json({ error: "Chưa đặt CRON_SECRET" }, { status: 503 });
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Không có quyền" }, { status: 401 });
  }
  const result = await sendStreakReminders();
  return Response.json(result);
}
