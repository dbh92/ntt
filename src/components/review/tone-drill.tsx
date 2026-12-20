"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, AudioLines, Ear, Grid3x3, Lightbulb, RotateCcw, Sparkles, Volume2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { markTone } from "@/lib/pinyin";
import { speak, stopSpeaking } from "@/lib/audio";
import { playFx } from "@/lib/fx";
import { cn } from "@/lib/utils";
import {
  buildPairDrill,
  buildSingleDrill,
  emptyStats,
  recordAnswer,
  STATS_KEY,
  tipFor,
  TONE_HINT,
  topConfusions,
  MAIN_TONES,
  type MainTone,
  type TonePairWord,
  type ToneQuestion,
  type ToneStats,
  type ToneSyllable,
} from "@/lib/tone-drill";
import { saveOrQueue } from "@/lib/offline";
import { Button, LinkButton } from "@/components/ui/button";
import { ProgressBar, ProgressRing } from "@/components/ui/primitives";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { ToneContour } from "@/components/chinese/tone-contour";

const noop = () => () => {};

function loadStats(): ToneStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    return raw ? { ...emptyStats(), ...JSON.parse(raw) } : emptyStats();
  } catch {
    return emptyStats();
  }
}
function storeStats(s: ToneStats) {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(s));
  } catch {
    /* chế độ ẩn danh có thể chặn localStorage – bỏ qua */
  }
}

type Mode = "single" | "pair";
type Answered = { q: ToneQuestion; chosen: MainTone[]; ok: boolean };

export function ToneDrill(props: { syllables: ToneSyllable[]; words: TonePairWord[]; loggedIn: boolean }) {
  const isClient = useSyncExternalStore(noop, () => true, () => false);
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/pinyin" className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-paper-2 hover:text-ink" aria-label="Về bảng pinyin">
            <X className="size-5" />
          </Link>
          <p className="flex min-w-0 flex-1 items-center gap-1.5 truncate text-sm font-bold">
            <AudioLines className="size-4 text-brand" /> Luyện tai thanh điệu
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-4 pt-6 pb-24 sm:px-6 sm:pt-10">{isClient ? <DrillApp {...props} /> : <div className="h-[28rem]" />}</main>
    </div>
  );
}

function DrillApp({ syllables, words, loggedIn }: { syllables: ToneSyllable[]; words: TonePairWord[]; loggedIn: boolean }) {
  const [stats, setStats] = useState<ToneStats>(loadStats);
  const [mode, setMode] = useState<Mode | null>(null);
  const [round, setRound] = useState(0);
  const [done, setDone] = useState<Answered[] | null>(null);

  function answer(q: ToneQuestion, chosen: MainTone[]) {
    const expected = q.kind === "single" ? [q.answer] : q.options[q.answer];
    setStats((s) => {
      const next = recordAnswer(s, expected, chosen);
      storeStats(next);
      return next;
    });
  }

  if (!mode) return <Start stats={stats} pairCount={words.length} onPick={(m) => setMode(m)} />;
  if (done) {
    return (
      <Result
        answers={done}
        mode={mode}
        loggedIn={loggedIn}
        onAgain={() => {
          setDone(null);
          setRound((n) => n + 1);
        }}
        onChangeMode={() => {
          setDone(null);
          setMode(null);
        }}
      />
    );
  }
  return <Session key={`${mode}-${round}`} mode={mode} syllables={syllables} words={words} stats={stats} onAnswer={answer} onFinish={setDone} />;
}

