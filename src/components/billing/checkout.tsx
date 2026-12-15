"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Clock, Copy, Loader2, QrCode, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { legal, pricing, type PaidPlan } from "@/config/site";
import { formatDateTimeVi, formatVnd } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { cancelOrder, createOrder } from "@/server/actions";
import { Button } from "@/components/ui/button";
import { PlanCards } from "./plan-cards";

export type BankInfo = { bankId: string; accountNo: string; accountName: string };
export type OrderView = { id: string; code: string; plan: PaidPlan; amount: number; status: "pending" | "paid" | "rejected" | "cancelled"; createdAt: string };

const STATUS: Record<OrderView["status"], { label: string; cls: string }> = {
  pending: { label: "Chờ xác nhận", cls: "bg-gold-soft text-gold" },
  paid: { label: "Đã kích hoạt", cls: "bg-jade-soft text-jade" },
  rejected: { label: "Bị từ chối", cls: "bg-brand-soft text-brand" },
  cancelled: { label: "Đã huỷ", cls: "bg-paper-2 text-ink-faint" },
};

export function Checkout({ orders, bank, email }: { orders: OrderView[]; bank: BankInfo | null; email: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [busyPlan, setBusyPlan] = useState<PaidPlan | null>(null);
  const active = orders.find((o) => o.status === "pending");

  function choose(plan: PaidPlan) {
    setBusyPlan(plan);
    startTransition(async () => {
      await createOrder(plan);
      router.refresh();
      setBusyPlan(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  return (
    <div className="space-y-10">
      <AnimatePresence mode="wait">
        {active ? (
          <motion.div key={active.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <PaymentPanel order={active} bank={bank} email={email} />
          </motion.div>
        ) : (
          <motion.div key="plans" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <PlanCards
              loggedIn
              renderAction={(plan) => (
                <Button variant={plan === "lifetime" ? "gold" : "primary"} size="lg" className="w-full" disabled={pending} onClick={() => choose(plan)}>
                  {busyPlan === plan ? <Loader2 className="animate-spin" /> : null} Thanh toán {formatVnd(pricing[plan].price)}
                </Button>
              )}
            />
            <p className="mt-4 text-center text-xs text-ink-faint">
              Gói tháng không tự gia hạn. Hoàn tiền 100% trong {legal.refundDays} ngày nếu bạn chưa học quá {legal.refundMaxPremiumLessons} bài Premium —{" "}
              <Link href="/dieu-khoan#hoan-tien" target="_blank" className="font-semibold text-ink-soft underline hover:text-ink">
                xem chính sách hoàn tiền
              </Link>
              .
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {orders.length > 0 && (
        <div>
          <h2 className="mb-3 text-lg font-extrabold">Lịch sử đơn hàng</h2>
          <div className="overflow-hidden rounded-3xl border border-line bg-card">
            {orders.map((o) => (
              <div key={o.id} className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3 last:border-b-0">
                <span className="font-mono text-sm font-bold">{o.code}</span>
                <span className="text-sm">{pricing[o.plan].name}</span>
                <span className="text-sm font-semibold tabular-nums">{formatVnd(o.amount)}</span>
                <span className="text-xs text-ink-faint">{formatDateTimeVi(o.createdAt)}</span>
                <span className={cn("ml-auto rounded-full px-2.5 py-0.5 text-xs font-bold", STATUS[o.status].cls)}>{STATUS[o.status].label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CopyField({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-b-0">
      <span className="text-sm text-ink-soft">{label}</span>
      <button
        type="button"
        onClick={() => {
          void navigator.clipboard?.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        className={cn("flex items-center gap-2 rounded-lg px-2 py-1 text-right font-bold hover:bg-paper-2", mono && "font-mono")}
      >
        {value}
        {copied ? <Check className="size-4 text-jade" /> : <Copy className="size-4 text-ink-faint" />}
      </button>
    </div>
  );
}

function PaymentPanel({ order, bank, email }: { order: OrderView; bank: BankInfo | null; email: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const qr = bank
    ? `https://img.vietqr.io/image/${encodeURIComponent(bank.bankId)}-${encodeURIComponent(bank.accountNo)}-compact2.png?amount=${order.amount}&addInfo=${encodeURIComponent(order.code)}&accountName=${encodeURIComponent(bank.accountName)}`
    : null;

  return (
    <div className="grid gap-6 rounded-[2rem] border border-line bg-card p-5 shadow-pop sm:p-8 md:grid-cols-[auto_1fr]">
      <div className="mx-auto w-full max-w-72">
        <div className="relative aspect-square overflow-hidden rounded-3xl border-2 border-line bg-white p-3">
          {qr ? (
            // eslint-disable-next-line @next/next/no-img-element -- ảnh QR động từ VietQR
            <img src={qr} alt={`Mã QR chuyển khoản ${formatVnd(order.amount)}`} className="size-full object-contain" />
          ) : (
            <div className="grid size-full place-items-center rounded-2xl bg-paper-2 text-center text-ink-soft">
              <div className="px-4">
                <QrCode className="mx-auto size-16 opacity-40" />
                <p className="mt-2 text-sm font-semibold">Mã QR sẽ hiện ở đây</p>
                <p className="mt-1 text-xs">Chủ web: điền BANK_ID, BANK_ACCOUNT_NO, BANK_ACCOUNT_NAME vào .env.local</p>
              </div>
            </div>
          )}
        </div>
        <p className="mt-3 text-center text-xs text-ink-faint">Mở app ngân hàng → Quét mã QR</p>
      </div>

      <div>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-sm font-bold text-gold">
          <Clock className="size-4" /> Đơn đang chờ thanh toán
        </p>
        <h2 className="mt-3 text-2xl font-extrabold">{pricing[order.plan].name}</h2>
        <div className="mt-4 rounded-2xl bg-paper-2/60 px-4">
          {bank && <CopyField label="Ngân hàng" value={bank.bankId} />}
          {bank && <CopyField label="Số tài khoản" value={bank.accountNo} mono />}
          {bank && <CopyField label="Chủ tài khoản" value={bank.accountName} />}
          <CopyField label="Số tiền" value={formatVnd(order.amount)} />
          <CopyField label="Nội dung chuyển khoản" value={order.code} mono />
        </div>
        <p className="mt-4 flex items-start gap-2 text-sm text-ink-soft">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-jade" />
          <span>
            Ghi đúng nội dung <b className="font-mono text-ink">{order.code}</b> để hệ thống nhận ra bạn. Premium sẽ được kích hoạt cho <b className="text-ink">{email}</b>, thường trong vòng vài giờ.
          </span>
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => router.refresh()}>
            Kiểm tra trạng thái
          </Button>
          <Button
            variant="ghost"
            disabled={pending}
            onClick={() =>
              startTransition(async () => {
                await cancelOrder(order.id);
                router.refresh();
              })
            }
          >
            <X /> Huỷ & chọn gói khác
          </Button>
        </div>
      </div>
    </div>
  );
}
