"use client";

import { BarChart3, BookA, BookOpen, Crown, GraduationCap, Grid3x3, Layers, Lightbulb, Map, PenLine } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const NAV = [
  { href: "/hoc", label: "Lộ trình", icon: Map },
  { href: "/on-tap", label: "Ôn tập", icon: Layers },
  { href: "/tu-vung", label: "Sổ từ vựng", icon: BookA },
  { href: "/truyen", label: "Truyện đọc", icon: BookOpen },
  { href: "/luyen-viet", label: "Luyện viết", icon: PenLine },
  { href: "/pinyin", label: "Bảng pinyin", icon: Grid3x3 },
  { href: "/thi-thu", label: "Thi thử HSK", icon: GraduationCap },
  { href: "/tien-do", label: "Tiến độ", icon: BarChart3 },
  { href: "/cach-hoc", label: "Cách học", icon: Lightbulb },
  { href: "/nang-cap", label: "Nâng cấp", icon: Crown },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

/**
 * Menu đọc địa chỉ trang (usePathname) để tô mục đang mở. Ở trang có địa chỉ động (ví dụ /admin/hoc-vien/[id])
 * giá trị này chỉ có lúc chạy → layout bọc menu trong <Suspense> với bản chưa tô (pathname = "").
 */
export function SidebarNav() {
  return <SidebarNavView pathname={usePathname()} />;
}

export function SidebarNavView({ pathname }: { pathname: string }) {
  return (
    <nav className="flex flex-col gap-1">
      {NAV.map(({ href, label, icon: Icon }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "group flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[15px] font-semibold transition-colors",
              active ? "bg-brand-soft text-brand" : "text-ink-soft hover:bg-paper-2 hover:text-ink",
              href === "/nang-cap" && !active && "text-gold",
            )}
          >
            <span
              className={cn(
                "grid size-9 place-items-center rounded-xl transition-colors",
                active ? "bg-brand text-white" : "bg-paper-2 group-hover:bg-card",
              )}
            >
              <Icon className="size-[18px]" />
            </span>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function BottomNav() {
  return <BottomNavView pathname={usePathname()} />;
}

export function BottomNavView({ pathname }: { pathname: string }) {
  // Điện thoại chỉ đủ chỗ 5 mục; Sổ từ vựng, Truyện đọc, Bảng pinyin, Thi thử mở từ trang Ôn tập / Lộ trình
  const items = NAV.filter((n) => n.href !== "/pinyin" && n.href !== "/tu-vung" && n.href !== "/truyen" && n.href !== "/thi-thu" && n.href !== "/cach-hoc");
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {items.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link key={href} href={href} className="flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold">
              <span className={cn("grid h-8 w-12 place-items-center rounded-full transition-colors", active ? "bg-brand-soft text-brand" : "text-ink-faint")}>
                <Icon className="size-5" />
              </span>
              <span className={active ? "text-brand" : "text-ink-faint"}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
