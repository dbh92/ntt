"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { clearOfflineData } from "@/lib/offline";
import { Button } from "@/components/ui/button";
import { inputCls, PasswordField } from "./password-reset";

/** Chỉ cho phép chuyển hướng nội bộ để tránh open-redirect */
function safeNext(raw: string | null) {
  return raw && raw.startsWith("/") && !raw.startsWith("//") ? raw : "/hoc";
}

const ERRORS: Record<string, string> = {
  USER_ALREADY_EXISTS: "Email này đã có tài khoản. Hãy đăng nhập.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "Email này đã có tài khoản. Hãy đăng nhập.",
  INVALID_EMAIL_OR_PASSWORD: "Email hoặc mật khẩu không đúng.",
  INVALID_EMAIL: "Email không hợp lệ.",
  PASSWORD_TOO_SHORT: "Mật khẩu cần ít nhất 8 ký tự.",
  PASSWORD_TOO_LONG: "Mật khẩu quá dài.",
};

function message(err: { code?: string; message?: string; status?: number }) {
  if (err.code && ERRORS[err.code]) return ERRORS[err.code];
  if (err.status === 429) return "Bạn thử quá nhiều lần. Vui lòng đợi một chút.";
  return "Có lỗi xảy ra. Vui lòng thử lại.";
}


export function AuthForm({ mode, google }: { mode: "sign-in" | "sign-up"; google: boolean }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const signUp = mode === "sign-up";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");
    const name = String(fd.get("name") ?? "").trim();
    setError(null);
    if (signUp && name.length < 2) return setError("Hãy nhập tên của bạn.");
    if (password.length < 8) return setError("Mật khẩu cần ít nhất 8 ký tự.");
    setLoading(true);
    const res = signUp ? await authClient.signUp.email({ email, password, name }) : await authClient.signIn.email({ email, password });
    if (res.error) {
      setLoading(false);
      setError(message(res.error));
      return;
    }
    // Trang đã lưu offline có thể là của tài khoản khác trên cùng máy
    await clearOfflineData({ keepQueue: true });
    router.replace(next);
    router.refresh();
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight">{signUp ? "Tạo tài khoản miễn phí" : "Chào mừng trở lại"}</h1>
      <p className="mt-2 text-ink-soft">{signUp ? "Lưu tiến độ, chuỗi ngày học và thẻ ôn tập của bạn." : "Đăng nhập để học tiếp từ chỗ bạn dừng lại."}</p>

      {google && (
        <>
          <Button
            variant="secondary"
            size="lg"
            className="mt-8 w-full"
            onClick={() => void authClient.signIn.social({ provider: "google", callbackURL: next })}
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6c-.3 1.4-1 2.5-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z" />
              <path fill="#34A853" d="M12 23c3 0 5.4-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23z" />
              <path fill="#FBBC05" d="M5.7 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8z" />
              <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.4 9.1 5.4 12 5.4z" />
            </svg>
            Tiếp tục với Google
          </Button>
          <div className="my-6 flex items-center gap-3 text-xs font-semibold text-ink-faint uppercase">
            <span className="h-px flex-1 bg-line" /> hoặc <span className="h-px flex-1 bg-line" />
          </div>
        </>
      )}

      <form onSubmit={onSubmit} className={google ? "space-y-4" : "mt-8 space-y-4"} noValidate>
        {signUp && (
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Tên của bạn</span>
            <input name="name" autoComplete="name" placeholder="Nguyễn Văn An" className={inputCls} required />
          </label>
        )}
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="ban@email.com" className={inputCls} required />
        </label>
        <PasswordField
          id="auth-password"
          label="Mật khẩu"
          name="password"
          autoComplete={signUp ? "new-password" : "current-password"}
          placeholder={signUp ? "Ít nhất 8 ký tự" : "••••••••"}
        />
        {!signUp && (
          <p className="-mt-1 text-right text-sm">
            <Link href="/quen-mat-khau" className="font-semibold text-ink-soft hover:text-brand">
              Quên mật khẩu?
            </Link>
          </p>
        )}

        {error && <p className="rounded-xl bg-brand-soft px-4 py-3 text-sm font-semibold text-brand animate-shake">{error}</p>}

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading && <Loader2 className="animate-spin" />}
          {signUp ? "Tạo tài khoản" : "Đăng nhập"}
        </Button>
        {signUp && (
          <p className="text-center text-xs leading-relaxed text-ink-faint">
            Bằng việc tạo tài khoản, bạn đồng ý với{" "}
            <Link href="/dieu-khoan" target="_blank" className="font-semibold text-ink-soft underline hover:text-ink">
              Điều khoản sử dụng
            </Link>{" "}
            và{" "}
            <Link href="/chinh-sach-bao-mat" target="_blank" className="font-semibold text-ink-soft underline hover:text-ink">
              Chính sách bảo mật
            </Link>
            .
          </p>
        )}
      </form>

      <p className="mt-6 text-center text-sm text-ink-soft">
        {signUp ? "Đã có tài khoản? " : "Chưa có tài khoản? "}
        <Link href={`${signUp ? "/dang-nhap" : "/dang-ky"}?next=${encodeURIComponent(next)}`} className="font-bold text-brand hover:underline">
          {signUp ? "Đăng nhập" : "Đăng ký miễn phí"}
        </Link>
      </p>
      {signUp && (
        <p className="mt-4 text-center text-xs text-ink-faint">
          Bạn có thể học thử ngay mà không cần tài khoản.{" "}
          <Link href="/hoc" className="underline">
            Vào lộ trình
          </Link>
        </p>
      )}
    </div>
  );
}

export function AuthFormSkeleton() {
  return <div className="h-[28rem] animate-pulse rounded-3xl bg-paper-2" />;
}
