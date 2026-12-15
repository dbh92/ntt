"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Ear, Layers, Map, RotateCcw, Sparkles, Volume2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { buildDictationSet, gradeDictation, previewPinyin, type DictationGrade, type DictationItem } from "@/lib/dictation";
import { syllablesOf } from "@/lib/pinyin";
import { speak } from "@/lib/audio";
import { playFx } from "@/lib/fx";
import { cn } from "@/lib/utils";
import { saveOrQueue } from "@/lib/offline";
import { Button, LinkButton } from "@/components/ui/button";
import { ProgressBar, ProgressRing } from "@/components/ui/primitives";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { SpeakButton } from "@/components/chinese/speak-button";

const noop = () => () => {};

type Answer = { item: DictationItem; grade: DictationGrade; skipped: boolean };

export function DictationPlayer({ words, sentences }: { words: DictationItem[]; sentences: DictationItem[] }) {
  const [round, setRound] = useState(0);
  const [answers, setAnswers] = useState<Answer[] | null>(null);
  const [saved, setSaved] = useState<{ xp: number; requeued: number } | null>(null);
  const [, startTransition] = useTransition();

  function finish(list: Answer[]) {
    setAnswers(list);
    const correct = list.filter((a) => a.grade.verdict === "correct").length;
    playFx(correct / list.length >= 0.8 ? "complete" : "correct");
    window.scrollTo({ top: 0 });
    const wrong = list.flatMap((a) => (a.grade.verdict !== "correct" && a.item.wordId ? [a.item.wordId] : []));
    startTransition(async () => {
      const res = await saveOrQueue("savePractice", correct, wrong, "dictation");
      if (res.ok) setSaved({ xp: res.xp, requeued: res.requeued });
      else if (res.reason === "queued") setSaved({ xp: correct, requeued: 0 });
    });
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/on-tap" className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-paper-2 hover:text-ink" aria-label="Về trang ôn tập">
            <X className="size-5" />
          </Link>
          <p className="flex min-w-0 flex-1 items-center gap-1.5 truncate text-sm font-bold">
            <Ear className="size-4 text-indigo" /> Nghe chép pinyin
            {round > 0 && <span className="font-semibold text-ink-faint">· lượt {round + 1}</span>}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 pt-6 pb-24 sm:px-6 sm:pt-10">
        {answers ? (
          <Result
            answers={answers}
            saved={saved}
            onAgain={() => {
              setAnswers(null);
              setSaved(null);
              setRound((n) => n + 1);
            }}
          />
        ) : (
          <Session key={round} words={words} sentences={sentences} onFinish={finish} />
        )}
      </main>
    </div>
  );
}

/** Đề ngẫu nhiên → chỉ tạo trên trình duyệt */
function Session(props: { words: DictationItem[]; sentences: DictationItem[]; onFinish: (a: Answer[]) => void }) {
  const isClient = useSyncExternalStore(noop, () => true, () => false);
  if (!isClient) return <div className="h-[28rem]" />;
  return <SessionInner {...props} />;
}

function SessionInner({ words, sentences, onFinish }: { words: DictationItem[]; sentences: DictationItem[]; onFinish: (a: Answer[]) => void }) {
  const [items] = useState(() => buildDictationSet(words, sentences));
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const item = items[idx];
  const current = answers[idx];

  function submit(grade: DictationGrade, skipped: boolean) {
    setAnswers((a) => [...a, { item, grade, skipped }]);
    playFx(grade.verdict === "correct" ? "correct" : "wrong");
  }

  function next() {
    if (idx + 1 >= items.length) onFinish(answers);
    else setIdx((i) => i + 1);
  }

  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <ProgressBar value={((idx + (current ? 1 : 0)) / items.length) * 100} tone="jade" />
        <span className="shrink-0 text-sm font-bold text-ink-faint tabular-nums">
          {idx + 1}/{items.length}
        </span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={item.id + idx} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.18 }}>
          <Question item={item} answer={current} onSubmit={submit} onNext={next} last={idx + 1 >= items.length} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const TONE_KEYS = [
  { add: "1", mark: "ā", label: "Thanh 1" },
  { add: "2", mark: "á", label: "Thanh 2" },
  { add: "3", mark: "ǎ", label: "Thanh 3" },
  { add: "4", mark: "à", label: "Thanh 4" },
  { add: "ü", mark: "ü", label: "Chữ ü" },
];

