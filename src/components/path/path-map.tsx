import { BookOpen, Check, Crown, Lock, Star, Trophy } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { isFreeLesson, lessonLabel, storiesAfter, storyLabel, units, type Lesson, type Story, type Unit } from "@/content";
import type { ProgressEntry, StoryEntry, UnitTestEntry } from "@/server/data";
import { stepsFor } from "@/lib/lesson-steps";
import { cn } from "@/lib/utils";
import { lessonAnchor, storyAnchor, testAnchor } from "@/lib/path-anchor";
import { PathFocus } from "./path-focus";
import { Badge } from "@/components/ui/primitives";

const UNIT_STYLES: Record<Unit["color"], { band: string; ring: string; text: string; soft: string }> = {
  vermilion: { band: "from-brand to-[#e0603f]", ring: "var(--brand)", text: "text-brand", soft: "bg-brand-soft" },
  jade: { band: "from-jade to-[#2aa58a]", ring: "var(--jade)", text: "text-jade", soft: "bg-jade-soft" },
  gold: { band: "from-gold to-[#e8b04a]", ring: "var(--gold)", text: "text-gold", soft: "bg-gold-soft" },
  indigo: { band: "from-indigo to-[#6b7ff0]", ring: "var(--indigo)", text: "text-indigo", soft: "bg-indigo-soft" },
};

/** Độ lệch ngang tạo đường uốn lượn */
const OFFSETS = [0, 56, 84, 56, 0, -56, -84, -56];

type NodeState = "done" | "current" | "open" | "locked";

/**
 * Bài tiếp theo: bài đầu tiên chưa học xong. `start` (kết quả kiểm tra đầu vào) bỏ qua các bài trước nó.
 * undefined khi bài tiếp theo là bài Premium mà học viên chưa mở khoá.
 */
export function firstUnfinished(progress: Record<string, ProgressEntry>, isPremium: boolean, start?: string | null): Lesson | undefined {
  let skipping = !!start && units.some((u) => u.lessons.some((l) => l.slug === start));
  for (const u of units)
    for (const l of u.lessons) {
      if (l.slug === start) skipping = false;
      if (skipping || progress[l.slug]?.completedAt) continue;
      if (isFreeLesson(l) || isPremium) return l;
      return undefined;
    }
  return undefined;
}

export function PathMap({
  progress,
  isPremium,
  tests = {},
  stories = {},
  start,
  focus = false,
}: {
  progress: Record<string, ProgressEntry>;
  isPremium: boolean;
  start?: string | null;
  /** Cuộn tới bài vừa học / bài tiếp theo (tắt ở bản giữ chỗ khi đang tải) */
  focus?: boolean;
  tests?: Record<string, UnitTestEntry>;
  stories?: Record<string, StoryEntry>;
}) {
  const current = firstUnfinished(progress, isPremium, start);
  let index = 0;
  return (
    <div className="space-y-12">
      {focus && <PathFocus current={current ? lessonAnchor(current.slug) : undefined} />}
      {units.map((unit) => {
        const style = UNIT_STYLES[unit.color];
        const done = unit.lessons.filter((l) => progress[l.slug]?.completedAt).length;
        return (
          <section key={unit.id}>
            <div className={cn("relative overflow-hidden rounded-3xl bg-gradient-to-br p-5 text-white shadow-card sm:p-6", style.band)}>
              <div className="relative z-10 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-widest uppercase opacity-80">{unit.level}</p>
                  <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">{unit.title}</h2>
                  <p className="mt-0.5 text-sm opacity-90">{unit.subtitle}</p>
                </div>
                <div className="shrink-0 rounded-2xl bg-white/20 px-3 py-1.5 text-sm font-bold tabular-nums backdrop-blur">
                  {done}/{unit.lessons.length}
                </div>
              </div>
              <span className="pointer-events-none absolute -top-6 -right-2 font-kai text-[8rem] leading-none opacity-15" aria-hidden>
                {unit.lessons[0]?.icon}
              </span>
            </div>

            <ol className="relative mt-8 flex flex-col items-center gap-7">
              {unit.lessons.map((lesson) => {
                const p = progress[lesson.slug];
                const locked = !isFreeLesson(lesson) && !isPremium;
                const state: NodeState = p?.completedAt ? "done" : locked ? "locked" : current?.slug === lesson.slug ? "current" : "open";
                const total = stepsFor(lesson).length;
                const pct = ((p?.stepsDone.length ?? 0) / total) * 100;
                const offset = OFFSETS[index++ % OFFSETS.length];
                return (
                  <Fragment key={lesson.slug}>
                    <li id={focus ? lessonAnchor(lesson.slug) : undefined} style={{ transform: `translateX(${offset}px)` }} className="animate-fade-up">
                      <PathNode lesson={lesson} state={state} pct={pct} ring={style.ring} score={p?.bestScore} />
                    </li>
                    {storiesAfter(lesson.slug).map((story) => (
                      <li key={story.slug} id={focus ? storyAnchor(story.slug) : undefined} style={{ transform: `translateX(${OFFSETS[index++ % OFFSETS.length]}px)` }} className="animate-fade-up">
                        <StoryNode story={story} read={stories[story.slug]} locked={locked} ready={!!p?.completedAt} />
                      </li>
                    ))}
                  </Fragment>
                );
              })}
              <li id={focus ? testAnchor(unit.id) : undefined} style={{ transform: `translateX(${OFFSETS[index++ % OFFSETS.length]}px)` }} className="animate-fade-up">
                <CheckpointNode
                  unit={unit}
                  test={tests[unit.id]}
                  locked={!isPremium && !unit.lessons.every(isFreeLesson)}
                  ready={done === unit.lessons.length}
                />
              </li>
            </ol>
          </section>
        );
      })}
    </div>
  );
}

