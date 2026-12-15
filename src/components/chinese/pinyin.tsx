import { tokenize } from "@/lib/pinyin";
import { cn } from "@/lib/utils";

/** Pinyin tô màu theo thanh điệu. Dùng được ở cả Server và Client Component. */
export function Pinyin({ text, className, colored = true }: { text: string; className?: string; colored?: boolean }) {
  if (!colored) return <span className={className}>{text}</span>;
  return (
    <span className={cn("font-medium", className)}>
      {tokenize(text).map((t, i) =>
        t.kind === "syllable" ? (
          <span key={i} className={`tone-${t.tone}`}>
            {t.text}
          </span>
        ) : (
          <span key={i}>{t.text}</span>
        ),
      )}
    </span>
  );
}

/** Chữ Hán font Khải thư */
export function Hanzi({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span lang="zh-CN" className={cn("font-kai", className)}>
      {children}
    </span>
  );
}

/** Nhãn Hán Việt kiểu con dấu nhỏ */
export function HanViet({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-md border border-brand-muted bg-brand-soft px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-brand uppercase", className)}>
      <span className="opacity-70">HV</span>
      {text}
    </span>
  );
}
