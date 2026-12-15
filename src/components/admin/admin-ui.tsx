import Link from "next/link";
import { BarChart3, Receipt } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/primitives";

const TABS = [
  { href: "/admin", label: "Đơn hàng & học viên", icon: Receipt },
  { href: "/admin/thong-ke", label: "Thống kê", icon: BarChart3 },
] as const;

/** Chuyển giữa các trang quản trị */
export function AdminNav({ active }: { active: (typeof TABS)[number]["href"] }) {
  return (
    <nav aria-label="Trang quản trị" className="mb-6 flex gap-1 rounded-2xl border border-line bg-card p-1 sm:inline-flex">
      {TABS.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === active ? "page" : undefined}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors",
            href === active ? "bg-ink text-paper" : "text-ink-soft hover:bg-paper-2 hover:text-ink",
          )}
        >
          <Icon className="size-4" aria-hidden />
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function Tile({ icon, cls, value, label, sub }: { icon: React.ReactNode; cls: string; value: React.ReactNode; label: string; sub?: React.ReactNode }) {
  return (
    <Card className="p-4 sm:p-5">
      <div className={cn("grid size-10 place-items-center rounded-xl", cls)}>{icon}</div>
      <p className="mt-3 text-2xl font-extrabold tabular-nums sm:text-3xl">{value}</p>
      <p className="text-sm font-semibold text-ink-soft">{label}</p>
      {sub && <p className="mt-0.5 text-xs text-ink-faint">{sub}</p>}
    </Card>
  );
}

/** Màu và tên trạng thái đơn hàng */
export const STATUS_CLS = { pending: "bg-gold-soft text-gold", paid: "bg-jade-soft text-jade", rejected: "bg-brand-soft text-brand", cancelled: "bg-paper-2 text-ink-faint" };
export const STATUS_VI = { pending: "Chờ duyệt", paid: "Đã duyệt", rejected: "Từ chối", cancelled: "Huỷ" };
