import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { allLessons, getLesson, hskLessons, lessonLabel, nextLesson, storiesAfter, storyLabel, type Lesson, type Word } from "@/content";
import chart from "@/content/generated/pinyin-chart.json";
import { canAccess, getCurrentUser, getProgressMap } from "@/server/data";
import { LessonPlayer } from "@/components/lesson/lesson-player";
import type { ToneChars } from "@/components/lesson/pinyin-blocks";
import { LockedLesson } from "@/components/lesson/locked-lesson";
import { Skeleton } from "@/components/ui/primitives";

export function generateStaticParams() {
  return allLessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hoc/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return { title: "Không tìm thấy bài học" };
  return { title: `${lessonLabel(lesson)}: ${lesson.title}`, description: lesson.description };
}

export default function LessonPage({ params }: PageProps<"/hoc/[slug]">) {
  // Đọc params bên trong Suspense → mọi link bài học dùng chung một khung tải trước, chuyển trang tức thì.
  return (
    <Suspense fallback={<LessonSkeleton />}>
      <LessonGate params={params} />
    </Suspense>
  );
}

/** Chỉ gửi xuống trình duyệt các âm tiết mà bài pinyin cần, không gửi cả bảng. */
function toneCharsFor(lesson: Lesson): ToneChars {
  if (lesson.kind !== "pinyin") return {};
  const all = chart as unknown as ToneChars;
  const out: ToneChars = {};
  for (const b of lesson.blocks) if (b.type === "tones" && all[b.syllable]) out[b.syllable] = all[b.syllable];
  return out;
}

/** Từ của các bài trước – làm phương án nhiễu cho câu hỏi trắc nghiệm. */
function distractorsFor(lesson: Lesson): Word[] {
  if (lesson.kind !== "hsk") return [];
  return hskLessons.filter((l) => l.number < lesson.number && l.number >= lesson.number - 3).flatMap((l) => l.words);
}

async function LessonGate({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();
  const user = await getCurrentUser();
  const label = lessonLabel(lesson);

  if (!canAccess(lesson, user)) return <LockedLesson lesson={lesson} label={label} loggedIn={!!user} />;

  const progress = user ? (await getProgressMap(user.id))[lesson.slug] : undefined;
  const next = nextLesson(lesson.slug);
  // Bài mở được thì truyện sau bài cũng mở được (cùng quy tắc Premium)
  const [story] = storiesAfter(lesson.slug);

  return (
    <LessonPlayer
      lesson={lesson}
      label={label}
      initialDone={progress?.stepsDone ?? []}
      loggedIn={!!user}
      toneChars={toneCharsFor(lesson)}
      extraWords={distractorsFor(lesson)}
      story={story ? { slug: story.slug, title: story.title, label: storyLabel(story) } : null}
      next={next ? { slug: next.slug, title: next.title, label: lessonLabel(next), locked: !canAccess(next, user) } : null}
    />
  );
}

function LessonSkeleton() {
  return (
    <div className="min-h-dvh">
      <div className="border-b border-line bg-paper/90">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
          <Skeleton className="size-10 rounded-xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-40" />
            <Skeleton className="h-2.5 w-full rounded-full" />
          </div>
          <Skeleton className="h-7 w-16 rounded-xl" />
        </div>
      </div>
      <div className="mx-auto grid max-w-4xl gap-8 px-4 pt-10 sm:px-6 md:grid-cols-[1fr_auto]">
        <div className="space-y-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-40 w-full rounded-3xl" />
          <Skeleton className="h-14 w-48 rounded-2xl" />
        </div>
        <Skeleton className="mx-auto size-56 rounded-[3rem] sm:size-64" />
      </div>
    </div>
  );
}
