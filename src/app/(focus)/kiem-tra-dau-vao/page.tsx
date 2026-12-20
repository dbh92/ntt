import type { Metadata } from "next";
import { io } from "next/cache";
import { Suspense } from "react";
import { firstLessonOf, getLesson, lessonLabel, levelLessons, levelWordPool } from "@/content";
import { buildStage, PLACEMENT_STAGES, type PlacementStageId } from "@/lib/placement";
import { canAccess, getCurrentUser, getStartLesson } from "@/server/data";
import { PlacementPlayer, type StartLesson } from "@/components/placement/placement-player";
import { Skeleton } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Kiểm tra đầu vào",
  description: "Bài kiểm tra trình độ khoảng 5 phút: Pinyin, HSK 1, HSK 2, HSK 3. Biết mình ở đâu và bỏ qua các bài đã biết.",
};

export default function PlacementPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-xl space-y-4 px-4 pt-24">
          <Skeleton className="mx-auto size-28 rounded-[2rem]" />
          <Skeleton className="mx-auto h-10 w-2/3" />
          <Skeleton className="h-40 rounded-3xl" />
        </div>
      }
    >
      <PlacementGate />
    </Suspense>
  );
}

async function PlacementGate() {
  const user = await getCurrentUser();
  const current = user ? await getStartLesson(user.id) : null;
  const currentLesson = current ? getLesson(current) : undefined;

  const starts = Object.fromEntries(
    PLACEMENT_STAGES.map((s) => {
      const l = firstLessonOf(s.id);
      return [s.id, { slug: l.slug, title: l.title, label: lessonLabel(l), locked: !canAccess(l, user) }];
    }),
  ) as Record<PlacementStageId, StartLesson>;

  // Câu hỏi ngẫu nhiên: sinh khi có yêu cầu, không lưu vào khung tĩnh
  await io();
  const items = buildStage("pinyin", (level) => ({ lessons: levelLessons(level), pool: levelWordPool(level) }));
  return (
    <PlacementPlayer
      initialItems={items}
      loggedIn={!!user}
      starts={starts}
      current={currentLesson ? { slug: currentLesson.slug, title: currentLesson.title, label: lessonLabel(currentLesson), locked: false } : null}
    />
  );
}
