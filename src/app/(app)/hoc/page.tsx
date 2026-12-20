import type { Metadata } from "next";
import { ArrowRight, BookOpenCheck, Crown, GraduationCap, Layers, Lightbulb, Signpost } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { allLessons, allStories, lessonLabel, totalWords, units } from "@/content";
import { EXAM_LEVELS } from "@/lib/mock-exam";
import { firstUnfinished, PathMap } from "@/components/path/path-map";
import {
  canAccess,
  canAccessExam,
  canAccessStory,
  canAccessUnit,
  getCurrentUser,
  getProgressMap,
  getStartLesson,
  getStats,
  getStoryMap,
  getUnitTestMap,
} from "@/server/data";
import { OfflineDownload } from "@/components/offline/offline-download";
import { LinkButton } from "@/components/ui/button";
import { Card, ProgressRing, Skeleton } from "@/components/ui/primitives";
import { Hanzi } from "@/components/chinese/pinyin";

export const metadata: Metadata = { title: "Lộ trình học" };

/** Số thẻ đến hạn tối thiểu để nút "Ôn thẻ" thành nút chính trên Lộ trình */
const REVIEW_FIRST_MIN = 5;

export default function LearnPage() {
  return (
    <div className="space-y-10">
      <Suspense fallback={<HeroSkeleton />}>
        <PersonalHero />
      </Suspense>
      <Suspense fallback={<PathMap progress={{}} isPremium={false} />}>
        <PersonalPath />
      </Suspense>
      <Card className="flex flex-wrap items-center gap-4 p-5 sm:p-6">
        <span className="grid size-12 place-items-center rounded-2xl bg-indigo-soft text-indigo">
          <GraduationCap className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-extrabold">Thi thử HSK 1, HSK 2 và HSK 3</p>
          <p className="text-sm text-ink-soft">Đề theo dạng HSK 3.0: Nghe, Đọc và Viết, chấm như đề thật, chỉ ra phần còn yếu.</p>
        </div>
        <LinkButton href="/thi-thu" variant="secondary">
          Xem đề thi <ArrowRight />
        </LinkButton>
      </Card>
      <Card className="flex flex-wrap items-center gap-4 p-5 sm:p-6">
        <span className="grid size-12 place-items-center rounded-2xl bg-jade-soft text-jade">
          <Signpost className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-extrabold">Đã biết tiếng Trung?</p>
          <p className="text-sm text-ink-soft">Làm bài kiểm tra đầu vào khoảng 5 phút để bỏ qua các bài bạn đã biết.</p>
        </div>
        <LinkButton href="/kiem-tra-dau-vao" variant="secondary">
          Kiểm tra trình độ <ArrowRight />
        </LinkButton>
      </Card>
      <Suspense>
        <OfflinePanel />
      </Suspense>
    </div>
  );
}

async function PersonalPath() {
  const me = await getCurrentUser();
  const [progress, tests, stories, start] = me
    ? await Promise.all([getProgressMap(me.id), getUnitTestMap(me.id), getStoryMap(me.id), getStartLesson(me.id)])
    : [{}, {}, {}, null];
  return <PathMap progress={progress} isPremium={!!me?.isPremium} tests={tests} stories={stories} start={start} focus />;
}

/** Các trang ôn luyện lưu kèm khi tải bài về máy */
const OFFLINE_TOOLS = ["/hoc", "/on-tap", "/luyen-tap", "/nghe-chep", "/luyen-thanh", "/pinyin", "/tu-vung", "/luyen-viet", "/tien-do", "/thi-thu", "/truyen"];

async function OfflinePanel() {
  const me = await getCurrentUser();
  const lessons = allLessons.filter((l) => canAccess(l, me));
  const tests = units.filter((u) => canAccessUnit(u, me));
  const stories = allStories.filter((s) => canAccessStory(s, me));
  const chars = new Set(lessons.flatMap((l) => (l.kind === "hsk" ? l.characters.map((c) => c.char) : [])));
  const exams = EXAM_LEVELS.filter((level) => canAccessExam(level, me));
  const pages = [
    ...OFFLINE_TOOLS,
    ...lessons.map((l) => `/hoc/${l.slug}`),
    ...stories.map((s) => `/truyen/${s.slug}`),
    ...tests.map((u) => `/hoc/kiem-tra/${u.id}`),
    ...exams.map((level) => `/thi-thu/${level}`),
  ];
  // Mọi chữ Hán trong các bài và truyện → nạp trước đúng phần font chứa chúng
  const fontText = [...new Set(JSON.stringify([lessons, stories]).match(/[\u3400-\u9fff]/g) ?? [])].join("");
  const extras = ["/offline", "/audio/manifest.json", ...[...chars].map((c) => `/hanzi/${encodeURIComponent(c)}.json`)];
  return <OfflineDownload pages={pages} extras={extras} fontText={fontText} lessonCount={lessons.length} />;
}