function PathNode({ lesson, state, pct, ring, score }: { lesson: Lesson; state: NodeState; pct: number; ring: string; score?: number }) {
  const size = 84;
  const r = 38;
  const c = 2 * Math.PI * r;
  return (
    <Link href={`/hoc/${lesson.slug}`} className="group flex flex-col items-center gap-2 outline-none">
      <div className="relative">
        {state === "current" && (
          <div className="absolute -top-11 left-1/2 z-10 -translate-x-1/2 origin-bottom animate-sticker rounded-xl border border-line bg-card px-3 py-1.5 text-xs font-extrabold whitespace-nowrap text-brand shadow-card transition-[scale] duration-200 [--tilt:-3deg] [animation-delay:0.3s] group-hover:scale-110">
            {pct > 0 ? "HỌC TIẾP" : "BẮT ĐẦU"}
            <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 border-r border-b border-line bg-card" />
          </div>
        )}
        <svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth="5" />
          {pct > 0 && state !== "done" && (
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={ring} strokeWidth="5" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} />
          )}
        </svg>
        <div
          className={cn(
            "path-dot relative m-[9px] grid size-[66px] place-items-center rounded-full font-kai text-[32px] transition-transform duration-200 group-hover:scale-105 group-active:scale-95",
            state === "done" && "bg-jade text-white shadow-[0_5px_0_color-mix(in_oklab,var(--jade)_65%,black)]",
            state === "current" && "animate-pulse-ring bg-brand text-white shadow-[0_5px_0_var(--brand-strong)]",
            state === "open" && "border-2 border-line-strong bg-card text-ink shadow-[0_5px_0_var(--line-strong)]",
            state === "locked" && "bg-paper-2 text-ink-faint shadow-[0_5px_0_var(--line)]",
          )}
        >
          {lesson.icon}
          {state === "done" && (
            <span className="absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full border-2 border-card bg-gold text-white">
              {score && score >= 90 ? <Star className="size-3 fill-white" /> : <Check className="size-3.5" strokeWidth={3} />}
            </span>
          )}
          {state === "locked" && (
            <span className="absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full border-2 border-card bg-gold text-white">
              <Lock className="size-3" strokeWidth={3} />
            </span>
          )}
        </div>
      </div>
      <div className="max-w-44 text-center">
        <p className="text-[11px] font-bold tracking-wide text-ink-faint uppercase">{lessonLabel(lesson)}</p>
        <p className={cn("text-sm leading-snug font-bold", state === "locked" ? "text-ink-faint" : "text-ink")}>{lesson.title}</p>
        {state === "locked" && (
          <Badge tone="gold" className="mt-1">
            <Crown className="size-3" /> Premium
          </Badge>
        )}
      </div>
    </Link>
  );
}

