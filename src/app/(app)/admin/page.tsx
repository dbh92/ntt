import type { Metadata } from "next";
import { BellRing, Clock, Receipt, Users, Wallet } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getAdminOverview, requireAdmin } from "@/server/data";
import { pricing } from "@/config/site";
import { formatDateTimeVi, formatDateVi, formatVnd } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/app/guest-prompt";
import { OrderActions, SendRemindersButton, UserPlanSelect } from "@/components/admin/admin-actions";
import { countPendingReminders } from "@/server/reminders";
import { emailEnabled } from "@/server/email";
import { Card, Skeleton } from "@/components/ui/primitives";
import { AdminNav, STATUS_CLS, STATUS_VI, Tile } from "@/components/admin/admin-ui";

export const metadata: Metadata = { title: "Quản trị", robots: { index: false } };

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <>
      <PageHeader eyebrow="Quản trị" title="Bảng điều khiển" desc="Đối chiếu sao kê ngân hàng với mã đơn rồi bấm Duyệt để kích hoạt Premium." />
      <AdminNav active="/admin" />
      <Suspense fallback={<Skeleton className="h-[30rem] rounded-3xl" />}>
        <AdminContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}


async function AdminContent({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  await requireAdmin();
  const raw = (await searchParams).q;
  const q = (typeof raw === "string" ? raw : "").trim().slice(0, 100);
  const [{ pending, recent, users, totalUsers, paidOrders, revenue, premiumCount }, toRemind] = await Promise.all([getAdminOverview(q), countPendingReminders()]);
  const cronReady = Boolean(process.env.CRON_SECRET);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile icon={<Clock className="size-5" />} cls="bg-gold-soft text-gold" value={pending.length} label="đơn chờ duyệt" />
        <Tile icon={<Users className="size-5" />} cls="bg-indigo-soft text-indigo" value={totalUsers} label={`học viên · ${premiumCount} Premium`} />
        <Tile icon={<Receipt className="size-5" />} cls="bg-jade-soft text-jade" value={paidOrders} label="đơn đã thanh toán" />
        <Tile icon={<Wallet className="size-5" />} cls="bg-brand-soft text-brand" value={formatVnd(revenue)} label="doanh thu" />
      </div>

      <section>
        <h2 className="mb-3 text-lg font-extrabold">Đơn chờ duyệt</h2>
        {pending.length === 0 ? (
          <Card className="p-6 text-center text-ink-soft">Không có đơn nào đang chờ.</Card>
        ) : (
          <div className="space-y-2.5">
            {pending.map(({ order, email, name }) => (
              <Card key={order.id} className="flex flex-wrap items-center gap-x-5 gap-y-2 p-4">
                <span className="rounded-lg bg-paper-2 px-2.5 py-1 font-mono text-lg font-extrabold">{order.code}</span>
                <div className="min-w-0">
                  <p className="font-bold">{name}</p>
                  <p className="truncate text-sm text-ink-soft">{email}</p>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">{pricing[order.plan].name}</p>
                  <p className="font-extrabold text-brand tabular-nums">{formatVnd(order.amount)}</p>
                </div>
                <p className="text-xs text-ink-faint">{formatDateTimeVi(order.createdAt)}</p>
                <OrderActions id={order.id} code={order.code} className="ml-auto" />
              </Card>
            ))}
          </div>
        )}
      </section>

      <Card className="flex flex-wrap items-start gap-4 p-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold-soft text-gold">
          <BellRing className="size-5" />
        </span>
        <div className="min-w-0 flex-1 space-y-1">
          <h2 className="font-extrabold">Email nhắc học</h2>
          <p className="text-sm text-ink-soft">
            Hôm nay có <b className="text-ink">{toRemind}</b> người hôm qua có học mà hôm nay chưa học và chưa được nhắc.
          </p>
          <ul className="space-y-0.5 text-xs text-ink-faint">
            <li>
              Lịch gửi tự động mỗi tối: {cronReady ? <b className="text-jade">đã bật (CRON_SECRET)</b> : <b className="text-gold">chưa cài, xem README mục Email nhắc học</b>}
            </li>
            <li>
              Gửi email: {emailEnabled() ? <b className="text-jade">qua Resend</b> : <b className="text-gold">chưa có RESEND_API_KEY, nội dung chỉ in ra cửa sổ chạy npm run dev</b>}
            </li>
          </ul>
        </div>
        <SendRemindersButton pendingCount={toRemind} />
      </Card>

      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold">
            Học viên ({q ? `${users.length} kết quả cho “${q}”` : totalUsers})
          </h2>
          <form action="/admin" className="flex w-full gap-2 sm:w-auto" role="search">
            <label htmlFor="admin-search" className="sr-only">
              Tìm học viên theo tên hoặc email
            </label>
            <input
              id="admin-search"
              name="q"
              defaultValue={q}
              placeholder="Tìm theo tên hoặc email"
              className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-card px-3 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/10 sm:w-64"
            />
            <button type="submit" className="h-10 shrink-0 rounded-xl bg-ink px-4 text-sm font-bold text-paper">
              Tìm
            </button>
            {q && (
              <Link href="/admin" className="grid h-10 shrink-0 place-items-center rounded-xl px-3 text-sm font-semibold text-ink-soft hover:bg-paper-2">
                Xoá lọc
              </Link>
            )}
          </form>
        </div>
        <div className="scrollbar-none overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full min-w-[40rem] text-sm">
            <thead className="bg-paper-2 text-left text-xs tracking-wide text-ink-faint uppercase">
              <tr>
                <th className="px-4 py-2.5">Học viên</th>
                <th className="px-4 py-2.5">Ngày đăng ký</th>
                <th className="px-4 py-2.5">Hạn Premium</th>
                <th className="px-4 py-2.5">Gói</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-ink-soft">
                    Không có học viên nào khớp.
                  </td>
                </tr>
              )}
              {users.map((u) => (
                <tr key={u.id} className="border-t border-line">
                  <td className="px-4 py-2.5">
                    <Link href={`/admin/hoc-vien/${u.id}`} className="font-semibold text-ink hover:text-brand hover:underline">
                      {u.name}
                    </Link>
                    <p className="text-xs text-ink-soft">{u.email}</p>
                  </td>
                  <td className="px-4 py-2.5 text-ink-soft">{formatDateVi(u.createdAt)}</td>
                  <td className="px-4 py-2.5 text-ink-soft">
                    {u.plan === "lifetime" ? "Trọn đời" : u.premiumUntil ? formatDateVi(u.premiumUntil) : "–"}
                  </td>
                  <td className="px-4 py-2.5">
                    <UserPlanSelect userId={u.id} plan={u.plan ?? "free"} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-extrabold">Đơn gần đây</h2>
        <div className="overflow-hidden rounded-3xl border border-line bg-card">
          {recent.length === 0 && <p className="p-6 text-center text-ink-soft">Chưa có đơn hàng.</p>}
          {recent.map(({ order, email }) => (
            <div key={order.id} className="flex flex-wrap items-center gap-3 border-t border-line px-4 py-2.5 text-sm first:border-t-0">
              <span className="font-mono font-bold">{order.code}</span>
              <span className="text-ink-soft">{email}</span>
              <span>{pricing[order.plan].name}</span>
              <span className="font-semibold tabular-nums">{formatVnd(order.amount)}</span>
              <span className="text-xs text-ink-faint">{formatDateTimeVi(order.createdAt)}</span>
              <span className={cn("ml-auto rounded-full px-2.5 py-0.5 text-xs font-bold", STATUS_CLS[order.status])}>{STATUS_VI[order.status]}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