function Question({
  item,
  answer,
  onSubmit,
  onNext,
  last,
}: {
  item: DictationItem;
  answer: Answer | undefined;
  onSubmit: (g: DictationGrade, skipped: boolean) => void;
  onNext: () => void;
  last: boolean;
}) {
  const [value, setValue] = useState("");
  const [playing, setPlaying] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const count = syllablesOf(item.pinyin).length;

  const play = (slow = false) => void speak(item.zh, { rate: slow ? 0.55 : 0.85, onStart: () => setPlaying(true), onEnd: () => setPlaying(false) });

  // Tự đọc khi sang câu mới
  useEffect(() => {
    const t = setTimeout(() => {
      void speak(item.zh, { rate: 0.85, onStart: () => setPlaying(true), onEnd: () => setPlaying(false) });
      inputRef.current?.focus();
    }, 250);
    return () => clearTimeout(t);
  }, [item.zh]);

  useEffect(() => {
    if (answer) nextRef.current?.focus();
  }, [answer]);

  function insert(text: string) {
    const el = inputRef.current;
    if (!el) return setValue((v) => v + text);
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const nextValue = value.slice(0, start) + text + value.slice(end);
    setValue(nextValue);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + text.length, start + text.length);
    });
  }

  const preview = previewPinyin(value);

  return (
    <div className="rounded-[2rem] border border-line bg-card p-5 shadow-card sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold text-ink-soft">Nghe rồi gõ pinyin</p>
        <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", item.kind === "word" ? "bg-indigo-soft text-indigo" : "bg-gold-soft text-gold")}>
          {item.kind === "word" ? "Từ vựng" : "Câu ngắn"} · {count} âm tiết
        </span>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => play()}
          aria-label="Nghe lại"
          className={cn(
            "relative grid size-24 place-items-center rounded-full bg-brand text-white shadow-[0_5px_0_var(--brand-strong)] transition-transform active:translate-y-1 active:shadow-[0_2px_0_var(--brand-strong)]",
          )}
        >
          <Volume2 className="size-10" />
          {playing && <span className="absolute inset-0 animate-ping rounded-full border-4 border-brand opacity-40" />}
        </button>
        <button
          type="button"
          onClick={() => play(true)}
          aria-label="Nghe chậm"
          className="grid size-14 place-items-center rounded-full border border-line bg-card text-2xl transition hover:bg-paper-2 active:scale-95"
        >
          🐢
        </button>
      </div>

      {!answer ? (
        <form
          className="mt-7"
          onSubmit={(e) => {
            e.preventDefault();
            if (value.trim()) onSubmit(gradeDictation(value, item.pinyin), false);
          }}
        >
          <label htmlFor="dictation-input" className="sr-only">
            Pinyin bạn nghe được
          </label>
          <input
            id="dictation-input"
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Ví dụ: ni3 hao3"
            className="h-14 w-full rounded-2xl border-2 border-line bg-paper px-4 text-center text-xl font-semibold tracking-wide outline-none transition placeholder:font-normal placeholder:text-ink-faint focus:border-indigo focus:ring-4 focus:ring-indigo/10"
          />
          <p className="mt-2 min-h-7 text-center text-xl" aria-live="polite">
            {preview ? <Pinyin text={preview} /> : <span className="text-sm text-ink-faint">Gõ số 1–4 sau âm tiết để thêm thanh. Thanh nhẹ không cần số.</span>}
          </p>
          <div className="mt-3 flex justify-center gap-2">
            {TONE_KEYS.map((k) => (
              <button
                key={k.add}
                type="button"
                onClick={() => insert(k.add)}
                aria-label={`Thêm ${k.label}`}
                className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-card text-lg font-bold shadow-[0_2px_0_var(--line)] transition hover:bg-paper-2 active:translate-y-0.5 active:shadow-none"
              >
                <span className="leading-none">{k.mark}</span>
                {k.add !== "ü" && <span className="-mt-1 text-[0.6rem] font-semibold text-ink-faint">{k.add}</span>}
              </button>
            ))}
          </div>
          <div className="mt-7 grid grid-cols-[auto_1fr] gap-3">
            <Button variant="ghost" size="lg" onClick={() => onSubmit(gradeDictation("", item.pinyin), true)}>
              Không nghe ra
            </Button>
            <Button type="submit" size="lg" disabled={!value.trim()}>
              Kiểm tra
            </Button>
          </div>
        </form>
      ) : (
        <Feedback answer={answer} nextRef={nextRef} onNext={onNext} last={last} />
      )}
    </div>
  );
}

