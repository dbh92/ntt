"use client";

import { Check, Loader2, Send, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { approveOrder, rejectOrder, sendRemindersNow, setUserPlan } from "@/server/actions";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function OrderActions({ id, code, className }: { id: string; code: string; className?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const run = (fn: () => Promise<unknown>) =>
    startTransition(async () => {
      await fn();
      router.refresh();
    });
  return (
    <div className={cn("flex gap-2", className)}>
      <Button
        variant="ghost"
        size="sm"
        disabled={pending}
        onClick={() => {
          if (confirm(`Từ chối đơn ${code}?`)) run(() => rejectOrder(id));
        }}
      >
        <X /> Từ chối
      </Button>
      <Button
        variant="jade"
        size="sm"
        disabled={pending}
        onClick={() => {
          if (confirm(`Xác nhận đã nhận tiền cho đơn ${code} và kích hoạt Premium?`)) run(() => approveOrder(id));
        }}
      >
        {pending ? <Loader2 className="animate-spin" /> : <Check />} Duyệt
      </Button>
    </div>
  );
}

export function UserPlanSelect({ userId, plan }: { userId: string; plan: "free" | "monthly" | "lifetime" }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex items-center gap-2">
      <select
        defaultValue={plan}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value as typeof plan;
          const msg =
            next === "free" ? "Chuyển học viên về gói Miễn phí?" : next === "monthly" ? "Cộng thêm 1 tháng Premium cho học viên?" : "Cấp Premium trọn đời cho học viên?";
          if (!confirm(msg)) {
            e.target.value = plan;
            return;
          }
          startTransition(async () => {
            await setUserPlan(userId, next);
            router.refresh();
          });
        }}
        className="rounded-xl border border-line bg-card px-2.5 py-1.5 text-sm font-semibold"
      >
        <option value="free">Miễn phí</option>
        <option value="monthly">Tháng</option>
        <option value="lifetime">Trọn đời</option>
      </select>
      {pending && <Loader2 className="size-4 animate-spin text-ink-faint" />}
    </div>
  );
}

/** Gửi email nhắc học ngay (thử nghiệm, hoặc khi chưa cài lịch chạy tự động) */
export function SendRemindersButton({ pendingCount }: { pendingCount: number }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<string | null>(null);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        variant="secondary"
        size="sm"
        disabled={pending || pendingCount === 0}
        onClick={() =>
          startTransition(async () => {
            const res = await sendRemindersNow();
            setResult(res.ok ? `Đã gửi ${res.sent} email.` : "Không gửi được.");
            router.refresh();
          })
        }
      >
        {pending ? <Loader2 className="animate-spin" /> : <Send />} Gửi nhắc học ngay
      </Button>
      {result && (
        <p role="status" className="flex items-center gap-1.5 text-sm font-semibold text-jade">
          <Check className="size-4" strokeWidth={3} /> {result}
        </p>
      )}
    </div>
  );
}
