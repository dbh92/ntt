"use client";

import { Check, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { dailyGoals } from "@/config/site";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { setDailyGoal, setReminder } from "@/server/actions";
import { Button } from "@/components/ui/button";
import { inputCls, PasswordField } from "@/components/auth/password-reset";

function Status({ ok, error }: { ok?: string | null; error?: string | null }) {
  if (error) return <p className="animate-shake text-sm font-semibold text-brand">{error}</p>;
  if (ok)
    return (
      <p className="flex items-center gap-1.5 text-sm font-semibold text-jade">
        <Check className="size-4" strokeWidth={3} /> {ok}
      </p>
    );
  return null;
}

export function ProfileForm({ name, email }: { name: string; email: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = String(new FormData(e.currentTarget).get("name") ?? "").trim();
    if (next.length < 2) return setMsg({ error: "Tên cần ít nhất 2 ký tự." });
    if (next === name) return setMsg({ ok: "Không có gì thay đổi." });
    setLoading(true);
    const res = await authClient.updateUser({ name: next });
    setLoading(false);
    if (res.error) return setMsg({ error: "Không lưu được. Vui lòng thử lại." });
    setMsg({ ok: "Đã lưu tên mới." });
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">Tên hiển thị</span>
        <input name="name" defaultValue={name} autoComplete="name" maxLength={60} className={inputCls} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">Email</span>
        <input value={email} readOnly disabled className={cn(inputCls, "cursor-not-allowed bg-paper-2 text-ink-soft")} />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="animate-spin" />} Lưu thay đổi
        </Button>
        <Status {...msg} />
      </div>
    </form>
  );
}

export function GoalPicker({ current }: { current: number }) {
  const router = useRouter();
  const [value, setValue] = useState(current);
  const [pending, startTransition] = useTransition();
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {dailyGoals.map((g) => {
        const active = value === g.xp;
        return (
          <button
            key={g.xp}
            type="button"
            disabled={pending}
            aria-pressed={active}
            onClick={() => {
              setValue(g.xp);
              startTransition(async () => {
                await setDailyGoal(g.xp);
                router.refresh();
              });
            }}
            className={cn(
              "relative rounded-2xl border-2 p-3.5 text-left transition-all",
              active ? "border-brand bg-brand-soft shadow-[0_3px_0_var(--brand)]" : "border-line bg-card shadow-[0_3px_0_var(--line)] hover:border-line-strong",
            )}
          >
            <span className="block font-extrabold">{g.label}</span>
            <span className="block text-sm text-ink-soft">
              {g.xp} XP · {g.desc}
            </span>
            {active && (
              <span className="absolute top-3 right-3 grid size-5 place-items-center rounded-full bg-brand text-white">
                {pending ? <Loader2 className="size-3 animate-spin" /> : <Check className="size-3" strokeWidth={3} />}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function ChangePasswordForm() {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const currentPassword = String(fd.get("current") ?? "");
    const newPassword = String(fd.get("password") ?? "");
    const again = String(fd.get("password2") ?? "");
    if (newPassword.length < 8) return setMsg({ error: "Mật khẩu mới cần ít nhất 8 ký tự." });
    if (newPassword !== again) return setMsg({ error: "Hai mật khẩu mới chưa khớp nhau." });
    setLoading(true);
    const res = await authClient.changePassword({ currentPassword, newPassword, revokeOtherSessions: true });
    setLoading(false);
    if (res.error) {
      return setMsg({ error: res.error.code === "INVALID_PASSWORD" ? "Mật khẩu hiện tại không đúng." : "Không đổi được mật khẩu. Vui lòng thử lại." });
    }
    form.reset();
    setMsg({ ok: "Đã đổi mật khẩu." });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <PasswordField id="current-password" label="Mật khẩu hiện tại" name="current" autoComplete="current-password" />
      <PasswordField id="change-password" label="Mật khẩu mới" name="password" autoComplete="new-password" placeholder="Ít nhất 8 ký tự" />
      <PasswordField id="change-password-2" label="Nhập lại mật khẩu mới" name="password2" autoComplete="new-password" />
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="animate-spin" />} Đổi mật khẩu
        </Button>
        <Status {...msg} />
      </div>
    </form>
  );
}

/** Công tắc bật/tắt email nhắc học khi sắp mất chuỗi ngày */
export function ReminderToggle({ on }: { on: boolean }) {
  const [value, setValue] = useState(on);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="space-y-2">
      <label className="flex cursor-pointer items-center gap-4 rounded-2xl border border-line bg-card p-4 transition-colors hover:border-line-strong">
        <span className="min-w-0 flex-1">
          <span className="block font-bold">Nhắc khi sắp mất chuỗi ngày</span>
          <span className="block text-sm text-ink-soft">
            Buổi tối, nếu hôm qua bạn có học mà hôm nay chưa học, chúng tôi gửi 1 email ngắn kèm số thẻ cần ôn. Tối đa 1 email mỗi ngày.
          </span>
        </span>
        <input
          type="checkbox"
          role="switch"
          checked={value}
          disabled={pending}
          onChange={(e) => {
            const next = e.target.checked;
            setValue(next);
            setError(null);
            startTransition(async () => {
              const res = await setReminder(next);
              if (!res.ok) {
                setValue(!next);
                setError("Không lưu được. Vui lòng thử lại.");
              }
            });
          }}
          className="peer sr-only"
        />
        <span
          aria-hidden
          className={cn(
            "relative h-7 w-12 shrink-0 rounded-full transition-colors peer-focus-visible:ring-4 peer-focus-visible:ring-brand/20",
            value ? "bg-jade" : "bg-line-strong",
          )}
        >
          <span className={cn("absolute top-1 left-1 grid size-5 place-items-center rounded-full bg-white shadow transition-transform", value && "translate-x-5")}>
            {pending && <Loader2 className="size-3 animate-spin text-ink-faint" />}
          </span>
        </span>
      </label>
      <Status error={error} />
    </div>
  );
}
