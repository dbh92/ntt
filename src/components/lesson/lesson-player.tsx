"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Check,
  Crown,
  Layers,
  Map,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore, useTransition } from "react";
import type { Lesson, Word } from "@/content/types";
import { stepsFor, type StepId } from "@/lib/lesson-steps";
import { buildHskQuiz, buildPinyinQuiz } from "@/lib/quiz";
import { playFx } from "@/lib/fx";
import { cn } from "@/lib/utils";
import { saveOrQueue } from "@/lib/offline";
import { Button, LinkButton } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/primitives";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { QuizRunner, type QuizResult } from "./quiz-runner";
import { VocabStep } from "./vocab-step";
import { DialogueStep } from "./dialogue-step";
import { GrammarStep } from "./grammar-step";
import { HanziStep } from "./hanzi-step";
import { PinyinBlocks, type ToneChars } from "./pinyin-blocks";
import { lessonAnchor, pathHref } from "@/lib/path-anchor";

type NextInfo = {
  slug: string;
  title: string;
  label: string;
  locked: boolean;
} | null;

type StoryInfo = { slug: string; title: string; label: string } | null;

export function LessonPlayer({
  lesson,
  label,
  initialDone,
  loggedIn,
  next,
  toneChars = {},
  extraWords = [],
  story = null,
}: {
  lesson: Lesson;
  label: string;
  initialDone: string[];
  loggedIn: boolean;
  next: NextInfo;
  toneChars?: ToneChars;
  extraWords?: Word[];
  /** Truyện đọc đứng ngay sau bài này */
  story?: StoryInfo;
}) {
  const steps = stepsFor(lesson);
  const [done, setDone] = useState<Set<string>>(() => new Set(initialDone));
  const firstUndone = steps.find((s) => !done.has(s.id))?.id;
  const [phase, setPhase] = useState<"intro" | "step" | "complete">(
    initialDone.length && firstUndone ? "step" : "intro",
  );
  const [current, setCurrent] = useState<StepId>(firstUndone ?? steps[0].id);
  const [xp, setXp] = useState(0);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const [guest, setGuest] = useState(!loggedIn);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [newWords, setNewWords] = useState(0);
  const [quizKey, setQuizKey] = useState(0);
  const [, startTransition] = useTransition();

  function complete(step: StepId, score?: number) {
    const nextDone = new Set(done).add(step);
    setDone(nextDone);
    startTransition(async () => {
      const r = await saveOrQueue("saveLessonStep", lesson.slug, step, score);
      if (!r.ok && r.reason === "queued") {
        setToast({ id: Date.now(), text: "Đã ghi ✓" });
        setTimeout(() => setToast(null), 2200);
      } else if (r.ok) {
        setXp((x) => x + r.xp);
        setNewWords((n) => n + r.newWords);
        setToast({ id: Date.now(), text: `+${r.xp} XP` });
        setTimeout(() => setToast(null), 1600);
      } else if (r.reason === "auth") {
        setGuest(true);
      }
    });
    const idx = steps.findIndex((s) => s.id === step);
    const following =
      steps.slice(idx + 1).find((s) => !nextDone.has(s.id)) ??
      steps.find((s) => !nextDone.has(s.id));
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (following) setCurrent(following.id);
    else {
      playFx("complete");
      setPhase("complete");
    }
  }

  return (
    <div className="min-h-dvh">
      {/* Thanh trên */}
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link
            href={pathHref(lessonAnchor(lesson.slug))}
            className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-paper-2 hover:text-ink"
            aria-label="Về lộ trình"
          >
            <X className="size-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-ink-faint uppercase">
              {label} · {lesson.title}
            </p>
            <div className="mt-1.5 flex gap-1.5">
              {steps.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setPhase("step");
                    setCurrent(s.id);
                  }}
                  className={cn(
                    "h-2.5 flex-1 rounded-full transition-colors",
                    done.has(s.id)
                      ? "bg-jade"
                      : phase === "step" && current === s.id
                        ? "bg-brand"
                        : "bg-paper-2",
                  )}
                  aria-label={s.label}
                  title={s.label}
                />
              ))}
            </div>
          </div>
          <div className="relative shrink-0 rounded-xl bg-gold-soft px-2.5 py-1 text-sm font-extrabold text-gold tabular-nums">
            {xp} XP
            <AnimatePresence>
              {toast && (
                <motion.span
                  key={toast.id}
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: 1, y: -22 }}
                  exit={{ opacity: 0 }}
                  className="absolute top-0 right-0 text-sm font-extrabold whitespace-nowrap text-gold"
                >
                  {toast.text}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
        {phase === "step" && (
          <nav className="scrollbar-none mx-auto flex max-w-4xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6">
            {steps.map((s, k) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(s.id)}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold",
                  current === s.id
                    ? "bg-ink text-paper"
                    : "text-ink-soft hover:bg-paper-2",
                )}
              >
                {done.has(s.id) ? (
                  <Check className="size-3.5 text-jade" strokeWidth={3} />
                ) : (
                  <span className="text-xs opacity-60">{k + 1}</span>
                )}
                {s.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {guest && (
        <div className="border-b border-gold/30 bg-gold-soft">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm sm:px-6">
            <p className="font-semibold">
              Bạn đang học thử. Tạo tài khoản miễn phí để lưu tiến độ, chuỗi
              ngày học và thẻ ôn tập.
            </p>
            <LinkButton
              href={`/dang-ky?next=/hoc/${lesson.slug}`}
              size="sm"
              variant="gold"
            >
              Đăng ký miễn phí
            </LinkButton>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-4xl px-4 pt-6 pb-24 sm:px-6 sm:pt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={phase === "step" ? current : phase}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {phase === "intro" && (
              <Intro
                lesson={lesson}
                label={label}
                done={done}
                onStart={() => setPhase("step")}
              />
            )}

            {phase === "step" && (
              <>
                <h2 className="mb-5 text-2xl font-extrabold sm:text-3xl">
                  {steps.find((s) => s.id === current)?.label}
                </h2>
                {lesson.kind === "hsk" && current === "vocab" && (
                  <VocabStep
                    words={lesson.words}
                    done={done.has("vocab")}
                    onDone={() => complete("vocab")}
                  />
                )}
                {lesson.kind === "hsk" && current === "dialogue" && (
                  <DialogueStep
                    dialogues={lesson.dialogues}
                    done={done.has("dialogue")}
                    onDone={() => complete("dialogue")}
                  />
                )}
                {lesson.kind === "hsk" && current === "grammar" && (
                  <GrammarStep
                    lesson={lesson}
                    done={done.has("grammar")}
                    onDone={() => complete("grammar")}
                  />
                )}
                {lesson.kind === "hsk" && current === "hanzi" && (
                  <HanziStep
                    characters={lesson.characters}
                    done={done.has("hanzi")}
                    onDone={() => complete("hanzi")}
                  />
                )}
                {lesson.kind === "pinyin" && current === "learn" && (
                  <>
                    <PinyinBlocks
                      blocks={lesson.blocks}
                      toneChars={toneChars}
                    />
                    <div className="mt-8 flex justify-end">
                      <Button
                        size="lg"
                        onClick={() => complete("learn")}
                        variant={done.has("learn") ? "secondary" : "primary"}
                      >
                        Luyện nghe ngay →
                      </Button>
                    </div>
                  </>
                )}
                {(current === "practice" || current === "drill") && (
                  <div className="rounded-[2rem] border border-line bg-card px-4 pt-5 shadow-card sm:px-6 sm:pt-7">
                    <PracticeStep
                      key={quizKey}
                      lesson={lesson}
                      extraWords={extraWords}
                      onFinish={(r) => {
                        setResult(r);
                        complete(current, r.score);
                      }}
                    />
                  </div>
                )}
              </>
            )}

            {phase === "complete" && (
              <Complete
                lesson={lesson}
                xp={xp}
                result={result}
                newWords={newWords}
                next={next}
                story={story}
                guest={guest}
                onRetry={() => {
                  setQuizKey((k) => k + 1);
                  setResult(null);
                  setPhase("step");
                  setCurrent(lesson.kind === "hsk" ? "practice" : "drill");
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

const noopSubscribe = () => () => {};

/** Đề được xáo ngẫu nhiên → chỉ tạo trên trình duyệt (tránh lệch khi hydrate) và giữ nguyên trong suốt lượt làm. */
function PracticeStep({
  lesson,
  extraWords,
  onFinish,
}: {
  lesson: Lesson;
  extraWords: Word[];
  onFinish: (r: QuizResult) => void;
}) {
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  if (!isClient) return <div className="h-96" />;
  return (
    <PracticeQuiz lesson={lesson} extraWords={extraWords} onFinish={onFinish} />
  );
}

function PracticeQuiz({
  lesson,
  extraWords,
  onFinish,
}: {
  lesson: Lesson;
  extraWords: Word[];
  onFinish: (r: QuizResult) => void;
}) {
  const [questions] = useState(() =>
    lesson.kind === "hsk"
      ? buildHskQuiz(lesson, extraWords)
      : buildPinyinQuiz(lesson),
  );
  return <QuizRunner questions={questions} onFinish={onFinish} />;
}

function Intro({
  lesson,
  label,
  done,
  onStart,
}: {
  lesson: Lesson;
  label: string;
  done: Set<string>;
  onStart: () => void;
}) {
  const steps = stepsFor(lesson);
  const allDone = steps.every((s) => done.has(s.id));
  return (
    <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <p className="text-sm font-bold tracking-wide text-brand uppercase">
          {label}
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {lesson.title}
        </h1>
        {lesson.kind === "hsk" && (
          <p className="mt-2">
            <Hanzi className="text-2xl">{lesson.titleZh}</Hanzi>{" "}
            <Pinyin text={lesson.titlePinyin} className="ml-1 text-ink-soft" />
          </p>
        )}
        <p className="mt-3 text-lg text-ink-soft">{lesson.description}</p>
        <div className="mt-6 rounded-3xl border border-line bg-card p-5">
          <p className="text-sm font-extrabold tracking-wide text-ink-faint uppercase">
            Sau bài này bạn có thể
          </p>
          <ul className="mt-3 space-y-2">
            {lesson.goals.map((g) => (
              <li key={g} className="flex gap-2.5">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-jade text-white">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {g}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {steps.map((s, k) => (
            <span
              key={s.id}
              className={cn(
                "rounded-full border px-3 py-1 text-sm font-semibold",
                done.has(s.id)
                  ? "border-jade/30 bg-jade-soft text-jade"
                  : "border-line bg-card text-ink-soft",
              )}
            >
              {k + 1}. {s.label}
            </span>
          ))}
        </div>
        <Button size="xl" className="mt-8 w-full sm:w-auto" onClick={onStart}>
          {allDone ? "Học lại bài này" : "Bắt đầu học"} <ArrowRight />
        </Button>
        {lesson.kind === "hsk" && (
          <p className="mt-3 text-sm text-ink-faint">
            {lesson.words.length} từ mới · {lesson.dialogues.length} hội thoại ·{" "}
            {lesson.grammar.length} điểm ngữ pháp · khoảng 15 phút
          </p>
        )}
      </div>
      <div className="relative mx-auto grid size-56 place-items-center sm:size-64">
        <div className="absolute inset-0 rotate-6 rounded-[3rem] bg-brand-soft" />
        <div className="absolute inset-0 -rotate-3 rounded-[3rem] border-2 border-brand-muted bg-card shadow-pop" />
        <Hanzi className="relative text-[9rem] leading-none text-brand sm:text-[11rem]">
          {lesson.icon}
        </Hanzi>
      </div>
    </div>
  );
}

function Complete({
  lesson,
  xp,
  result,
  newWords,
  next,
  story,
  guest,
  onRetry,
}: {
  lesson: Lesson;
  xp: number;
  result: QuizResult | null;
  newWords: number;
  next: NextInfo;
  story: StoryInfo;
  guest: boolean;
  onRetry: () => void;
}) {
  const score = result?.score ?? 100;
  return (
    <div className="mx-auto max-w-xl text-center">
      <motion.div
        initial={{ scale: 0.4, rotate: -20, opacity: 0 }}
        animate={{ scale: 1, rotate: -8, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 14 }}
        className="mx-auto grid size-36 place-items-center rounded-[2rem] border-4 border-brand bg-brand-soft text-brand"
      >
        <Hanzi className="text-6xl leading-none font-bold">完成</Hanzi>
      </motion.div>
      <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">
        Hoàn thành bài học!
      </h1>
      <p className="mt-2 text-lg text-ink-soft">{lesson.title}</p>

      <div className="mt-8 grid grid-cols-3 gap-3">
        <div className="rounded-3xl border border-line bg-card p-4">
          <Sparkles className="mx-auto size-5 text-gold" />
          <p className="mt-1 text-2xl font-extrabold tabular-nums">
            {guest ? "–" : xp}
          </p>
          <p className="text-xs font-semibold text-ink-faint uppercase">XP</p>
        </div>
        <div className="grid place-items-center rounded-3xl border border-line bg-card p-3">
          <ProgressRing
            value={score}
            size={64}
            stroke={6}
            color={
              score >= 80
                ? "var(--jade)"
                : score >= 50
                  ? "var(--gold)"
                  : "var(--brand)"
            }
          >
            <span className="text-sm font-extrabold">{score}%</span>
          </ProgressRing>
          <p className="text-xs font-semibold text-ink-faint uppercase">Điểm</p>
        </div>
        <div className="rounded-3xl border border-line bg-card p-4">
          <Layers className="mx-auto size-5 text-indigo" />
          <p className="mt-1 text-2xl font-extrabold tabular-nums">
            {guest ? "–" : newWords}
          </p>
          <p className="text-xs font-semibold text-ink-faint uppercase">
            Thẻ mới
          </p>
        </div>
      </div>

      {result && result.mistakes.length > 0 && (
        <p className="mt-5 text-sm text-ink-soft">
          Bạn sai {result.mistakes.length}/{result.total} câu.{" "}
          <button
            type="button"
            onClick={onRetry}
            className="font-semibold text-brand underline-offset-4 hover:underline"
          >
            Làm lại bài luyện tập
          </button>
        </p>
      )}

      <div className="mt-8 grid gap-3">
        {guest ? (
          <LinkButton href={`/dang-ky?next=/hoc/${lesson.slug}`} size="xl">
            Đăng ký để lưu kết quả <ArrowRight />
          </LinkButton>
        ) : next && !next.locked ? (
          <LinkButton href={`/hoc/${next.slug}`} size="xl">
            {next.label}: {next.title} <ArrowRight />
          </LinkButton>
        ) : next?.locked ? (
          <LinkButton href="/nang-cap" size="xl" variant="gold">
            <Crown /> Mở khoá {next.label} với Premium
          </LinkButton>
        ) : null}
        {story && (
          <LinkButton href={`/truyen/${story.slug}`} variant="secondary" size="lg" className="border-indigo/40 text-indigo">
            <BookOpen /> Đọc {story.label}: {story.title}
          </LinkButton>
        )}
        <div className="grid grid-cols-2 gap-3">
          {lesson.kind === "hsk" && !guest ? (
            <LinkButton href="/on-tap" variant="secondary" size="lg">
              <Layers /> Ôn flashcard
            </LinkButton>
          ) : (
            <LinkButton href="/pinyin" variant="secondary" size="lg">
              <BookOpen /> Bảng pinyin
            </LinkButton>
          )}
          <LinkButton href={pathHref(lessonAnchor(lesson.slug))} variant="secondary" size="lg">
            <Map /> Lộ trình
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