const VERDICT = {
  correct: { title: "Chính xác!", cls: "border-jade/30 bg-jade-soft text-jade" },
  tone: { title: "Đúng âm, sai thanh", cls: "border-gold/30 bg-gold-soft text-gold" },
  wrong: { title: "Chưa đúng", cls: "border-brand/30 bg-brand-soft text-brand" },
} as const;

function Feedback({ answer, nextRef, onNext, last }: { answer: Answer; nextRef: React.RefObject<HTMLButtonElement | null>; onNext: () => void; last: boolean }) {
  const { item, grade, skipped } = answer;
  const v = VERDICT[grade.verdict];
  const note = skipped
    ? "Không sao, nghe lại vài lần rồi tự đọc theo nhé."
    : grade.verdict === "tone" && grade.noTones
      ? "Bạn nghe đúng âm rồi! Nhớ gõ thêm số thanh (1–4) sau mỗi âm tiết."
      : grade.verdict === "tone"
        ? "Âm tiết màu vàng sai thanh. Bấm nghe lại và chú ý giọng lên hay xuống."
        : grade.verdict === "wrong"
          ? grade.extra > 0
            ? `Bạn gõ thừa ${grade.extra} âm tiết. So sánh từng âm bên dưới.`
            : "So sánh từng âm tiết bên dưới."
          : null;

  return (
    <div className="mt-7" aria-live="polite">
      <div className={cn("rounded-2xl border p-4", v.cls)}>
        <p className="font-extrabold">{skipped ? "Đáp án" : v.title}</p>
        {note && <p className="mt-0.5 text-sm text-ink-soft">{note}</p>}
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="So sánh từng âm tiết">
          {grade.syllables.map((s, i) => (
            <li
              key={i}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-center",
                s.status === "ok" ? "border-jade/30 bg-card" : s.status === "tone" ? "border-gold bg-card" : "border-brand bg-card",
              )}
            >
              <Pinyin text={s.expected} className="block text-lg font-bold" />
              {!skipped && s.status !== "ok" && (
                <span className={cn("block text-xs font-semibold", s.status === "tone" ? "text-gold" : "text-brand")}>
                  {s.got ? `bạn gõ: ${s.got}` : "thiếu"}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-paper-2 p-4">
        <SpeakButton text={item.zh} />
        <div className="min-w-0 flex-1">
          <Hanzi className="text-2xl">{item.zh}</Hanzi>
          <p className="text-sm">
            <Pinyin text={item.pinyin} /> <span className="text-ink-soft">· {item.vi}</span>
          </p>
          {item.hanViet && <p className="text-xs text-ink-faint">Hán Việt: {item.hanViet}</p>}
        </div>
      </div>

      <Button ref={nextRef} size="lg" className="mt-6 w-full" onClick={onNext} variant={grade.verdict === "correct" ? "jade" : "primary"}>
        {last ? "Xem kết quả" : "Tiếp tục"} <ArrowRight />
      </Button>
    </div>
  );
}

function Result({ answers, saved, onAgain }: { answers: Answer[]; saved: { xp: number; requeued: number } | null; onAgain: () => void }) {
  const correct = answers.filter((a) => a.grade.verdict === "correct").length;
  const toneOnly = answers.filter((a) => a.grade.verdict === "tone").length;
  const score = Math.round((correct / answers.length) * 100);
  const great = score >= 80;
  const misses = answers.filter((a) => a.grade.verdict !== "correct");

  return (
    <div>
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.3, rotate: -25, opacity: 0 }}
          animate={{ scale: 1, rotate: -6, opacity: 1 }}
          transition={{ type: "spring", stiffness: 240, damping: 13 }}
          className={cn("mx-auto grid size-28 place-items-center rounded-[2rem] border-4", great ? "border-jade bg-jade-soft text-jade" : "border-gold bg-gold-soft text-gold")}
        >
          <Hanzi className="text-6xl leading-none font-bold">{great ? "聪" : "听"}</Hanzi>
        </motion.div>
        <p className="mt-3 text-sm text-ink-faint">{great ? "cōng · thông · thính tai lắm!" : "tīng · thính · nghe thêm nhé"}</p>
        <h1 className="mt-3 text-3xl font-extrabold">
          {correct}/{answers.length} câu đúng
        </h1>
        <p className="mt-2 text-ink-soft">
          {toneOnly > 0
            ? `${toneOnly} câu bạn nghe đúng âm nhưng sai thanh. Luyện thêm ở Bảng pinyin để tai quen 4 thanh.`
            : misses.length === 0
              ? "Không sai câu nào. Tai bạn đã rất quen tiếng Trung!"
              : "Xem lại các câu chưa đúng bên dưới."}
          {saved && saved.requeued > 0 && ` ${saved.requeued} từ đã được đưa vào hàng ôn tập hôm nay.`}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <div className="grid place-items-center rounded-3xl border border-line bg-card p-3">
          <ProgressRing value={score} size={68} stroke={7} color={great ? "var(--jade)" : "var(--gold)"}>
            <span className="text-sm font-extrabold">{score}%</span>
          </ProgressRing>
        </div>
        <div className="grid place-items-center rounded-3xl border border-line bg-card p-4 text-center">
          <div>
            <Sparkles className="mx-auto size-5 text-gold" />
            <p className="mt-1 text-2xl font-extrabold tabular-nums">{saved ? `+${saved.xp}` : "…"}</p>
            <p className="text-xs font-semibold text-ink-faint uppercase">XP</p>
          </div>
        </div>
      </div>

      {misses.length > 0 && (
        <div className="mt-8 rounded-3xl border border-line bg-card px-5 py-2">
          <p className="pt-3 text-sm font-extrabold">Nghe lại ({misses.length})</p>
          <ul>
            {misses.map(({ item, grade, skipped }, i) => (
              <li key={item.id + i} className="flex items-start gap-3 border-b border-line py-3 last:border-b-0">
                <SpeakButton text={item.zh} size="sm" />
                <div className="min-w-0 flex-1">
                  <Hanzi className="text-xl">{item.zh}</Hanzi>
                  <p className="text-sm">
                    <Pinyin text={item.pinyin} /> <span className="text-ink-soft">· {item.vi}</span>
                  </p>
                </div>
                <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs font-bold", grade.verdict === "tone" ? "bg-gold-soft text-gold" : "bg-brand-soft text-brand")}>
                  {skipped ? "Bỏ qua" : grade.verdict === "tone" ? "Sai thanh" : "Sai âm"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 grid gap-3">
        <Button size="xl" onClick={onAgain}>
          <RotateCcw /> Nghe chép lượt mới
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <LinkButton href="/on-tap" variant="secondary" size="lg">
            <Layers /> Ôn flashcard
          </LinkButton>
          <LinkButton href="/hoc" variant="secondary" size="lg">
            <Map /> Lộ trình
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
