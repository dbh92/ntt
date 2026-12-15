import type { Metadata } from "next";
import { Suspense } from "react";
import { hskLessons, lessonLabel } from "@/content";
import { canAccess, getCardsByLesson, getCurrentUser } from "@/server/data";
import { PageHeader } from "@/components/app/guest-prompt";
import { WordBook, type WordBookGroup, type WordStatus } from "@/components/vocab/word-book";
import { Skeleton } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Sổ từ vựng" };

export default function VocabBookPage() {
  return (
    <>
      <PageHeader
        eyebrow="Chữ Hán · Pinyin · Hán Việt · Nghĩa"
        title="Sổ từ vựng"
        desc="Mọi từ của khoá học ở một chỗ. Gõ bất kỳ cách nào để tra: 你好, nihao, nhĩ hảo hay “xin chào”."
      />
      <Suspense fallback={<BookSkeleton />}>
        <WordBookGate />
      </Suspense>
    </>
  );
}

async function WordBookGate() {
  const me = await getCurrentUser();
  const cards = me ? await getCardsByLesson(me.id) : [];
  const status = new Map<string, WordStatus>();
  for (const c of cards) {
    // "Đã thuộc": ôn đúng từ 3 lần trở lên và quên không quá một nửa số lần ôn
    status.set(c.wordId, c.reps >= 3 && c.lapses * 2 <= c.reps ? "known" : "learning");
  }

  const groups: WordBookGroup[] = hskLessons.map((l) => {
    const open = canAccess(l, me);
    return {
      slug: l.slug,
      label: lessonLabel(l),
      title: l.title,
      locked: !open,
      count: l.words.length,
      // Bài khoá: chỉ gửi số lượng từ, không gửi nội dung
      words: open
        ? l.words.map((w) => ({
            id: w.id,
            hanzi: w.hanzi,
            pinyin: w.pinyin,
            hanViet: w.hanViet,
            meaning: w.meaning,
            pos: w.pos,
            example: w.example,
            note: w.note,
            status: status.get(w.id) ?? "new",
          }))
        : [],
    };
  });

  return <WordBook groups={groups} signedIn={!!me} />;
}

function BookSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-14 rounded-2xl" />
      <div className="flex gap-2">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-9 w-24 rounded-full" />
        ))}
      </div>
      {Array.from({ length: 6 }, (_, i) => (
        <Skeleton key={i} className="h-20 rounded-2xl" />
      ))}
    </div>
  );
}
