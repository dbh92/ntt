import type { Metadata } from "next";
import { ArrowLeft, Crown, Lock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { allStories, getStory, lessonLabel, readyStory, storyLabel, storyLesson, type Story } from "@/content";
import { canAccessStory, getCurrentUser, getProgressMap, getStoryMap, type ProgressEntry, type StoryEntry } from "@/server/data";
import { StoryReader } from "@/components/story/story-reader";
import { LinkButton } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/primitives";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";

export function generateStaticParams() {
  return allStories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/truyen/[slug]">): Promise<Metadata> {
  const story = getStory((await params).slug);
  if (!story) return { title: "Không tìm thấy truyện" };
  return { title: `${storyLabel(story)}: ${story.title} (${story.titleZh})`, description: story.summary };
}

export default function StoryPage({ params }: PageProps<"/truyen/[slug]">) {
  return (
    <Suspense fallback={<StorySkeleton />}>
      <StoryGate params={params} />
    </Suspense>
  );
}

async function StoryGate({ params }: { params: Promise<{ slug: string }> }) {
  const story = getStory((await params).slug);
  if (!story) notFound();
  const user = await getCurrentUser();
  const label = storyLabel(story);

  // Truyện Premium: chỉ gửi tên và tóm tắt, không gửi nội dung truyện xuống trình duyệt
  if (!canAccessStory(story, user)) return <LockedStory story={story} label={label} loggedIn={!!user} />;

  const lesson = storyLesson(story);
  const [progress, reads]: [Record<string, ProgressEntry>, Record<string, StoryEntry>] = user
    ? await Promise.all([getProgressMap(user.id), getStoryMap(user.id)])
    : [{}, {}];
  const prev = reads[story.slug] ?? null;
  // Đã đăng nhập mà chưa học xong bài của truyện → nhắc nhẹ (vẫn cho đọc)
  const behind = user && !progress[lesson.slug]?.completedAt ? { slug: lesson.slug, label: lessonLabel(lesson), title: lesson.title } : null;
  const i = allStories.indexOf(story);
  const next = allStories[i + 1];

  return (
    <StoryReader
      story={readyStory(story)}
      label={label}
      loggedIn={!!user}
      prev={prev}
      behind={behind}
      next={next ? { slug: next.slug, title: next.title, label: storyLabel(next), locked: !canAccessStory(next, user) } : null}
    />
  );
}

function LockedStory({ story, label, loggedIn }: { story: Story; label: string; loggedIn: boolean }) {
  const lesson = storyLesson(story);
  return (
    <main className="mx-auto grid min-h-dvh max-w-lg place-items-center px-4 py-16 text-center">
      <div>
        <div className="relative mx-auto grid size-24 -rotate-6 place-items-center rounded-[2rem] bg-paper-2">
          <Hanzi className="text-5xl text-ink-faint">{story.icon}</Hanzi>
          <span className="absolute -right-2 -bottom-2 grid size-9 place-items-center rounded-full border-4 border-paper bg-gold text-white">
            <Lock className="size-4" />
          </span>
        </div>
        <p className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-sm font-bold text-gold">
          <Crown className="size-4" /> {label} · Premium
        </p>
        <h1 className="mt-3">
          <Hanzi className="block text-4xl">{story.titleZh}</Hanzi>
        </h1>
        <p className="mt-1">
          <Pinyin text={story.titlePinyin} /> <span className="text-ink-soft">· {story.title}</span>
        </p>
        <p className="mt-3 text-ink-soft">
          {story.summary} Truyện dùng từ vựng đến {lessonLabel(lesson)}, có pinyin trên từng từ, bấm vào từ để xem nghĩa, nghe đọc cả truyện và câu hỏi đọc hiểu.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <LinkButton href={loggedIn ? "/nang-cap" : "/dang-ky?next=/nang-cap"} variant="gold" size="lg">
            <Crown /> Nâng cấp Premium
          </LinkButton>
          <LinkButton href="/truyen" variant="secondary" size="lg">
            <ArrowLeft /> Tất cả truyện
          </LinkButton>
        </div>
        {!loggedIn && (
          <p className="mt-4 text-sm text-ink-soft">
            Đã có Premium?{" "}
            <Link href={`/dang-nhap?next=/truyen/${story.slug}`} className="font-semibold text-brand hover:underline">
              Đăng nhập
            </Link>
          </p>
        )}
      </div>
    </main>
  );
}

function StorySkeleton() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 pt-24 sm:px-6">
      <Skeleton className="mx-auto size-24 rounded-[1.75rem]" />
      <Skeleton className="mx-auto h-12 w-1/2" />
      <Skeleton className="mx-auto h-5 w-1/3" />
      <Skeleton className="mt-8 h-96 rounded-[2rem]" />
    </div>
  );
}