async function PersonalHero() {
  const me = await getCurrentUser();
  const progress = me ? await getProgressMap(me.id) : {};
  const stats = me ? await getStats(me.id) : null;
  const start = me ? await getStartLesson(me.id) : null;
  const next = firstUnfinished(progress, !!me?.isPremium, start);
  const completed = Object.values(progress).filter((p) => p.completedAt).length;
  const pct = (completed / allLessons.length) * 100;
  const due = stats?.dueCount ?? 0;
  // Từ REVIEW_FIRST_MIN thẻ đến hạn: gợi ý ôn trước rồi mới học bài mới (khớp trang Cách học)
  const reviewFirst = due >= REVIEW_FIRST_MIN;
  const reviewMinutes = Math.max(1, Math.round((due * 10) / 60)); // ~10 giây một thẻ

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_auto]">
      <Card className="relative overflow-hidden p-6 sm:p-7">
        <p className="text-sm font-semibold text-ink-soft">{me ? `Chào ${me.name.split(" ").at(-1)} 👋` : "Chào bạn 👋"}</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {reviewFirst ? (
            <>
              Hôm nay: ôn <span className="text-brand">{due} thẻ</span> trước
            </>
          ) : next ? (
            <>
              Tiếp theo: <span className="text-brand">{next.title}</span>
            </>
          ) : completed === allLessons.length ? (
            "Bạn đã học hết lộ trình! 🎉"
          ) : (
            "Mở khoá toàn bộ lộ trình"
          )}
        </h1>
        <p className="mt-1 text-ink-soft">
          {reviewFirst
            ? `Khoảng ${reviewMinutes} phút${next ? ` · rồi học tiếp ${lessonLabel(next)}: ${next.title}` : ". Ôn đúng hạn để không quên từ đã học."}`
            : next
              ? `${lessonLabel(next)} · ${next.description}`
              : "Nâng cấp Premium để học tiếp các bài HSK 1, HSK 2 và HSK 3 còn lại."}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {reviewFirst && (
            <LinkButton href="/on-tap" size="lg">
              <Layers /> Ôn {due} thẻ <ArrowRight />
            </LinkButton>
          )}
          {next ? (
            <LinkButton href={`/hoc/${next.slug}`} size="lg" variant={reviewFirst ? "secondary" : "primary"}>
              {progress[next.slug] ? "Học tiếp" : "Bắt đầu học"} {!reviewFirst && <ArrowRight />}
            </LinkButton>
          ) : (
            completed < allLessons.length && (
              <LinkButton href="/nang-cap" size="lg" variant="gold">
                <Crown /> Nâng cấp Premium
              </LinkButton>
            )
          )}
          {!reviewFirst && due > 0 && (
            <LinkButton href="/on-tap" size="lg" variant="secondary">
              <Layers /> Ôn {due} thẻ
            </LinkButton>
          )}
        </div>
        {completed < 3 && (
          <Link href="/cach-hoc" className="relative z-10 mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-brand">
            <Lightbulb className="size-4 text-gold" /> Mới bắt đầu? Xem cách học hiệu quả trong 5 phút
          </Link>
        )}
        <Hanzi className="pointer-events-none absolute -right-4 -bottom-10 text-[10rem] leading-none text-brand opacity-[0.07]">{reviewFirst ? "复" : (next?.icon ?? "学")}</Hanzi>
      </Card>
      <Card className="flex items-center gap-5 p-6 md:flex-col md:justify-center md:px-8">
        <ProgressRing value={pct} size={104} stroke={9}>
          <div className="text-center">
            <p className="text-2xl font-extrabold tabular-nums">{Math.round(pct)}%</p>
            <p className="text-[10px] font-bold tracking-wide text-ink-faint uppercase">lộ trình</p>
          </div>
        </ProgressRing>
        <div className="space-y-1 text-sm md:text-center">
          <p className="flex items-center gap-1.5 font-semibold md:justify-center">
            <BookOpenCheck className="size-4 text-jade" /> {completed}/{allLessons.length} bài
          </p>
          <p className="text-ink-soft">
            {stats?.wordsLearned ?? 0}/{totalWords} từ vựng
          </p>
        </div>
      </Card>
    </div>
  );
}

function HeroSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_auto]">
      <Skeleton className="h-52 rounded-3xl" />
      <Skeleton className="h-52 rounded-3xl md:w-48" />
    </div>
  );
}