function Start({ stats, pairCount, onPick }: { stats: ToneStats; pairCount: number; onPick: (m: Mode) => void }) {
  const worst = topConfusions(stats, 1)[0];
  const acc = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : null;
  return (
    <div>
      <div className="text-center">
        <div className="mx-auto grid size-24 -rotate-6 place-items-center rounded-3xl border-2 border-brand-muted bg-brand-soft">
          <Hanzi className="text-6xl leading-none text-brand">声</Hanzi>
        </div>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight">Luyện tai thanh điệu</h1>
        <p className="mx-auto mt-2 max-w-md text-ink-soft">
          Nghe rồi chọn đúng thanh. Bài luyện nhớ bạn hay nghe nhầm thanh nào để hỏi lại nhiều hơn. Mỗi lượt 15 câu, chừng 3 phút.
        </p>
      </div>

      {acc !== null && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 rounded-2xl bg-paper-2 px-4 py-3 text-sm">
          <span>
            Đã nghe <b className="tabular-nums">{stats.answered}</b> câu · đúng <b className="tabular-nums">{acc}%</b>
          </span>
          {worst && (
            <span className="text-ink-soft">
              Hay nhầm: nghe <b className="text-ink">thanh {worst.heard}</b> mà chọn <b className="text-ink">thanh {worst.chose}</b>
            </span>
          )}
        </div>
      )}

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <ModeCard
          title="Một âm tiết"
          desc="Nghe một âm như “mǎ”, chọn 1 trong 4 thanh. Sai thì được nghe so sánh hai thanh."
          tag="Nên làm trước"
          contours={[1, 2, 3, 4]}
          onClick={() => onPick("single")}
        />
        <ModeCard
          title="Từ hai âm tiết"
          desc={pairCount >= 8 ? "Nghe một từ như 老师, chọn cặp thanh đúng (3 + 1). Dùng từ vựng các bài HSK đã mở." : "Cần mở thêm bài học có từ hai âm tiết."}
          tag={`${pairCount} từ`}
          contours={[3, 1]}
          disabled={pairCount < 8}
          onClick={() => onPick("pair")}
        />
      </div>
    </div>
  );
}

function ModeCard({
  title,
  desc,
  tag,
  contours,
  disabled,
  onClick,
}: {
  title: string;
  desc: string;
  tag: string;
  contours: MainTone[];
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="group rounded-3xl border-2 border-line bg-card p-5 text-left shadow-[0_4px_0_var(--line)] transition-all hover:-translate-y-0.5 hover:border-brand-muted disabled:pointer-events-none disabled:opacity-50"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1">
          {contours.map((t, i) => (
            <ToneContour key={i} tone={t} className="h-7 w-11" />
          ))}
        </div>
        <span className="shrink-0 rounded-full bg-paper-2 px-2.5 py-0.5 text-xs font-bold whitespace-nowrap text-ink-soft">{tag}</span>
      </div>
      <p className="mt-4 text-lg font-extrabold">{title}</p>
      <p className="mt-1 text-sm text-ink-soft">{desc}</p>
    </button>
  );
}

function Session({
  mode,
  syllables,
  words,
  stats,
  onAnswer,
  onFinish,
}: {
  mode: Mode;
  syllables: ToneSyllable[];
  words: TonePairWord[];
  stats: ToneStats;
  onAnswer: (q: ToneQuestion, chosen: MainTone[]) => void;
  onFinish: (a: Answered[]) => void;
}) {
  const [questions] = useState(() => (mode === "single" ? buildSingleDrill(syllables, stats) : buildPairDrill(words)));
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Answered[]>([]);
  const q = questions[idx];
  const current = answers[idx];

  function choose(chosen: MainTone[]) {
    if (current) return;
    const expected = q.kind === "single" ? [q.answer] : q.options[q.answer];
    const ok = expected.every((t, i) => t === chosen[i]);
    playFx(ok ? "correct" : "wrong");
    onAnswer(q, chosen);
    setAnswers((a) => [...a, { q, chosen, ok }]);
  }

  function next() {
    stopSpeaking();
    if (idx + 1 >= questions.length) onFinish(answers);
    else setIdx((i) => i + 1);
  }

  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <ProgressBar value={((idx + (current ? 1 : 0)) / questions.length) * 100} tone="jade" />
        <span className="shrink-0 text-sm font-bold text-ink-faint tabular-nums">
          {idx + 1}/{questions.length}
        </span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={q.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.18 }}>
          <Question q={q} answered={current} onChoose={choose} onNext={next} last={idx + 1 >= questions.length} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const audioOf = (q: ToneQuestion) => (q.kind === "single" ? q.syllable.tones[q.answer].char : q.word.hanzi);

