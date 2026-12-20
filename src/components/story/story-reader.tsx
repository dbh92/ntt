"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, BookOpen, Crown, Languages, Map, Pause, Play, RotateCcw, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import type { GlossEntry, ReadyStory, StoryToken } from "@/lib/story";
import { storyXp } from "@/lib/story";
import type { QuizQuestion } from "@/lib/quiz";
import { speak, stopSpeaking } from "@/lib/audio";
import { playFx } from "@/lib/fx";
import { saveOrQueue } from "@/lib/offline";
import { cn, shuffle } from "@/lib/utils";
import { Button, LinkButton } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/primitives";
import { Hanzi, HanViet, Pinyin } from "@/components/chinese/pinyin";
import { SpeakButton } from "@/components/chinese/speak-button";
import { QuizRunner, type QuizResult } from "@/components/lesson/quiz-runner";
import { pathHref, storyAnchor } from "@/lib/path-anchor";

type Prev = { bestCorrect: number; total: number; reads: number } | null;
type NextStory = { slug: string; title: string; label: string; locked: boolean } | null;
/** Bài người học nên học trước (truyện dùng từ của bài này) */
type Behind = { slug: string; label: string; title: string } | null;

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={cn("inline-flex h-9 items-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-colors", on ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink-soft")}
    >
      <span className={cn("size-2 rounded-full", on ? "bg-jade" : "bg-line-strong")} />
      {label}
    </button>
  );
}

