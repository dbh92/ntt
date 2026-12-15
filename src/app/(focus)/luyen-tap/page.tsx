import type { Metadata } from "next";
import { Suspense } from "react";
import { hskLessons, getWord, type Word } from "@/content";
import { canAccess, getCurrentUser, getWeakWordIds } from "@/server/data";
import { PracticePlayer } from "@/components/review/practice-player";
import { LinkButton } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/primitives";
import { Hanzi } from "@/components/chinese/pinyin";

export const metadata: Metadata = { title: "Luyện tập nhanh" };

/** Cần ít nhất chừng này từ đã học để câu hỏi có đủ phương án */
const MIN_WORDS = 4;

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl space-y-4 px-4 pt-24">
          <Skeleton className="h-3 rounded-full" />
          <Skeleton className="h-96 rounded-[2rem]" />
        </div>
      }
    >
      <PracticeGate />
    </Suspense>
  );
}

async function PracticeGate() {
  const me = await getCurrentUser();
  if (!me) {
    return (
      <Notice char="练" title="Luyện tập nhanh 10 câu">
        Đăng ký miễn phí để luyện lại những từ bạn đã học. Từ nào hay sai sẽ được hỏi nhiều hơn.
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          <LinkButton href="/dang-ky?next=/luyen-tap" size="lg">
            Đăng ký miễn phí
          </LinkButton>
          <LinkButton href="/dang-nhap?next=/luyen-tap" size="lg" variant="secondary">
            Đăng nhập
          </LinkButton>
        </div>
      </Notice>
    );
  }

  const focus: Word[] = [];
  for (const id of await getWeakWordIds(me.id)) {
    const found = getWord(id);
    if (found && canAccess(found.lesson, me)) focus.push(found.word);
  }

  if (focus.length < MIN_WORDS) {
    return (
      <Notice char="学" title="Học thêm một chút đã nhé">
        Luyện tập nhanh dùng các từ bạn đã học. Hãy học xong phần Từ vựng của Bài 1 (cần ít nhất {MIN_WORDS} từ), rồi quay lại đây.
        <LinkButton href="/hoc" size="lg" className="mt-6">
          Về lộ trình
        </LinkButton>
      </Notice>
    );
  }

  const pool = hskLessons.filter((l) => canAccess(l, me)).flatMap((l) => l.words);
  return <PracticePlayer focus={focus} pool={pool} />;
}

function Notice({ char, title, children }: { char: string; title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto grid min-h-dvh max-w-lg place-items-center px-4 text-center">
      <div className="w-full rounded-[2rem] border border-line bg-card p-8 shadow-card">
        <div className="mx-auto grid size-24 -rotate-6 place-items-center rounded-3xl border-2 border-brand-muted bg-brand-soft">
          <Hanzi className="text-6xl leading-none text-brand">{char}</Hanzi>
        </div>
        <h1 className="mt-5 text-2xl font-extrabold">{title}</h1>
        <div className="mt-2 text-ink-soft">{children}</div>
      </div>
    </main>
  );
}
