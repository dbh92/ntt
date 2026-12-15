"use client";

import { CheckCircle2, Eye, EyeOff, Loader2, MailCheck, Terminal } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button, LinkButton } from "@/components/ui/button";

export const inputCls =
  "h-13 w-full rounded-2xl border border-line bg-card px-4 text-base outline-none transition placeholder:text-ink-faint focus:border-brand focus:ring-4 focus:ring-brand/10";

/** Ô mật khẩu có nút hiện/ẩn – nút nằm ngoài <label> để tên ô đọc đúng */
export function PasswordField({ id, label, name, autoComplete, placeholder }: { id: string; label: string; name: string; autoComplete: string; placeholder?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <input id={id} name={name} type={show ? "text" : "password"} autoComplete={autoComplete} placeholder={placeholder} minLength={8} required className={inputCls + " pr-12"} />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute top-1/2 right-3 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-ink-faint hover:text-ink"
          aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        >
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
    </div>
  );
}

export function ForgotPasswordForm({ devMode }: { devMode: boolean }) {
  const [sent, setSent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Email không hợp lệ.");
    setError(null);
    setLoading(true);
    const res = await authClient.requestPasswordReset({ email, redirectTo: "/dat-lai-mat-khau" });
    setLoading(false);
    if (res.error && res.error.status === 429) return setError("Bạn thử quá nhiều lần. Vui lòng đợi một chút.");
    // Luôn báo "đã gửi" kể cả email không tồn tại → không lộ ai có tài khoản
    setSent(email);
  }

  if (sent) {
    return (
      <div>
        <div className="grid size-14 place-items-center rounded-2xl bg-jade-soft text-jade">
          <MailCheck className="size-7" />
        </div>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight">Kiểm tra hộp thư</h1>
        <p className="mt-2 text-ink-soft">
          Nếu <b className="text-ink">{sent}</b> có tài khoản, chúng tôi đã gửi link đặt lại mật khẩu. Link có hiệu lực trong 1 giờ. Nhớ xem cả thư mục Spam.
        </p>
        {devMode && (
          <p className="mt-5 flex gap-2.5 rounded-2xl border border-indigo/20 bg-indigo-soft p-4 text-sm">
            <Terminal className="mt-0.5 size-4 shrink-0 text-indigo" />
            <span>
              <b>Đang chạy trên máy, chưa cấu hình email:</b> link đặt lại được in ra cửa sổ đang chạy <code>npm run dev</code>.
            </span>
          </p>
        )}
        <LinkButton href="/dang-nhap" variant="secondary" size="lg" className="mt-8 w-full">
          Quay lại đăng nhập
        </LinkButton>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight">Quên mật khẩu?</h1>
      <p className="mt-2 text-ink-soft">Nhập email bạn đã đăng ký. Chúng tôi sẽ gửi link để bạn đặt mật khẩu mới.</p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4" noValidate>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="ban@email.com" className={inputCls} required />
        </label>
        {error && <p className="animate-shake rounded-xl bg-brand-soft px-4 py-3 text-sm font-semibold text-brand">{error}</p>}
        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading && <Loader2 className="animate-spin" />} Gửi link đặt lại
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-ink-soft">
        Nhớ ra rồi?{" "}
        <Link href="/dang-nhap" className="font-bold text-brand hover:underline">
          Đăng nhập
        </Link>
      </p>
    </div>
  );
}

export function ResetPasswordForm() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token");
  const invalid = params.get("error") === "INVALID_TOKEN" || !token;
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  if (invalid) {
    return (
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Link đã hết hạn</h1>
        <p className="mt-2 text-ink-soft">Link đặt lại mật khẩu không hợp lệ hoặc đã quá 1 giờ. Hãy yêu cầu link mới.</p>
        <LinkButton href="/quen-mat-khau" size="lg" className="mt-8 w-full">
          Gửi lại link
        </LinkButton>
      </div>
    );
  }

  if (done) {
    return (
      <div>
        <div className="grid size-14 place-items-center rounded-2xl bg-jade-soft text-jade">
          <CheckCircle2 className="size-7" />
        </div>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight">Đã đổi mật khẩu</h1>
        <p className="mt-2 text-ink-soft">Hãy đăng nhập bằng mật khẩu mới. Các thiết bị khác đã được đăng xuất để bảo vệ tài khoản.</p>
        <Button size="lg" className="mt-8 w-full" onClick={() => router.push("/dang-nhap")}>
          Đăng nhập
        </Button>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const pw = String(fd.get("password") ?? "");
    const pw2 = String(fd.get("password2") ?? "");
    if (pw.length < 8) return setError("Mật khẩu cần ít nhất 8 ký tự.");
    if (pw !== pw2) return setError("Hai mật khẩu chưa khớp nhau.");
    setError(null);
    setLoading(true);
    const res = await authClient.resetPassword({ newPassword: pw, token: token! });
    setLoading(false);
    if (res.error) return setError(res.error.code === "INVALID_TOKEN" ? "Link đã hết hạn. Hãy yêu cầu link mới." : "Có lỗi xảy ra. Vui lòng thử lại.");
    setDone(true);
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight">Đặt mật khẩu mới</h1>
      <p className="mt-2 text-ink-soft">Chọn mật khẩu ít nhất 8 ký tự, dễ nhớ với bạn nhưng khó đoán với người khác.</p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4" noValidate>
        <PasswordField id="new-password" label="Mật khẩu mới" name="password" autoComplete="new-password" placeholder="Ít nhất 8 ký tự" />
        <PasswordField id="new-password-2" label="Nhập lại mật khẩu mới" name="password2" autoComplete="new-password" />
        {error && <p className="animate-shake rounded-xl bg-brand-soft px-4 py-3 text-sm font-semibold text-brand">{error}</p>}
        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading && <Loader2 className="animate-spin" />} Lưu mật khẩu mới
        </Button>
      </form>
    </div>
  );
}