function Question({ q, answered, onChoose, onNext, last }: { q: ToneQuestion; answered?: Answered; onChoose: (c: MainTone[]) => void; onNext: () => void; last: boolean }) {
  const [playing, setPlaying] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  const text = audioOf(q);
  const play = (t = text, rate = 0.8) => speak(t, { rate, onStart: () => setPlaying(true), onEnd: () => setPlaying(false) });

  useEffect(() => {
    const timer = setTimeout(() => void speak(text, { rate: 0.8, onStart: () => setPlaying(true), onEnd: () => setPlaying(false) }), 250);
    return () => clearTimeout(timer);
  }, [text]);

  useEffect(() => {
    if (answered) nextRef.current?.focus();
  }, [answered]);

  // Phím 1–4 để chọn nhanh
  useEffect(() => {
    if (answered) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (!n || n < 1 || n > 4) return;
      if (q.kind === "single") onChoose([n as MainTone]);
      else if (q.options[n - 1]) onChoose(q.options[n - 1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answered, q, onChoose]);

  return (
    <div className="rounded-[2rem] border border-line bg-card p-5 shadow-card sm:p-7">
      <p className="text-center text-sm font-bold text-ink-soft">
        {q.kind === "single" ? (
          <>
            Âm <b className="text-lg text-ink">{q.syllable.syllable}</b> mang thanh nào?
          </>
        ) : (
          <>Từ này mang cặp thanh nào?</>
        )}
      </p>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => void play()}
          aria-label="Nghe lại"
          className="relative grid size-24 place-items-center rounded-full bg-brand text-white shadow-[0_5px_0_var(--brand-strong)] transition-transform active:translate-y-1 active:shadow-[0_2px_0_var(--brand-strong)]"
        >
          <Volume2 className="size-10" />
          {playing && <span className="absolute inset-0 animate-ping rounded-full border-4 border-brand opacity-40" />}
        </button>
        <button
          type="button"
          onClick={() => void play(text, 0.5)}
          aria-label="Nghe chậm"
          className="grid size-14 place-items-center rounded-full border border-line bg-card text-2xl transition hover:bg-paper-2 active:scale-95"
        >
          🐢
        </button>
      </div>

      {q.kind === "single" ? (
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {MAIN_TONES.map((t) => (
            <ToneOption
              key={t}
              n={t}
              state={!answered ? "idle" : t === q.answer ? "right" : answered.chosen[0] === t ? "wrong" : "dim"}
              onClick={() => onChoose([t])}
              disabled={!!answered}
            >
              <ToneContour tone={t} className="mx-auto h-9 w-16" />
              <span className="mt-1 block text-lg font-extrabold">{answered ? markTone(q.syllable.syllable, t) : `Thanh ${t}`}</span>
              <span className="block text-xs text-ink-faint">{TONE_HINT[t]}</span>
            </ToneOption>
          ))}
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-2 gap-3">
          {q.options.map((pair, i) => (
            <ToneOption
              key={pair.join("")}
              n={i + 1}
              state={!answered ? "idle" : i === q.answer ? "right" : answered.chosen.join("") === pair.join("") ? "wrong" : "dim"}
              onClick={() => onChoose(pair)}
              disabled={!!answered}
            >
              <span className="flex justify-center gap-1">
                <ToneContour tone={pair[0]} className="h-8 w-12" />
                <ToneContour tone={pair[1]} className="h-8 w-12" />
              </span>
              <span className="mt-1 block text-lg font-extrabold tabular-nums">
                {pair[0]} + {pair[1]}
              </span>
              {answered && <Pinyin text={`${markTone(q.word.bases[0], pair[0])}${markTone(q.word.bases[1], pair[1])}`} className="block text-sm" />}
            </ToneOption>
          ))}
        </div>
      )}

      {answered && <Feedback q={q} answered={answered} nextRef={nextRef} onNext={onNext} last={last} />}
    </div>
  );
}

function ToneOption({ n, state, disabled, onClick, children }: { n: number; state: "idle" | "right" | "wrong" | "dim"; disabled: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "relative rounded-2xl border-2 px-2 pt-3 pb-2.5 text-center transition-all",
        state === "idle" && "border-line bg-card shadow-[0_3px_0_var(--line)] hover:-translate-y-0.5 hover:border-line-strong",
        state === "right" && "border-jade bg-jade-soft shadow-[0_3px_0_var(--jade)]",
        state === "wrong" && "animate-shake border-brand bg-brand-soft",
        state === "dim" && "border-line bg-card opacity-45",
      )}
    >
      <span className="absolute top-1.5 left-2 text-[0.65rem] font-bold text-ink-faint">{n}</span>
      {children}
    </button>
  );
}

