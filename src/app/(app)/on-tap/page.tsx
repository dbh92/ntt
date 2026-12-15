import type { Metadata } from "next";
import { BookA, CalendarClock, Layers, Zap, Ear, AudioLines, GraduationCap } from "lucide-react";
import { Suspense } from "react";
import { getLesson, getWord, lessonLabel } from "@/content";
import { canAccess, getCurrentUser, getDueCards, getNextDue, getStats } from "@/server/data";
import { GuestPrompt, PageHeader } from "@/components/app/guest-prompt";
import { ReviewSession, type ReviewItem } from "@/components/review/review-session";
import { LinkButton } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/primitives";
import { formatDateTimeVi } from "@/lib/dates";
import { Hanzi } from "@/components/chinese/pinyin";

export const metadata: Metadata = { title: "Ôn tập flashcard" };

export default function ReviewPage() {
  return (
    <>
      <PageHeader
        eyebrow="Lặp lại ngắt quãng · FSRS"
        title="Ôn tập"
        desc="Thẻ xuất hiện đúng lúc bạn sắp quên. Mỗi ngày chỉ cần vài phút là nhớ từ lâu dài."
        aside={
          <div className="flex flex-wrap gap-2">
            <LinkButton href="/luyen-tap" variant="secondary">
              <Zap className="text-gold" /> Luyện nhanh 10 câu
            </LinkButton>
            <LinkButton href="/nghe-chep" variant="secondary">
              <Ear className="text-indigo" /> Nghe chép
            </LinkButton>
            <LinkButton href="/luyen-thanh" variant="secondary">
              <AudioLines className="text-brand" /> Luyện tai thanh
            </LinkButton>
            <LinkButton href="/tu-vung" variant="secondary">
              <BookA /> Sổ từ vựng
            </LinkButton>
            <LinkButton href="/thi-thu" variant="secondary">
              <GraduationCap className="text-indigo" /> Thi thử HSK
            </LinkButton>
          </div>
        }
      />
      <Suspense fallback={<Skeleton className="mx-auto h-[28rem] max-w-xl rounded-[2rem]" />}>
        <ReviewGate />
      </Suspense>
    </>
  );
}

async function ReviewGate() {
  const me = await getCurrentUser();
  if (!me) {
    return (
      <GuestPrompt char="记" title="Lưu từ vựng để ôn mỗi ngày" next="/on-tap">
        Mỗi từ bạn học sẽ tự động thành một thẻ ôn tập. Hệ thống tính toán thời điểm ôn tối ưu cho từng thẻ.
      </GuestPrompt>
    );
  }

  const rows = await getDueCards(me.id, 60);
  const items: ReviewItem[] = [];
  for (const r of rows) {
    const found = getWord(r.wordId);
    if (!found || !canAccess(found.lesson, me)) continue;
    items.push({ wordId: r.wordId, word: found.word, lesson: `${lessonLabel(found.lesson)} · ${found.lesson.title}`, card: r.card });
  }

  if (items.length === 0) {
    const [stats, nextDue] = await Promise.all([getStats(me.id), getNextDue(me.id)]);
    return (
      <div className="mx-auto max-w-lg rounded-[2rem] border border-line bg-card p-8 text-center shadow-card">
        <div className="mx-auto grid size-24 rotate-6 place-items-center rounded-3xl border-2 border-jade/30 bg-jade-soft">
          <Hanzi className="text-6xl leading-none text-jade">好</Hanzi>
        </div>
        {stats.wordsLearned === 0 ? (
          <>
            <h2 className="mt-5 text-2xl font-extrabold">Chưa có thẻ nào</h2>
            <p className="mt-2 text-ink-soft">Học phần Từ vựng của một bài HSK, các từ sẽ tự vào bộ thẻ ôn tập.</p>
            <LinkButton href={`/hoc/${getLesson("bai-1-xin-chao")?.slug ?? ""}`} size="lg" className="mt-6">
              <Layers /> Học Bài 1
            </LinkButton>
          </>
        ) : (
          <>
            <h2 className="mt-5 text-2xl font-extrabold">Xong hết thẻ hôm nay!</h2>
            <p className="mt-2 text-ink-soft">
              Bạn đang ghi nhớ <b className="text-ink">{stats.wordsLearned}</b> từ.
            </p>
            {nextDue && (
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-paper-2 px-4 py-2 text-sm font-semibold">
                <CalendarClock className="size-4 text-indigo" /> Thẻ tiếp theo: {formatDateTimeVi(nextDue)}
              </p>
            )}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <LinkButton href="/luyen-tap" size="lg">
                <Zap /> Luyện nhanh 10 câu
              </LinkButton>
              <LinkButton href="/hoc" size="lg" variant="secondary">
                Học bài mới
              </LinkButton>
            </div>
          </>
        )}
      </div>
    );
  }

  return <ReviewSession items={items} />;
}