export function StoryReader({
  story,
  label,
  loggedIn,
  prev,
  next,
  behind,
}: {
  story: ReadyStory;
  label: string;
  loggedIn: boolean;
  prev: Prev;
  next: NextStory;
  behind: Behind;
}) {
  const [phase, setPhase] = useState<"read" | "quiz" | "result">("read");
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [saved, setSaved] = useState<{ xp: number; firstTime: boolean } | null>(null);
  const [, startTransition] = useTransition();

  function finish(r: QuizResult) {
    setResult(r);
    setPhase("result");
    playFx(r.correct === r.total ? "complete" : "correct");
    window.scrollTo({ top: 0 });
    if (!loggedIn) return;
    startTransition(async () => {
      const res = await saveOrQueue("saveStory", story.slug, r.correct);
      if (res.ok) setSaved({ xp: res.xp, firstTime: res.firstTime });
      // Offline: kết quả chờ gửi, hiện trước số XP dự kiến
      else if (res.reason === "queued") setSaved({ xp: storyXp(r.correct, !prev), firstTime: !prev });
    });
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/truyen" className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-paper-2 hover:text-ink" aria-label="Về danh sách truyện">
            <X className="size-5" />
          </Link>
          <p className="min-w-0 flex-1 truncate text-sm font-bold">
            <span className="text-ink-faint">{label} · </span>
            {story.title}
          </p>
          {phase === "quiz" && (
            <Button size="sm" variant="ghost" onClick={() => setPhase("read")}>
              <BookOpen /> Xem lại truyện
            </Button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pt-6 pb-40 sm:px-6 sm:pt-10">
        {phase === "read" && (
          <Reader
            story={story}
            label={label}
            prev={prev}
            behind={behind}
            loggedIn={loggedIn}
            onQuiz={() => {
              stopSpeaking();
              setAttempt((a) => a + 1);
              setPhase("quiz");
              window.scrollTo({ top: 0 });
            }}
          />
        )}
        {phase === "quiz" && (
          <div className="rounded-[2rem] border border-line bg-card px-4 pt-5 shadow-card sm:px-6 sm:pt-7">
            <StoryQuiz key={attempt} story={story} onFinish={finish} />
          </div>
        )}
        {phase === "result" && result && (
          <Result
            story={story}
            result={result}
            saved={saved}
            loggedIn={loggedIn}
            next={next}
            onReread={() => {
              setResult(null);
              setSaved(null);
              setPhase("read");
              window.scrollTo({ top: 0 });
            }}
          />
        )}
      </main>
    </div>
  );
}

/* ------------------------------------ Đọc ------------------------------------ */

type Selected = { gloss: number; key: string } | null;

function Reader({
  story,
  label,
  prev,
  behind,
  loggedIn,
  onQuiz,
}: {
  story: ReadyStory;
  label: string;
  prev: Prev;
  behind: Behind;
  loggedIn: boolean;
  onQuiz: () => void;
}) {
  const [showPinyin, setShowPinyin] = useState(true);
  const [showVi, setShowVi] = useState(false);
  const [slow, setSlow] = useState(false);
  const [playing, setPlaying] = useState<string | null>(null);
  const [selected, setSelected] = useState<Selected>(null);
  /** Mỗi lượt đọc có một số; bấm dừng hoặc đọc lượt mới thì lượt cũ tự thôi */
  const runRef = useRef(0);
  const rowRefs = useRef(new globalThis.Map<string, HTMLElement>());
  const order = story.paragraphs.flatMap((para, p) => para.map((s, i) => ({ key: `${p}-${i}`, zh: s.zh })));
  const newWords = story.glossary.filter((g) => g.isNew);

  useEffect(
    () => () => {
      runRef.current++;
      stopSpeaking();
    },
    [],
  );
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  function stopAll() {
    runRef.current++;
    stopSpeaking();
    setPlaying(null);
  }

  /** Đọc lần lượt từ câu `from`, tô sáng và cuộn tới câu đang đọc */
  async function playFrom(from: number) {
    const run = ++runRef.current;
    setSelected(null);
    for (let k = from; k < order.length; k++) {
      if (run !== runRef.current) return;
      const { key, zh } = order[k];
      setPlaying(key);
      rowRefs.current?.get(key)?.scrollIntoView({ block: "center", behavior: "smooth" });
      await new Promise<void>((resolve) => {
        void speak(zh, { rate: slow ? 0.55 : 0.85, onEnd: () => resolve() }).then((ok) => !ok && resolve());
      });
      await new Promise((r) => setTimeout(r, 300));
    }
    if (run === runRef.current) setPlaying(null);
  }

  function pickWord(gloss: number, key: string) {
    if (playing) stopAll();
    if (selected?.key === key) {
      setSelected(null);
      return;
    }
    setSelected({ gloss, key });
    void speak(story.glossary[gloss].hanzi, { rate: 0.8 });
  }

  return (
    <>
      <div className="text-center">
        <div className="mx-auto grid size-24 -rotate-6 place-items-center rounded-[1.75rem] border-4 border-indigo bg-indigo-soft">
          <Hanzi className="text-5xl leading-none text-indigo">{story.icon}</Hanzi>
        </div>
        <p className="mt-5 text-sm font-bold tracking-wide text-indigo uppercase">{label} · Đọc hiểu</p>
        <h1 className="mt-1">
          <Hanzi className="block text-4xl sm:text-5xl">{story.titleZh}</Hanzi>
        </h1>
        <p className="mt-1">
          <Pinyin text={story.titlePinyin} className="text-lg" /> <span className="text-ink-soft">· {story.title}</span>
        </p>
        <p className="mx-auto mt-2 max-w-md text-ink-soft">{story.summary}</p>
        {prev && (
          <p className="mt-3 text-sm text-ink-soft">
            Đã đọc {prev.reads} lần · đúng nhiều nhất <b className="text-ink">{prev.bestCorrect}/{prev.total}</b> câu
          </p>
        )}
      </div>

      {behind && (
        <p className="mx-auto mt-6 max-w-xl rounded-2xl bg-gold-soft px-4 py-3 text-sm">
          Truyện này dùng từ đến <b>{behind.label}</b>. Bạn chưa học xong bài đó nên có thể gặp từ lạ: bấm vào từ để xem nghĩa, hoặc{" "}
          <Link href={`/hoc/${behind.slug}`} className="font-semibold text-brand underline">
            học {behind.label}: {behind.title}
          </Link>{" "}
          trước.
        </p>
      )}

      {newWords.length > 0 && (
        <div className="mx-auto mt-6 max-w-xl rounded-3xl border border-line bg-card p-4">
          <p className="text-xs font-extrabold tracking-wide text-ink-faint uppercase">Từ mới trong truyện</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {newWords.map((w) => (
              <li key={w.hanzi} className="flex items-center gap-2 rounded-2xl bg-paper-2 px-3 py-1.5">
                <Hanzi className="text-xl">{w.hanzi}</Hanzi>
                <span className="text-sm">
                  <Pinyin text={w.pinyin} /> <span className="text-ink-soft">· {w.meaning}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="sticky top-[65px] z-20 -mx-4 mt-8 flex flex-wrap items-center justify-center gap-2 border-b border-line bg-paper/90 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border">
        <Toggle on={showPinyin} onChange={setShowPinyin} label="Pinyin" />
        <Toggle on={showVi} onChange={setShowVi} label="Dịch" />
        <Toggle on={slow} onChange={setSlow} label="Đọc chậm" />
        <Button size="sm" variant={playing ? "secondary" : "primary"} onClick={() => (playing ? stopAll() : void playFrom(0))}>
          {playing ? <Pause /> : <Play />} {playing ? "Dừng" : "Nghe cả truyện"}
        </Button>
      </div>

      <article lang="zh-CN" className="mt-6 space-y-8 rounded-[2rem] border border-line bg-card p-5 shadow-card sm:p-8">
        {story.paragraphs.map((para, p) => (
          <div key={p} className="space-y-4">
            {para.map((s, i) => {
              const key = `${p}-${i}`;
              const idx = order.findIndex((o) => o.key === key);
              return (
                <div
                  key={key}
                  ref={(el) => {
                    if (el) rowRefs.current?.set(key, el);
                    else rowRefs.current?.delete(key);
                  }}
                  className={cn("-mx-2 rounded-2xl px-2 py-1.5 transition-colors", playing === key && "bg-gold-soft ring-2 ring-gold/40")}
                >
                  <div className="flex flex-wrap items-end gap-x-0.5 gap-y-2">
                    {s.tokens.map((t, k) => (
                      <Token
                        key={k}
                        token={t}
                        showPinyin={showPinyin}
                        active={selected?.key === `${key}-${k}`}
                        onPick={t.gloss !== undefined ? () => pickWord(t.gloss!, `${key}-${k}`) : undefined}
                      />
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        stopSpeaking();
                        void playFrom(idx);
                      }}
                      className="ml-1 grid size-8 shrink-0 place-items-center self-center rounded-full text-ink-faint hover:bg-brand-soft hover:text-brand"
                      aria-label="Nghe từ câu này"
                      title="Nghe từ câu này"
                    >
                      <Play className="size-3.5" />
                    </button>
                  </div>
                  {showVi && (
                    <p lang="vi" className="mt-1 text-[15px] text-ink-soft">
                      {s.vi}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </article>

      <p className="mt-4 flex items-start gap-2 text-sm text-ink-soft">
        <Languages className="mt-0.5 size-4 shrink-0 text-indigo" />
        Bấm vào một từ để xem nghĩa và nghe đọc. Đọc lần đầu có pinyin, lần sau thử tắt pinyin và bản dịch.
      </p>

      <div className="mt-8 text-center">
        <Button size="xl" onClick={onQuiz}>
          Trả lời {story.questions.length} câu hỏi đọc hiểu <ArrowRight />
        </Button>
        {!loggedIn && (
          <p className="mt-3 text-sm text-ink-soft">
            <Link href={`/dang-ky?next=/truyen/${story.slug}`} className="font-semibold text-brand underline">
              Đăng ký miễn phí
            </Link>{" "}
            để lưu kết quả và nhận XP.
          </p>
        )}
      </div>

      <AnimatePresence>
        {selected && <WordSheet key={selected.key} entry={story.glossary[selected.gloss]} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  );
}

function Token({ token, showPinyin, active, onPick }: { token: StoryToken; showPinyin: boolean; active: boolean; onPick?: () => void }) {
  const isWord = !!token.py;
  if (!isWord) {
    return <Hanzi className="text-[26px] leading-tight sm:text-[30px]">{token.text}</Hanzi>;
  }
  const body = (
    <>
      {showPinyin && (
        <span className="block text-[13px] leading-tight whitespace-nowrap sm:text-sm">
          {token.py!.map((syl, i) => (
            <Pinyin key={i} text={syl} />
          ))}
        </span>
      )}
      <Hanzi className="block text-[26px] leading-tight sm:text-[30px]">{token.text}</Hanzi>
    </>
  );
  if (!onPick) return <span className="inline-flex flex-col items-center px-0.5">{body}</span>;
  return (
    <button
      type="button"
      onClick={onPick}
      className={cn(
        "inline-flex flex-col items-center rounded-lg px-0.5 transition-colors hover:bg-indigo-soft",
        active && "bg-indigo-soft ring-2 ring-indigo/40",
      )}
    >
      {body}
    </button>
  );
}

/** Thẻ nghĩa của từ đang chọn, ghim ở cuối màn hình */
function WordSheet({ entry, onClose }: { entry: GlossEntry; onClose: () => void }) {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 40, opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]"
      role="dialog"
      aria-label={`Nghĩa của ${entry.hanzi}`}
    >
      <div className="mx-auto flex max-w-xl items-center gap-4 rounded-3xl border border-line bg-card p-4 shadow-pop">
        <Hanzi className="text-5xl leading-none">{entry.hanzi}</Hanzi>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2">
            <Pinyin text={entry.pinyin} className="text-lg" />
            <HanViet text={entry.hanViet} />
          </p>
          <p className="mt-0.5 font-semibold">{entry.meaning}</p>
          <p className="text-xs text-ink-faint">{entry.isNew ? "Từ mới trong truyện" : `Từ của Bài ${entry.lesson}`}</p>
        </div>
        <SpeakButton text={entry.hanzi} />
        <button type="button" onClick={onClose} className="grid size-9 place-items-center rounded-xl text-ink-faint hover:bg-paper-2 hover:text-ink" aria-label="Đóng">
          <X className="size-5" />
        </button>
      </div>
    </motion.div>
  );
}

/* --------------------------------- Câu hỏi --------------------------------- */

const HAN_RE = /\p{Script=Han}/u;

/** Câu hỏi trắc nghiệm, xáo phương án → chỉ tạo khi người học bấm làm (trên trình duyệt) */
function StoryQuiz({ story, onFinish }: { story: ReadyStory; onFinish: (r: QuizResult) => void }) {
  const [questions] = useState<QuizQuestion[]>(() =>
    story.questions.map((q, i) => ({
      kind: "choice",
      id: `${story.slug}-${i}`,
      instruction: q.q,
      options: shuffle(q.options.map((text, k) => ({ id: String(k), text, kai: HAN_RE.test(text) && text.length <= 6 }))),
      answerId: String(q.answer),
      reveal: { vi: q.options[q.answer] },
    })),
  );
  return <QuizRunner questions={questions} onFinish={onFinish} />;
}

/* --------------------------------- Kết quả --------------------------------- */

function Result({
  story,
  result,
  saved,
  loggedIn,
  next,
  onReread,
}: {
  story: ReadyStory;
  result: QuizResult;
  saved: { xp: number; firstTime: boolean } | null;
  loggedIn: boolean;
  next: NextStory;
  onReread: () => void;
}) {
  const perfect = result.correct === result.total;
  return (
    <div className="mx-auto max-w-xl text-center">
      <motion.div
        initial={{ scale: 0.3, rotate: -25, opacity: 0 }}
        animate={{ scale: 1, rotate: -8, opacity: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 13 }}
        className="mx-auto grid size-36 place-items-center rounded-[2rem] border-4 border-indigo bg-indigo-soft text-indigo"
      >
        <Hanzi className="text-6xl leading-none font-bold">读完</Hanzi>
      </motion.div>
      <p className="mt-3 text-sm text-ink-faint">dúwán · độc hoàn · đọc xong</p>
      <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">{perfect ? "Hiểu trọn câu chuyện!" : "Đọc xong truyện!"}</h1>
      <p className="mt-2 text-ink-soft">
        {story.titleZh} · {story.title}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <div className="grid place-items-center rounded-3xl border border-line bg-card p-3">
          <ProgressRing value={result.score} size={68} stroke={7} color={perfect ? "var(--jade)" : "var(--gold)"}>
            <span className="text-sm font-extrabold">
              {result.correct}/{result.total}
            </span>
          </ProgressRing>
          <p className="mt-1 text-xs font-semibold text-ink-faint uppercase">câu đúng</p>
        </div>
        <div className="rounded-3xl border border-line bg-card p-4">
          <Sparkles className="mx-auto size-5 text-gold" />
          <p className="mt-1 text-2xl font-extrabold tabular-nums">{loggedIn ? (saved ? `+${saved.xp}` : "…") : "–"}</p>
          <p className="text-xs font-semibold text-ink-faint uppercase">XP</p>
        </div>
      </div>

      {result.mistakes.length > 0 && (
        <div className="mt-8 rounded-3xl border border-line bg-card px-5 py-2 text-left">
          <p className="pt-3 text-sm font-extrabold">Đáp án các câu sai ({result.mistakes.length})</p>
          <ul>
            {result.mistakes.map((q) => (
              <li key={q.id} className="border-b border-line py-3 last:border-b-0">
                <p className="text-sm text-ink-soft">{q.instruction}</p>
                <p className="font-semibold text-jade">{q.kind === "choice" ? q.reveal?.vi : ""}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 grid gap-3">
        {!loggedIn ? (
          <LinkButton href={`/dang-ky?next=/truyen/${story.slug}`} size="xl">
            Đăng ký để lưu kết quả <ArrowRight />
          </LinkButton>
        ) : next && !next.locked ? (
          <LinkButton href={`/truyen/${next.slug}`} size="xl">
            {next.label}: {next.title} <ArrowRight />
          </LinkButton>
        ) : next?.locked ? (
          <LinkButton href="/nang-cap" size="xl" variant="gold">
            <Crown /> Mở khoá {next.label} với Premium
          </LinkButton>
        ) : null}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="secondary" size="lg" onClick={onReread}>
            <RotateCcw /> Đọc lại
          </Button>
          <LinkButton href={pathHref(storyAnchor(story.slug))} variant="secondary" size="lg">
            <Map /> Lộ trình
          </LinkButton>
        </div>
        <LinkButton href="/truyen" variant="ghost" size="md">
          <ArrowLeft /> Tất cả truyện
        </LinkButton>
      </div>
    </div>
  );
}
