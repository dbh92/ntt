import { ArrowLeft, Check, Crown, Lock } from "lucide-react";
import Link from "next/link";
import type { Lesson } from "@/content";
import { pricing, premiumFeatures } from "@/config/site";
import { formatVnd } from "@/lib/dates";
import { LinkButton } from "@/components/ui/button";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { lessonAnchor, pathHref } from "@/lib/path-anchor";

/** Màn xem trước bài Premium: cho thấy giá trị của bài, nhưng không gửi nội dung bài xuống trình duyệt. */
export function LockedLesson({ lesson, label, loggedIn }: { lesson: Lesson; label: string; loggedIn: boolean }) {
  const preview = lesson.kind === "hsk" ? lesson.words.slice(0, 6) : [];
  const hidden = lesson.kind === "hsk" ? lesson.words.length - preview.length : 0;
  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href={pathHref(lessonAnchor(lesson.slug))} className="flex items-center gap-1.5 rounded-xl px-2 py-2 text-sm font-semibold text-ink-soft hover:bg-paper-2 hover:text-ink">
            <ArrowLeft className="size-4" /> Lộ trình
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pt-8 pb-24 sm:px-6 sm:pt-12">
        <div className="grid gap-10 md:grid-cols-[1fr_20rem]">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-sm font-bold text-gold">
              <Crown className="size-4" /> {label} · Premium
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{lesson.title}</h1>
            {lesson.kind === "hsk" && (
              <p className="mt-2">
                <Hanzi className="text-2xl">{lesson.titleZh}</Hanzi> <Pinyin text={lesson.titlePinyin} className="ml-1 text-ink-soft" />
              </p>
            )}
            <p className="mt-3 text-lg text-ink-soft">{lesson.description}</p>

            <ul className="mt-6 space-y-2">
              {lesson.goals.map((g) => (
                <li key={g} className="flex gap-2.5">
                  <Check className="mt-1 size-4 shrink-0 text-jade" strokeWidth={3} />
                  {g}
                </li>
              ))}
            </ul>

            {preview.length > 0 && (
              <div className="mt-8">
                <p className="text-sm font-extrabold tracking-wide text-ink-faint uppercase">Từ mới trong bài</p>
                <div className="relative mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {preview.map((w, i) => (
                    <div key={w.id} className={i >= 3 ? "pointer-events-none blur-[5px] select-none" : ""} aria-hidden={i >= 3}>
                      <div className="rounded-2xl border border-line bg-card p-3">
                        <Hanzi className="text-2xl">{w.hanzi}</Hanzi>
                        <p className="text-sm">
                          <Pinyin text={w.pinyin} />
                        </p>
                        <p className="truncate text-sm text-ink-soft">{i >= 3 ? "••••••" : w.meaning}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {hidden > 0 && <p className="mt-2 text-sm text-ink-faint">và {hidden} từ khác, cùng hội thoại, ngữ pháp, luyện viết chữ Hán.</p>}
              </div>
            )}
          </div>

          <aside className="h-fit rounded-[2rem] border-2 border-gold/40 bg-card p-6 shadow-pop md:sticky md:top-8">
            <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-gold-soft text-gold">
              <Lock className="size-7" />
            </div>
            <h2 className="mt-4 text-center text-xl font-extrabold">Mở khoá toàn bộ khoá học</h2>
            <p className="mt-1 text-center text-sm text-ink-soft">
              Chỉ từ <b className="text-ink">{formatVnd(pricing.monthly.price)}</b>/tháng hoặc <b className="text-ink">{formatVnd(pricing.lifetime.price)}</b> trọn đời.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {premiumFeatures.slice(0, 4).map((f) => (
                <li key={f} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-jade" strokeWidth={3} />
                  {f}
                </li>
              ))}
            </ul>
            <LinkButton href={loggedIn ? "/nang-cap" : `/dang-ky?next=/nang-cap`} variant="gold" size="lg" className="mt-6 w-full">
              <Crown /> Nâng cấp Premium
            </LinkButton>
            {!loggedIn && (
              <p className="mt-3 text-center text-sm text-ink-soft">
                Đã có Premium?{" "}
                <Link href={`/dang-nhap?next=/hoc/${lesson.slug}`} className="font-semibold text-brand hover:underline">
                  Đăng nhập
                </Link>
              </p>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
