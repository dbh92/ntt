import { Crown, Flame, Shield, Snowflake } from "lucide-react";
import Link from "next/link";
import { getCurrentUser, getStats } from "@/server/data";
import { LinkButton } from "@/components/ui/button";
import { ProgressBar, Skeleton } from "@/components/ui/primitives";
import { SignOutButton } from "./sign-out-button";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

/** Thẻ người dùng ở thanh bên: chuỗi ngày, mục tiêu hôm nay, gói. Đọc session → phải nằm trong <Suspense>. */
export async function SidebarUser() {
  const me = await getCurrentUser();
  if (!me) {
    return (
      <div className="rounded-3xl border border-line bg-card p-4">
        <p className="text-sm font-semibold">Lưu tiến độ & chuỗi ngày học</p>
        <p className="mt-1 text-xs text-ink-soft">Tạo tài khoản miễn phí trong 10 giây.</p>
        <div className="mt-3 grid gap-2">
          <LinkButton href="/dang-ky" size="sm">
            Đăng ký miễn phí
          </LinkButton>
          <LinkButton href="/dang-nhap" size="sm" variant="secondary">
            Đăng nhập
          </LinkButton>
        </div>
      </div>
    );
  }
  const stats = await getStats(me.id);
  const goalPct = (stats.todayXp / stats.dailyGoal) * 100;
  return (
    <div className="space-y-3">
      <div className="rounded-3xl border border-line bg-card p-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-gold">
            <Flame className={stats.studiedToday ? "size-6 fill-gold" : "size-6"} />
            <span className="text-2xl font-extrabold tabular-nums">{stats.streak}</span>
          </div>
          <div className="text-xs leading-tight text-ink-soft">
            ngày liên tiếp
            <span className="mt-0.5 flex items-center gap-1 text-indigo">
              <Snowflake className="size-3" /> {stats.freezes} đóng băng
            </span>
          </div>
        </div>
        <div className="mt-3">
          <div className="mb-1 flex justify-between text-xs font-semibold text-ink-soft">
            <span>Mục tiêu hôm nay</span>
            <span className="tabular-nums">
              {Math.min(stats.todayXp, stats.dailyGoal)}/{stats.dailyGoal} XP
            </span>
          </div>
          <ProgressBar value={goalPct} tone={goalPct >= 100 ? "jade" : "gold"} />
        </div>
        {stats.dueCount > 0 && (
          <Link
            href="/on-tap"
            className="mt-3 flex items-center justify-between rounded-2xl bg-brand-soft px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-muted"
          >
            {stats.dueCount} thẻ cần ôn <span aria-hidden>→</span>
          </Link>
        )}
      </div>
      <div className="flex items-center gap-3 rounded-3xl border border-line bg-card p-3">
        <Link href="/tai-khoan" title="Tài khoản" className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl hover:opacity-80">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-paper">{initials(me.name) || "?"}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{me.name}</p>
            <p className="flex items-center gap-1 text-xs text-ink-soft">
              {me.isPremium ? (
                <>
                  <Crown className="size-3 text-gold" /> Premium
                </>
              ) : (
                "Gói miễn phí"
              )}
            </p>
          </div>
        </Link>
        {me.isAdmin && (
          <Link href="/admin" title="Quản trị" className="inline-grid size-8 place-items-center rounded-lg text-ink-faint hover:bg-paper-2 hover:text-ink">
            <Shield className="size-4" />
          </Link>
        )}
        <SignOutButton />
      </div>
    </div>
  );
}

export function SidebarUserSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-32 rounded-3xl" />
      <Skeleton className="h-16 rounded-3xl" />
    </div>
  );
}

/** Chip chuỗi ngày trên thanh trên cùng (điện thoại) */
export async function MobileStreak() {
  const me = await getCurrentUser();
  if (!me)
    return (
      <LinkButton href="/dang-nhap" size="sm" variant="secondary">
        Đăng nhập
      </LinkButton>
    );
  const stats = await getStats(me.id);
  return (
    <div className="flex shrink-0 items-center gap-2">
      {stats.dueCount > 0 && (
        <Link href="/on-tap" className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-bold whitespace-nowrap text-brand">
          {stats.dueCount} thẻ
        </Link>
      )}
      <span className="flex items-center gap-1 rounded-full bg-gold-soft px-2.5 py-1 text-sm font-extrabold text-gold">
        <Flame className={stats.studiedToday ? "size-4 fill-gold" : "size-4"} />
        {stats.streak}
      </span>
      {me.isAdmin && (
        <Link href="/admin" className="grid size-8 place-items-center rounded-full bg-paper-2 text-ink-soft" aria-label="Quản trị">
          <Shield className="size-4" />
        </Link>
      )}
      <Link href="/tai-khoan" className="grid size-8 place-items-center rounded-full bg-ink text-xs font-bold text-paper" aria-label="Tài khoản">
        {initials(me.name) || "?"}
      </Link>
    </div>
  );
}