function Feedback({
  q,
  answered,
  nextRef,
  onNext,
  last,
}: {
  q: ToneQuestion;
  answered: Answered;
  nextRef: React.RefObject<HTMLButtonElement | null>;
  onNext: () => void;
  last: boolean;
}) {
  const expected = q.kind === "single" ? [q.answer] : q.options[q.answer];
  const diff = expected.map((e, i) => [e, answered.chosen[i]] as const).find(([e, c]) => e !== c);
  const tip = diff ? tipFor(diff[0], diff[1]) : "";

  // Lượt so sánh đang chạy: bấm lại, sang câu khác hay thoát thì lượt cũ không đọc tiếp âm thứ hai
  const compareRun = useRef(0);
  useEffect(
    () => () => {
      compareRun.current++;
    },
    [],
  );

  function compare() {
    if (q.kind !== "single") return;
    const first = q.syllable.tones[answered.chosen[0]].char;
    const second = q.syllable.tones[q.answer].char;
    const run = ++compareRun.current;
    // Đọc âm bạn chọn, xong mới đọc âm đúng
    void speak(first, {
      rate: 0.8,
      onEnd: () =>
        setTimeout(() => {
          if (run === compareRun.current) void speak(second, { rate: 0.8 });
        }, 450),
    });
  }

  return (
    <div className="mt-6" aria-live="polite">
      <div className={cn("rounded-2xl border p-4", answered.ok ? "border-jade/30 bg-jade-soft" : "border-brand/30 bg-brand-soft")}>
        <p className={cn("font-extrabold", answered.ok ? "text-jade" : "text-brand")}>{answered.ok ? "Chính xác!" : `Đáp án: ${expected.map((t) => `thanh ${t}`).join(" + ")}`}</p>
        <div className="mt-2 flex items-center gap-3">
          <Hanzi className="text-3xl">{q.kind === "single" ? q.syllable.tones[q.answer].char : q.word.hanzi}</Hanzi>
          <div className="text-sm">
            <Pinyin text={q.kind === "single" ? q.syllable.tones[q.answer].pinyin : q.word.pinyin} className="text-base font-bold" />
            {q.kind === "pair" && <p className="text-ink-soft">{q.word.meaning}</p>}
          </div>
        </div>
        {!answered.ok && q.kind === "single" && (
          <button
            type="button"
            onClick={compare}
            className="mt-3 inline-flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 text-sm font-bold transition hover:bg-paper-2"
          >
            <Ear className="size-4 text-indigo" /> Nghe so sánh: {q.syllable.tones[answered.chosen[0]].pinyin} rồi {q.syllable.tones[q.answer].pinyin}
          </button>
        )}
        {tip && (
          <p className="mt-3 flex gap-2 text-sm text-ink-soft">
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-gold" /> {tip}
          </p>
        )}
      </div>
      <Button ref={nextRef} size="lg" className="mt-5 w-full" variant={answered.ok ? "jade" : "primary"} onClick={onNext}>
        {last ? "Xem kết quả" : "Tiếp tục"} <ArrowRight />
      </Button>
    </div>
  );
}

