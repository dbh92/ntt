import "server-only";
import { site } from "@/config/site";

type Mail = {
  to: string;
  subject: string;
  heading: string;
  paragraphs: string[];
  button?: { label: string; url: string };
  footnote?: string;
  /** Huỷ nhận loại email này: `page` hiện cuối email, `oneClick` nhận POST một chạm từ Gmail (header List-Unsubscribe) */
  unsubscribe?: { page: string; oneClick: string };
};

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Mẫu email đơn giản, đúng màu thương hiệu, hiển thị tốt trên Gmail / Outlook. */
function render({ heading, paragraphs, button, footnote, unsubscribe }: Mail) {
  const html = `<!doctype html><html lang="vi"><body style="margin:0;background:#faf6ef;font-family:Arial,Helvetica,sans-serif;color:#1f1a17">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border:1px solid #ebe2d4;border-radius:20px;padding:32px">
<tr><td>
<div style="display:inline-block;width:40px;height:40px;line-height:40px;text-align:center;border-radius:11px;background:#c8372d;color:#fff;font-size:24px;font-weight:bold">中</div>
<span style="font-size:17px;font-weight:800;vertical-align:middle;margin-left:8px">${escape(site.name)}</span>
<h1 style="font-size:22px;margin:24px 0 12px">${escape(heading)}</h1>
${paragraphs.map((p) => `<p style="font-size:15px;line-height:1.6;margin:0 0 12px;color:#4a413b">${escape(p)}</p>`).join("")}
${button ? `<p style="margin:24px 0"><a href="${escape(button.url)}" style="display:inline-block;background:#c8372d;color:#fff;text-decoration:none;font-weight:bold;padding:13px 24px;border-radius:14px">${escape(button.label)}</a></p>` : ""}
${footnote ? `<p style="font-size:13px;color:#998e84;margin-top:24px">${escape(footnote)}</p>` : ""}
${unsubscribe ? `<p style="font-size:13px;color:#998e84;margin:4px 0 0"><a href="${escape(unsubscribe.page)}" style="color:#998e84">Tắt email nhắc học</a></p>` : ""}
</td></tr></table></td></tr></table></body></html>`;
  const text = [heading, ...paragraphs, button ? `${button.label}: ${button.url}` : "", footnote ?? "", unsubscribe ? `Tắt email nhắc học: ${unsubscribe.page}` : ""]
    .filter(Boolean)
    .join("\n\n");
  return { html, text };
}

/**
 * Gửi email qua Resend nếu có RESEND_API_KEY; nếu chưa có thì in nội dung ra terminal
 * (để chạy trên máy vẫn dùng được: ví dụ copy link đặt lại mật khẩu).
 */
export async function sendEmail(mail: Mail) {
  const { html, text } = render(mail);
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info(`\n───── Email (chưa cấu hình RESEND_API_KEY nên chỉ in ra đây) ─────\nĐến: ${mail.to}\nTiêu đề: ${mail.subject}\n\n${text}\n──────────────────────────────────────────────\n`);
    return;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? `${site.name} <onboarding@resend.dev>`,
        to: mail.to,
        subject: mail.subject,
        html,
        text,
        // Gmail/Yahoo hiện nút "Huỷ đăng ký" và gửi POST một chạm tới link này
        ...(mail.unsubscribe && {
          headers: { "List-Unsubscribe": `<${mail.unsubscribe.oneClick}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
        }),
      }),
    });
    if (!res.ok) console.error("[email] Resend lỗi", res.status, await res.text());
  } catch (e) {
    console.error("[email] Không gửi được", e);
  }
}

export const emailEnabled = () => Boolean(process.env.RESEND_API_KEY);
