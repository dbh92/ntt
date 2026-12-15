import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import { legal } from "@/config/site";
import { formatDateVi } from "@/lib/dates";

export type LegalSection = { id: string; title: string; body: React.ReactNode };

/** Thông tin chưa điền trong `legal` (src/config/site.ts) */
export function missingLegal(): string[] {
  const out: string[] = [];
  if (!legal.operator.trim()) out.push("tên người / đơn vị vận hành (operator)");
  if (!legal.contactEmail.trim()) out.push("email liên hệ (contactEmail)");
  return out;
}

/** Email liên hệ: link mailto, hoặc chỗ trống được tô vàng khi chưa điền */
export function ContactEmail() {
  if (!legal.contactEmail) return <Blank>email liên hệ</Blank>;
  return (
    <a href={`mailto:${legal.contactEmail}`} className="font-semibold text-brand hover:underline">
      {legal.contactEmail}
    </a>
  );
}

export function Operator() {
  return legal.operator ? <b>{legal.operator}</b> : <Blank>tên người vận hành</Blank>;
}

function Blank({ children }: { children: React.ReactNode }) {
  return <mark className="rounded bg-gold-soft px-1 font-semibold text-gold">[chưa điền: {children}]</mark>;
}

export function LegalPage({ title, intro, sections, other }: { title: string; intro: React.ReactNode; sections: LegalSection[]; other: { href: string; label: string } }) {
  const missing = missingLegal();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="text-sm font-bold tracking-wide text-brand uppercase">Pháp lý</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-ink-faint">Cập nhật ngày {formatDateVi(legal.updatedAt)}</p>

      {missing.length > 0 && (
        <div role="note" className="mt-6 flex gap-3 rounded-2xl border border-gold/40 bg-gold-soft p-4 text-sm">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-gold" />
          <p>
            <b>Dành cho chủ web:</b> chưa điền {missing.join(" và ")} trong <code>legal</code> ở file <code>src/config/site.ts</code>. Ô nhắc này tự ẩn khi đã điền đủ.
          </p>
        </div>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-[15rem_1fr]">
        <nav aria-label="Mục lục" className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-bold tracking-wide text-ink-faint uppercase">Mục lục</p>
          <ol className="mt-3 space-y-1.5 text-sm">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex gap-2 text-ink-soft hover:text-brand">
                  <span className="w-5 shrink-0 text-right font-semibold text-ink-faint tabular-nums">{i + 1}.</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
          <Link href={other.href} className="mt-6 inline-block text-sm font-semibold text-brand hover:underline">
            {other.label} →
          </Link>
        </nav>

        <article className="max-w-3xl">
          <div className="text-[15px] leading-relaxed text-ink-soft">{intro}</div>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="mt-10 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-ink">
                {i + 1}. {s.title}
              </h2>
              <div className="legal-body mt-3 space-y-3 text-[15px] leading-relaxed text-ink-soft">{s.body}</div>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