/** Truyện đọc ngắn đứng sau một bài: hình cuốn sách nhỏ */
function StoryNode({ story, read, locked, ready }: { story: Story; read?: StoryEntry; locked: boolean; ready: boolean }) {
  return (
    <Link href={`/truyen/${story.slug}`} className="group flex flex-col items-center gap-2 outline-none">
      <div className="relative">
        {ready && !read && !locked && (
          <div className="absolute -top-11 left-1/2 z-10 -translate-x-1/2 origin-bottom animate-sticker rounded-xl border border-line bg-card px-3 py-1.5 text-xs font-extrabold whitespace-nowrap text-indigo shadow-card transition-[scale] duration-200 [--tilt:-3deg] [animation-delay:0.3s] group-hover:scale-110">
            ĐỌC TRUYỆN
            <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 border-r border-b border-line bg-card" />
          </div>
        )}
        <div
          className={cn(
            "path-dot relative grid size-[64px] -rotate-6 place-items-center rounded-2xl font-kai text-[28px] transition-transform duration-200 group-hover:rotate-0 group-hover:scale-105 group-active:scale-95",
            read && "bg-indigo text-white shadow-[0_5px_0_color-mix(in_oklab,var(--indigo)_65%,black)]",
            !read && !locked && "border-2 border-indigo/50 bg-indigo-soft text-indigo shadow-[0_5px_0_color-mix(in_oklab,var(--indigo)_40%,transparent)]",
            locked && "bg-paper-2 text-ink-faint shadow-[0_5px_0_var(--line)]",
          )}
        >
          {story.icon}
          <span
            className={cn(
              "absolute -right-1.5 -bottom-1.5 grid size-6 rotate-6 place-items-center rounded-full border-2 border-card text-white",
              read ? "bg-gold" : locked ? "bg-gold" : "bg-indigo",
            )}
          >
            {read ? <Check className="size-3.5" strokeWidth={3} /> : locked ? <Lock className="size-3" strokeWidth={3} /> : <BookOpen className="size-3" strokeWidth={3} />}
          </span>
        </div>
      </div>
      <div className="max-w-44 text-center">
        <p className="text-[11px] font-bold tracking-wide text-ink-faint uppercase">{storyLabel(story)}</p>
        <p className={cn("text-sm leading-snug font-bold", locked ? "text-ink-faint" : "text-ink")}>{story.title}</p>
      </div>
    </Link>
  );
}

/** Nút kiểm tra cuối chặng: cúp vàng khi đã đạt */
function CheckpointNode({ unit, test, locked, ready }: { unit: Unit; test?: UnitTestEntry; locked: boolean; ready: boolean }) {
  const passed = !!test?.passedAt;
  return (
    <Link href={`/hoc/kiem-tra/${unit.id}`} className="group flex flex-col items-center gap-2 outline-none">
      <div className="relative">
        {ready && !passed && !locked && (
          <div className="absolute -top-11 left-1/2 z-10 -translate-x-1/2 origin-bottom animate-sticker rounded-xl border border-line bg-card px-3 py-1.5 text-xs font-extrabold whitespace-nowrap text-gold shadow-card transition-[scale] duration-200 [--tilt:3deg] [animation-delay:0.3s] group-hover:scale-110">
            KIỂM TRA
            <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 border-r border-b border-line bg-card" />
          </div>
        )}
        <div
          className={cn(
            "path-dot relative grid size-[76px] rotate-45 place-items-center rounded-[22px] transition-transform duration-200 group-hover:scale-105 group-active:scale-95",
            passed && "bg-gold text-white shadow-[0_5px_0_color-mix(in_oklab,var(--gold)_65%,black)]",
            !passed && !locked && "border-2 border-gold/60 bg-gold-soft text-gold shadow-[0_5px_0_color-mix(in_oklab,var(--gold)_45%,transparent)]",
            locked && "bg-paper-2 text-ink-faint shadow-[0_5px_0_var(--line)]",
          )}
        >
          <span className="-rotate-45">{locked ? <Lock className="size-7" /> : <Trophy className={cn("size-8", passed && "fill-white/30")} />}</span>
        </div>
      </div>
      <div className="max-w-44 text-center">
        <p className="text-[11px] font-bold tracking-wide text-ink-faint uppercase">Kiểm tra chặng</p>
        <p className={cn("text-sm font-bold", locked ? "text-ink-faint" : "text-ink")}>
          {passed ? `Đạt ${test!.bestScore}%` : test?.attempts ? `Cao nhất ${test.bestScore}%` : "20 câu · lấy huy hiệu"}
        </p>
      </div>
    </Link>
  );
}
