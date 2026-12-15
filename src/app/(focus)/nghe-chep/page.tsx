import type { Metadata } from "next";
import { Suspense } from "react";
import { hskLessons, getWord } from "@/content";
import { canAccess, getCurrentUser, getProgressMap, getWeakWordIds } from "@/server/data";
import type { DictationItem } from "@/lib/dictation";
import { syllablesOf } from "@/lib/pinyin";
import { DictationPlayer } from "@/components/review/dictation-player";
import { LinkButton } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/primitives";
import { Hanzi } from "@/components/chinese/pinyin";

export const metadata: Metadata = { title: "Nghe chép pinyin" };

const MIN_WORDS = 4;
/** Câu hội thoại đủ ngắn để gõ lại (tính theo số âm tiết) */
const MAX_SENTENCE_SYLLABLES = 7;

export default function DictationPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl space-y-4 px-4 pt-24">
          <Skeleton className="h-3 rounded-full" />
          <Skeleton className="h-[28rem] rounded-[2rem]" />
        </div>
      }
    >
      <DictationGate />
    </Suspense>
  );
}

async function DictationGate() {
  const me = await getCurrentUser();
  if (!me) {
    return (
      <Notice char="听" title="Nghe chép pinyin">
        Nghe từ và câu ngắn rồi gõ lại pinyin. Bài luyện chỉ ra chính xác bạn nghe nhầm âm hay nhầm thanh. Đăng ký miễn phí để luyện với những từ bạn đã học.
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          <LinkButton href="/dang-ky?next=/nghe-chep" size="lg">
            Đăng ký miễn phí
          </LinkButton>
          <LinkButton href="/dang-nhap?next=/nghe-chep" size="lg" variant="secondary">
            Đăng nhập
          </LinkButton>
        </div>
      </Notice>
    );
  }

  const [weakIds, progress] = await Promise.all([getWeakWordIds(me.id), getProgressMap(me.id)]);
  const words: DictationItem[] = [];
  for (const id of weakIds) {
    const found = getWord(id);
    if (!found || !canAccess(found.lesson, me)) continue;
    const w = found.word;
    words.push({ id: w.id, zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning, kind: "word", wordId: w.id, hanViet: w.hanViet });
  }

  if (words.length < MIN_WORDS) {
    return (
      <Notice char="学" title="Học thêm một chút đã nhé">
        Nghe chép dùng các từ bạn đã học. Hãy học xong phần Từ vựng của Bài 1 (cần ít nhất {MIN_WORDS} từ), rồi quay lại đây.
        <LinkButton href="/hoc" size="lg" className="mt-6">
          Về lộ trình
        </LinkButton>
      </Notice>
    );
  }

  // Câu ngắn trong hội thoại của các bài đã học phần Hội thoại
  const sentences: DictationItem[] = [];
  const seen = new Set<string>();
  for (const lesson of hskLessons) {
    if (!canAccess(lesson, me) || !progress[lesson.slug]?.stepsDone.includes("dialogue")) continue;
    lesson.dialogues.forEach((d, di) =>
      d.lines.forEach((line, li) => {
        const n = syllablesOf(line.pinyin).length;
        if (n < 2 || n > MAX_SENTENCE_SYLLABLES || seen.has(line.zh)) return;
        seen.add(line.zh);
        sentences.push({ id: `${lesson.slug}-${di}-${li}`, zh: line.zh, pinyin: line.pinyin, vi: line.vi, kind: "sentence" });
      }),
    );
  }

  return <DictationPlayer words={words} sentences={sentences} />;
}

function Notice({ char, title, children }: { char: string; title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto grid min-h-dvh max-w-lg place-items-center px-4 text-center">
      <div className="w-full rounded-[2rem] border border-line bg-card p-8 shadow-card">
        <div className="mx-auto grid size-24 -rotate-6 place-items-center rounded-3xl border-2 border-indigo/30 bg-indigo-soft">
          <Hanzi className="text-6xl leading-none text-indigo">{char}</Hanzi>
        </div>
        <h1 className="mt-5 text-2xl font-extrabold">{title}</h1>
        <div className="mt-2 text-ink-soft">{children}</div>
      </div>
    </main>
  );
}