function Result({
  answers,
  mode,
  loggedIn,
  onAgain,
  onChangeMode,
}: {
  answers: Answered[];
  mode: Mode;
  loggedIn: boolean;
  onAgain: () => void;
  onChangeMode: () => void;
}) {
  const correct = answers.filter((a) => a.ok).length;
  const score = Math.round((correct / answers.length) * 100);
  const great = score >= 80;
  const [xp, setXp] = useState<number | null>(null);
  const [, startTransition] = useTransition();
  const savedRef = useRef(false);

  // Thống kê nhầm lẫn trong lượt này
  let session = emptyStats();
  for (const a of answers) session = recordAnswer(session, a.q.kind === "single" ? [a.q.answer] : a.q.options[a.q.answer], a.chosen);
  const confusions = topConfusions(session, 2);

  useEffect(() => {
    playFx(great ? "complete" : "correct");
    window.scrollTo({ top: 0 });
    if (!loggedIn || savedRef.current) return;
    savedRef.current = true;
    startTransition(async () => {
      const res = await saveOrQueue("saveToneDrill", correct, mode);
      if (res.ok) setXp(res.xp);
      else if (res.reason === "queued") setXp(correct);
    });
  }, [correct, great, loggedIn, mode]);

  return (
    <div>
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.3, rotate: -25, opacity: 0 }}
          animate={{ scale: 1, rotate: -6, opacity: 1 }}
          transition={{ type: "spring", stiffness: 240, damping: 13 }}
          className={cn("mx-auto grid size-28 place-items-center rounded-[2rem] border-4", great ? "border-jade bg-jade-soft text-jade" : "border-gold bg-gold-soft text-gold")}
        >
          <Hanzi className="text-6xl leading-none font-bold">{great ? "准" : "听"}</Hanzi>
        </motion.div>
        <p className="mt-3 text-sm text-ink-faint">{great ? "zhǔn · chuẩn · nghe rất chuẩn!" : "tīng · thính · nghe thêm nhé"}</p>
        <h1 className="mt-3 text-3xl font-extrabold">
          {correct}/{answers.length} câu đúng
        </h1>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <div className="grid place-items-center rounded-3xl border border-line bg-card p-3">
          <ProgressRing value={score} size={68} stroke={7} color={great ? "var(--jade)" : "var(--gold)"}>
            <span className="text-sm font-extrabold">{score}%</span>
          </ProgressRing>
        </div>
        <div className="grid place-items-center rounded-3xl border border-line bg-card p-4 text-center">
          {loggedIn ? (
            <div>
              <Sparkles className="mx-auto size-5 text-gold" />
              <p className="mt-1 text-2xl font-extrabold tabular-nums">{xp !== null ? `+${xp}` : "…"}</p>
              <p className="text-xs font-semibold text-ink-faint uppercase">XP</p>
            </div>
          ) : (
            <p className="text-sm text-ink-soft">
              <Link href="/dang-ky?next=/luyen-thanh" className="font-bold text-brand hover:underline">
                Đăng ký miễn phí
              </Link>{" "}
              để cộng XP và giữ chuỗi ngày học.
            </p>
          )}
        </div>
      </div>

      {confusions.length > 0 && (
        <div className="mt-8 space-y-3 rounded-3xl border border-line bg-card p-5">
          <p className="text-sm font-extrabold">Bạn hay nhầm trong lượt này</p>
          {confusions.map((c) => (
            <div key={`${c.heard}-${c.chose}`} className="rounded-2xl bg-paper-2 p-4">
              <div className="flex items-center gap-3">
                <ToneContour tone={c.heard} className="h-8 w-12" />
                <span className="text-sm font-bold">
                  Nghe thanh {c.heard} mà chọn thanh {c.chose} <span className="font-semibold text-ink-faint">({c.count} lần)</span>
                </span>
                <ToneContour tone={c.chose} className="ml-auto h-8 w-12" />
              </div>
              <p className="mt-2 text-sm text-ink-soft">{tipFor(c.heard, c.chose)}</p>
            </div>
          ))}
          <p className="text-xs text-ink-faint">Lượt sau sẽ hỏi nhiều hơn các thanh bạn hay nhầm.</p>
        </div>
      )}

      <div className="mt-8 grid gap-3">
        <Button size="xl" onClick={onAgain}>
          <RotateCcw /> Luyện lượt mới
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="secondary" size="lg" onClick={onChangeMode}>
            Đổi cấp độ
          </Button>
          <LinkButton href="/pinyin" variant="secondary" size="lg">
            <Grid3x3 /> Bảng pinyin
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
