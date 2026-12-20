import type { Metadata } from "next";
import { BookOpenCheck, Check, Flame, Layers, Lock, Snowflake, Sparkles, Trophy } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { hsk1Lessons, hsk2Lessons, hsk3Lessons, units, lessonLabel, type Lesson, type Unit } from "@/content";
import {
  canAccess,
  canAccessUnit,
  getCardsByLesson,
  getCurrentUser,
  getProgressMap,
  getStats,
  getStoryMap,
  getUnitTestMap,
  type ProgressEntry,
  type UnitTestEntry,
} from "@/server/data";
import { computeAchievements, type Achievement } from "@/lib/achievements";
import { stepsFor } from "@/lib/lesson-steps";
import { formatDateVi, vnDay } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { GuestPrompt, PageHeader } from "@/components/app/guest-prompt";
import { Card, ProgressBar, Skeleton } from "@/components/ui/primitives";
import { Hanzi } from "@/components/chinese/pinyin";
import { Heatmap } from "@/components/progress/heatmap";

export const metadata: Metadata = { title: "Tiến độ học" };

export default function ProgressPage() {
  return (
    <>
      <PageHeader eyebrow="Thống kê" title="Tiến độ của bạn" desc="Học đều mỗi ngày quan trọng hơn học nhiều một lúc." />
      <Suspense fallback={<ProgressSkeleton />}>
        <ProgressContent />
      </Suspense>
    </>
  );
}

