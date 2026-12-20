import { Check, Crown, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { freeFeatures, premiumFeatures, pricing, type PaidPlan } from "@/config/site";
import { formatVnd } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";

/** Bảng giá 3 cột: Miễn phí · Tháng · Trọn đời. Dùng ở trang chủ, /bang-gia và /nang-cap (khách). */
export function PlanCards({
  loggedIn,
  renderAction,
}: {
  loggedIn: boolean;
  /** Tuỳ biến nút ở thẻ trả phí (trang nâng cấp dùng nút tạo đơn) */
  renderAction?: (plan: PaidPlan) => ReactNode;
}) {
  const monthlyYear = pricing.monthly.price * 12;
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="flex flex-col rounded-[2rem] border border-line bg-card p-6 shadow-card">
        <p className="text-lg font-extrabold">Miễn phí</p>
        <p className="mt-3 text-4xl font-extrabold">0đ</p>
        <p className="text-sm text-ink-soft">mãi mãi</p>
        <ul className="mt-6 flex-1 space-y-2.5 text-sm">
          {freeFeatures.map((f) => (
            <li key={f} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-jade" strokeWidth={3} /> {f}
            </li>
          ))}
        </ul>
        <LinkButton href={loggedIn ? "/hoc" : "/dang-ky"} variant="secondary" size="lg" className="mt-6">
          {loggedIn ? "Vào học" : "Bắt đầu miễn phí"}
        </LinkButton>
      </div>

      {(["monthly", "lifetime"] as const).map((plan) => {
        const p = pricing[plan];
        const best = plan === "lifetime";
        return (
          <div
            key={plan}
            className={cn(
              "relative flex flex-col rounded-[2rem] border bg-card p-6 shadow-card",
              best ? "border-2 border-gold shadow-pop" : "border-line",
            )}
          >
            {p.highlight && (
              <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-white">
                <Sparkles className="size-3" /> {p.highlight}
              </span>
            )}
            <p className="flex items-center gap-2 text-lg font-extrabold">
              <Crown className={cn("size-5", best ? "text-gold" : "text-brand")} /> {p.name}
            </p>
            <p className="mt-3 text-4xl font-extrabold">{formatVnd(p.price)}</p>
            <p className="text-sm text-ink-soft">
              {p.period}
              {best && ` · rẻ hơn ${Math.round((1 - p.price / monthlyYear) * 100)}% so với trả tháng 1 năm`}
            </p>
            <ul className="mt-6 flex-1 space-y-2.5 text-sm">
              {premiumFeatures.map((f) => (
                <li key={f} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-jade" strokeWidth={3} /> {f}
                </li>
              ))}
              {best && (
                <li className="flex gap-2 font-semibold">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={3} /> Dùng mãi mãi, gồm cả các bài HSK 3 mới khi ra mắt
                </li>
              )}
            </ul>
            <div className="mt-6">
              {renderAction ? (
                renderAction(plan)
              ) : (
                <LinkButton href={loggedIn ? "/nang-cap" : "/dang-ky?next=/nang-cap"} variant={best ? "gold" : "primary"} size="lg" className="w-full">
                  Chọn gói này
                </LinkButton>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
