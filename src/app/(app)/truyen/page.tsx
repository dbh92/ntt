import type { Metadata } from "next";
import { Check, Crown } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { allStories, isFreeStory, lessonLabel, storyLabel, storyLesson, unitOf, type Story } from "@/content";
import { cn } from "@/lib/utils";
import { canAccessStory, getCurrentUser, getProgressMap, getStoryMap, type ProgressEntry, type StoryEntry } from "@/server/data";
import { PageHeader } from "@/components/app/guest-prompt";
import { Badge } from "@/components/ui/primitives";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";

export const metadata: Metadata = {
  title: "Truyện đọc ngắn",
  description: "Truyện tiếng Trung ngắn cho người mới học HSK 1 – HSK 2: chỉ dùng từ đã học, có pinyin trên từng từ, bấm vào từ để xem nghĩa, nghe đọc cả truyện.",
};

type CardState = { locked: boolean; read: StoryEntry | null; ready: boolean } | null;

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Đọc hiểu"
        title="Truyện đọc ngắn"
        desc="Mỗi chặng một truyện, chỉ dùng từ bạn đã học. Pinyin hiện trên từng từ, bấm vào từ để xem nghĩa, nghe đọc cả truyện rồi trả lời vài câu hỏi."
      />
      <Suspense fallback={<StoryGrid states={null} />}>
        <PersonalStories />
      </Suspense>
    </>
  );
}

async function PersonalStories() {
  const me = await getCurrentUser();
  const [reads, progress]: [Record<string, StoryEntry>, Record<string, ProgressEntry>] = me
    ? await Promise.all([getStoryMap(me.id), getProgressMap(me.id)])
    : [{}, {}];
  const states = Object.fromEntries(
    allStories.map((s) => [s.slug, { locked: !canAccessStory(s, me), read: reads[s.slug] ?? null, ready: !me || !!progress[s.afterLesson]?.completedAt }]),
  );
  return <StoryGrid states={states} />;
}

function StoryGrid({ states }: { states: Record<string, NonNullable<CardState>> | null }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {allStories.map((s) => (
        <li key={s.slug}>
          <StoryCard story={s} state={states?.[s.slug] ?? null} />
        </li>
      ))}
    </ul>
  );
}

function StoryCard({ story, state }: { story: Story; state: CardState }) {
  const lesson = storyLesson(story);
  const unit = unitOf(lesson.slug);
  const locked = state ? state.locked : !isFreeStory(story);
  return (
    <Link
      href={`/truyen/${story.slug}`}
      className="group relative flex h-full gap-4 overflow-hidden rounded-3xl border border-line bg-card p-5 shadow-card transition-colors hover:border-indigo/40"
    >
      <span
        className={cn(
          "grid size-16 shrink-0 -rotate-3 place-items-center rounded-2xl transition-transform group-hover:rotate-0",
          locked ? "bg-paper-2 text-ink-faint" : state?.read ? "bg-jade text-white" : "bg-indigo-soft text-indigo",
        )}
      >
        <Hanzi className="text-4xl leading-none">{story.icon}</Hanzi>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-bold tracking-wide text-ink-faint uppercase">
          {storyLabel(story)} · {unit?.level} · sau {lessonLabel(lesson)}
        </span>
        <span className="mt-0.5 block text-lg leading-snug font-extrabold">{story.title}</span>
        <span className="block">
          <Hanzi className="text-lg">{story.titleZh}</Hanzi> <Pinyin text={story.titlePinyin} className="text-sm text-ink-soft" />
        </span>
        <span className="mt-1 block text-sm text-ink-soft">{story.summary}</span>
        <span className="mt-3 flex flex-wrap gap-2">
          {locked ? (
            <Badge tone="gold">
              <Crown className="size-3" /> Premium
            </Badge>
          ) : state?.read ? (
            <Badge tone="jade">
              <Check className="size-3" /> Đã đọc · đúng {state.read.bestCorrect}/{state.read.total} câu
            </Badge>
          ) : state && !state.ready ? (
            <Badge>Nên học xong {lessonLabel(lesson)} trước</Badge>
          ) : (
            <Badge tone="indigo">{story.questions.length} câu hỏi đọc hiểu</Badge>
          )}
        </span>
      </span>
    </Link>
  );
}
