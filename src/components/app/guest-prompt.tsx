import type { ReactNode } from "react";
import { LinkButton } from "@/components/ui/button";
import { Hanzi } from "@/components/chinese/pinyin";

/** Khung mời đăng ký cho các trang cần tài khoản (ôn tập, tiến độ, nâng cấp). */
export function GuestPrompt({ char, title, children, next }: { char: string; title: string; children: ReactNode; next: string }) {
  return (
    <div className="mx-auto max-w-lg rounded-[2rem] border border-line bg-card p-8 text-center shadow-card">
      <div className="mx-auto grid size-24 -rotate-6 place-items-center rounded-3xl border-2 border-brand-muted bg-brand-soft">
        <Hanzi className="text-6xl leading-none text-brand">{char}</Hanzi>
      </div>
      <h2 className="mt-5 text-2xl font-extrabold">{title}</h2>
      <div className="mt-2 text-ink-soft">{children}</div>
      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        <LinkButton href={`/dang-ky?next=${encodeURIComponent(next)}`} size="lg">
          Đăng ký miễn phí
        </LinkButton>
        <LinkButton href={`/dang-nhap?next=${encodeURIComponent(next)}`} size="lg" variant="secondary">
          Đăng nhập
        </LinkButton>
      </div>
    </div>
  );
}

export function PageHeader({ eyebrow, title, desc, aside }: { eyebrow?: string; title: ReactNode; desc?: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="text-sm font-bold tracking-wide text-brand uppercase">{eyebrow}</p>}
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        {desc && <p className="mt-2 max-w-2xl text-ink-soft">{desc}</p>}
      </div>
      {aside}
    </div>
  );
}
