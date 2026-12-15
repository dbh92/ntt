import type { Metadata } from "next";
import { Crown, Infinity as InfinityIcon } from "lucide-react";
import { Suspense } from "react";
import { getCurrentUser, getStats, hasPassword } from "@/server/data";
import { formatDateVi } from "@/lib/dates";
import { GuestPrompt, PageHeader } from "@/components/app/guest-prompt";
import { ChangePasswordForm, GoalPicker, ProfileForm, ReminderToggle } from "@/components/account/account-forms";
import { SignOutButton } from "@/components/app/sign-out-button";
import { LinkButton } from "@/components/ui/button";
import { Card, Skeleton } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Tài khoản", robots: { index: false } };

export default function AccountPage() {
  return (
    <>
      <PageHeader eyebrow="Cài đặt" title="Tài khoản" />
      <Suspense fallback={<Skeleton className="h-[32rem] max-w-3xl rounded-3xl" />}>
        <AccountContent />
      </Suspense>
    </>
  );
}

function Section({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <Card className="grid gap-5 p-5 sm:p-6 md:grid-cols-[14rem_1fr]">
      <div>
        <h2 className="font-extrabold">{title}</h2>
        {desc && <p className="mt-1 text-sm text-ink-soft">{desc}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </Card>
  );
}

async function AccountContent() {
  const me = await getCurrentUser();
  if (!me) {
    return (
      <GuestPrompt char="我" title="Bạn chưa đăng nhập" next="/tai-khoan">
        Đăng nhập để xem và chỉnh sửa tài khoản của bạn.
      </GuestPrompt>
    );
  }
  const [stats, withPassword] = await Promise.all([getStats(me.id), hasPassword(me.id)]);

  return (
    <div className="max-w-3xl space-y-4">
      <Section title="Hồ sơ" desc="Tên hiển thị trong lời chào và email gửi cho bạn.">
        <ProfileForm name={me.name} email={me.email} />
      </Section>

      <Section title="Gói học" desc="Quyền truy cập bài học của bạn.">
        <div className="flex flex-wrap items-center gap-4">
          <span className={me.isPremium ? "grid size-12 place-items-center rounded-2xl bg-gold text-white" : "grid size-12 place-items-center rounded-2xl bg-paper-2 text-ink-soft"}>
            {me.plan === "lifetime" ? <InfinityIcon className="size-6" /> : <Crown className="size-6" />}
          </span>
          <div className="flex-1">
            <p className="font-extrabold">{me.plan === "lifetime" ? "Premium trọn đời" : me.isPremium ? "Premium tháng" : "Miễn phí"}</p>
            <p className="text-sm text-ink-soft">
              {me.plan === "lifetime"
                ? "Mở toàn bộ khoá học, mãi mãi."
                : me.isPremium
                  ? `Hết hạn ngày ${me.premiumUntil ? formatDateVi(me.premiumUntil) : "?"}`
                  : me.plan === "monthly" && me.premiumUntil
                    ? `Premium đã hết hạn ngày ${formatDateVi(me.premiumUntil)}`
                    : "Khoá Pinyin và 3 bài HSK 1 đầu tiên."}
            </p>
          </div>
          {me.plan !== "lifetime" && (
            <LinkButton href="/nang-cap" variant={me.isPremium ? "secondary" : "gold"}>
              {me.isPremium ? "Gia hạn" : "Nâng cấp"}
            </LinkButton>
          )}
        </div>
      </Section>

      <Section title="Mục tiêu mỗi ngày" desc="Đạt mục tiêu để giữ chuỗi ngày học. 1 bài học trọn vẹn được khoảng 70 XP.">
        <GoalPicker current={stats.dailyGoal} />
      </Section>

      <Section title="Email nhắc học" desc={`Gửi tới ${me.email}.`}>
        <ReminderToggle on={stats.remindEmail} />
      </Section>

      <Section
        title="Mật khẩu"
        desc={withPassword ? "Đổi mật khẩu sẽ đăng xuất các thiết bị khác." : "Bạn đăng nhập bằng Google nên không có mật khẩu riêng."}
      >
        {withPassword ? <ChangePasswordForm /> : <p className="text-sm text-ink-soft">Quản lý bảo mật tại tài khoản Google của bạn.</p>}
      </Section>

      <Card className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
        <p className="text-sm text-ink-soft">
          Đang đăng nhập: <b className="text-ink">{me.email}</b>
        </p>
        <SignOutButton withLabel />
      </Card>
    </div>
  );
}
