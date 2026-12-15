import { setRemindEmail, verifyUnsubscribe } from "@/server/reminders";

/** Huỷ một chạm từ nút "Huỷ đăng ký" của Gmail/Yahoo (RFC 8058: POST tới link trong header List-Unsubscribe) */
export async function POST(request: Request) {
  const url = new URL(request.url);
  const userId = url.searchParams.get("u") ?? "";
  const token = url.searchParams.get("t") ?? "";
  if (!userId || !verifyUnsubscribe(userId, token)) return new Response("Link không hợp lệ", { status: 400 });
  await setRemindEmail(userId, false);
  return new Response("Đã tắt email nhắc học");
}
