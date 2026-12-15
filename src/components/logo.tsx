import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/config/site";

/** Con dấu son (印章) với chữ 中 – logo thương hiệu */
export function Seal({ size = 40, className, char = "中" }: { size?: number; className?: string; char?: string }) {
  return (
    <span
      className={cn("relative inline-grid shrink-0 place-items-center rounded-[28%] bg-brand text-white shadow-[inset_0_0_0_2px_rgba(255,255,255,0.25)]", className)}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <span className="font-kai leading-none font-bold" style={{ fontSize: size * 0.62 }}>
        {char}
      </span>
      <span className="pointer-events-none absolute inset-[3px] rounded-[24%] border border-white/35" />
    </span>
  );
}

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2.5", className)}>
      <Seal size={38} className="transition-transform group-hover:-rotate-6" />
      <span className="leading-tight">
        <span className="block text-[17px] font-extrabold tracking-tight">{site.name}</span>
        <span className="block text-[11px] font-medium text-ink-faint">Học tiếng Trung kiểu người Việt</span>
      </span>
    </Link>
  );
}