async function ProgressContent() {
  const me = await getCurrentUser();
  if (!me) {
    return (
      <GuestPrompt char="进" title="Theo dõi hành trình học" next="/tien-do">
        Đăng ký để lưu chuỗi ngày học, điểm từng bài và số từ bạn đã thuộc.
      </GuestPrompt>
    );
  }
  const [stats, progress, cards, tests, stories] = await Promise.all([
    getStats(me.id),
    getProgressMap(me.id),
    getCardsByLesson(me.id),
    getUnitTestMap(me.id),
    getStoryMap(me.id),
  ]);
  const today = vnDay();
  const mastered = cards.filter((c) => c.reps >= 3 && c.lapses <= c.reps / 2).length;
  const passedTests = Object.values(tests).filter((t) => t.passedAt);
  const achievements = computeAchievements({
    bestStreak: stats.bestStreak,
    xp: stats.xp,
    mastered,
    lessonsCompleted: stats.lessonsCompleted,
    hskCompleted: hsk1Lessons.filter((l) => progress[l.slug]?.completedAt).length,
    hskTotal: hsk1Lessons.length,
    hsk2Completed: hsk2Lessons.filter((l) => progress[l.slug]?.completedAt).length,
    hsk2Total: hsk2Lessons.length,
    hsk3Completed: hsk3Lessons.filter((l) => progress[l.slug]?.completedAt).length,
    hsk3Total: hsk3Lessons.length,
    testsPassed: passedTests.length,
    testsTotal: units.length,
    perfectTest: Object.values(tests).some((t) => t.bestScore >= 100),
    practiced: stats.practiceSessions > 0,
    toneCorrect: stats.toneCorrect,
    tonePerfectPair: stats.tonePerfectPair,
    dictationCorrect: stats.dictationCorrect,
    storiesRead: Object.keys(stories).length,
  });

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard icon={<Flame className={cn("size-5", stats.studiedToday && "fill-gold")} />} tone="gold" value={stats.streak} label="ngày liên tiếp">
          <span className="flex items-center gap-1 text-indigo">
            <Snowflake className="size-3" /> {stats.freezes} lần đóng băng
          </span>
        </StatCard>
        <StatCard icon={<Sparkles className="size-5" />} tone="brand" value={stats.xp} label="tổng XP">
          Hôm nay: {stats.todayXp}/{stats.dailyGoal} XP
        </StatCard>
        <StatCard icon={<Layers className="size-5" />} tone="indigo" value={stats.wordsLearned} label="từ đang ôn">
          {mastered} từ đã nhớ chắc
        </StatCard>
        <StatCard icon={<BookOpenCheck className="size-5" />} tone="jade" value={stats.lessonsCompleted} label="bài hoàn thành">
          {stats.dueCount > 0 ? (
            <Link href="/on-tap" className="font-semibold text-brand hover:underline">
              {stats.dueCount} thẻ cần ôn →
            </Link>
          ) : (
            "Không có thẻ đến hạn"
          )}
        </StatCard>
      </div>

      <Card className="p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-extrabold">Lịch học 16 tuần</h2>
          <p className="text-sm text-ink-soft">
            Đã học {stats.activity.filter((a) => !a.frozen).length} ngày trong năm qua
          </p>
        </div>
        <Heatmap activity={stats.activity} today={today} goal={stats.dailyGoal} />
      </Card>

      <section aria-labelledby="badges">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="badges" className="text-lg font-extrabold">
            Huy hiệu chặng
          </h2>
          <p className="text-sm text-ink-soft">
            Đạt {passedTests.length}/{units.length} bài kiểm tra cuối chặng
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {units.map((u) => (
            <UnitBadge key={u.id} unit={u} test={tests[u.id]} locked={!canAccessUnit(u, me)} />
          ))}
        </div>
      </section>

      <section aria-labelledby="achievements">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="achievements" className="text-lg font-extrabold">
            Thành tích
          </h2>
          <p className="text-sm text-ink-soft">
            Đã mở {achievements.filter((a) => a.done).length}/{achievements.length}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[...achievements.filter((a) => a.done), ...achievements.filter((a) => !a.done)].map((a) => (
            <AchievementCard key={a.id} a={a} />
          ))}
        </div>
      </section>

      <div className="space-y-6">
        <h2 className="text-lg font-extrabold">Tiến độ từng bài</h2>
        {units.map((u) => (
          <div key={u.id}>
            <p className="mb-2 text-sm font-bold tracking-wide text-ink-faint uppercase">{u.title}</p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {u.lessons.map((l) => (
                <LessonRow
                  key={l.slug}
                  lesson={l}
                  p={progress[l.slug]}
                  locked={!canAccess(l, me)}
                  words={cards.filter((c) => c.lessonSlug === l.slug).length}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const UNIT_TONE: Record<Unit["color"], string> = {
  vermilion: "border-brand bg-brand text-white",
  jade: "border-jade bg-jade text-white",
  gold: "border-gold bg-gold text-white",
  indigo: "border-indigo bg-indigo text-white",
};

function UnitBadge({ unit, test, locked }: { unit: Unit; test?: UnitTestEntry; locked: boolean }) {
  const passed = !!test?.passedAt;
  return (
    <Link
      href={locked ? "/nang-cap" : `/hoc/kiem-tra/${unit.id}`}
      className="group flex flex-col items-center rounded-3xl border border-line bg-card p-4 text-center transition hover:border-line-strong"
    >
      <span
        className={cn(
          "relative grid size-20 rotate-[-6deg] place-items-center rounded-[1.75rem] border-4 transition group-hover:rotate-0",
          passed ? UNIT_TONE[unit.color] : "border-dashed border-line-strong bg-paper-2 text-ink-faint",
        )}
      >
        <Hanzi className="text-4xl leading-none">{unit.lessons[0]?.icon}</Hanzi>
        {passed && (
          <span className="absolute -right-2 -bottom-2 grid size-8 rotate-6 place-items-center rounded-full border-4 border-card bg-gold text-white">
            <Trophy className="size-3.5" />
          </span>
        )}
        {locked && (
          <span className="absolute -right-2 -bottom-2 grid size-8 place-items-center rounded-full border-4 border-card bg-gold-soft text-gold">
            <Lock className="size-3.5" />
          </span>
        )}
      </span>
      <p className="mt-4 text-sm leading-tight font-bold">{unit.title}</p>
      <p className={cn("mt-1 text-xs font-semibold", passed ? "text-jade" : "text-ink-faint")}>
        {passed
          ? `Đạt ${test!.bestScore}%`
          : locked
            ? "Cần Premium"
            : test
              ? `Cao nhất ${test.bestScore}% · cần 80%`
              : "Chưa làm bài kiểm tra"}
      </p>
    </Link>
  );
}

const ACH_TONE: Record<Achievement["tone"], string> = {
  brand: "border-brand bg-brand-soft text-brand",
  jade: "border-jade bg-jade-soft text-jade",
  gold: "border-gold bg-gold-soft text-gold",
  indigo: "border-indigo bg-indigo-soft text-indigo",
};

function AchievementCard({ a }: { a: Achievement }) {
  return (
    <div className={cn("flex items-center gap-4 rounded-3xl border bg-card p-4", a.done ? "border-line shadow-card" : "border-dashed border-line-strong bg-card/60")}>
      <span
        className={cn(
          "grid size-14 shrink-0 place-items-center rounded-2xl border-2",
          a.done ? ACH_TONE[a.tone] : "border-line bg-paper-2 text-ink-faint/60",
        )}
        title={a.hv}
      >
        <Hanzi className="text-3xl leading-none">{a.char}</Hanzi>
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 font-bold">
          {a.title}
          {a.done && <Check className="size-4 text-jade" strokeWidth={3} />}
        </p>
        <p className="text-sm text-ink-soft">{a.desc}</p>
        {!a.done && (
          <div className="mt-2 flex items-center gap-2">
            <ProgressBar value={(a.current / a.target) * 100} tone="gold" className="h-1.5 flex-1" />
            <span className="text-xs font-semibold text-ink-faint tabular-nums">
              {a.current}/{a.target}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

const TONE_BG = { gold: "bg-gold-soft text-gold", brand: "bg-brand-soft text-brand", indigo: "bg-indigo-soft text-indigo", jade: "bg-jade-soft text-jade" };

function StatCard({ icon, tone, value, label, children }: { icon: React.ReactNode; tone: keyof typeof TONE_BG; value: number; label: string; children: React.ReactNode }) {
  return (
    <Card className="p-4 sm:p-5">
      <div className={cn("grid size-10 place-items-center rounded-xl", TONE_BG[tone])}>{icon}</div>
      <p className="mt-3 text-3xl font-extrabold tabular-nums">{value.toLocaleString("vi-VN")}</p>
      <p className="text-sm font-semibold text-ink-soft">{label}</p>
      <div className="mt-2 text-xs text-ink-faint">{children}</div>
    </Card>
  );
}

function LessonRow({ lesson, p, locked, words }: { lesson: Lesson; p?: ProgressEntry; locked: boolean; words: number }) {
  const steps = stepsFor(lesson);
  const done = p?.stepsDone.length ?? 0;
  const complete = !!p?.completedAt;
  return (
    <Link
      href={`/hoc/${lesson.slug}`}
      className={cn("flex items-center gap-3 rounded-2xl border border-line bg-card p-3 transition hover:border-line-strong", locked && "opacity-60")}
    >
      <span
        className={cn(
          "grid size-12 shrink-0 place-items-center rounded-xl",
          complete ? "bg-jade text-white" : done > 0 ? "bg-brand-soft text-brand" : "bg-paper-2 text-ink-soft",
        )}
      >
        {locked ? <Lock className="size-4" /> : complete ? <Check className="size-5" strokeWidth={3} /> : <Hanzi className="text-2xl">{lesson.icon}</Hanzi>}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold">
          {lessonLabel(lesson)} · {lesson.title}
        </span>
        <ProgressBar value={(done / steps.length) * 100} tone={complete ? "jade" : "brand"} className="mt-1.5 h-1.5" />
        <span className="mt-1 block text-xs text-ink-faint">
          {done}/{steps.length} phần
          {lesson.kind === "hsk" && ` · ${words}/${lesson.words.length} từ`}
          {complete && p?.completedAt && ` · xong ${formatDateVi(p.completedAt)}`}
        </span>
      </span>
      {(p?.bestScore ?? 0) > 0 && (
        <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs font-extrabold", p!.bestScore >= 80 ? "bg-jade-soft text-jade" : "bg-gold-soft text-gold")}>
          {p!.bestScore}%
        </span>
      )}
    </Link>
  );
}

function ProgressSkeleton() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-40 rounded-3xl" />
        ))}
      </div>
      <Skeleton className="h-48 rounded-3xl" />
      <Skeleton className="h-72 rounded-3xl" />
    </div>
  );
}
