"use client";

import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, BookOpen, Clock, Headphones, ListChecks, RotateCcw, Sparkles, Volume2, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { EXAM_NUMERAL, EXAMS, MAX_PLAYS, MAX_SCORE, PASS_TOTAL, partResults, scoreExam, type ExamItem, type ExamLevel, type ExamOption, type PartResult } from "@/lib/mock-exam";
import { speak, stopSpeaking } from "@/lib/audio";
import { playFx } from "@/lib/fx";
import { saveOrQueue } from "@/lib/offline";
import { cn } from "@/lib/utils";
import { newMockExam } from "@/server/actions";
import { Button, LinkButton } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/primitives";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { SpeakButton } from "@/components/chinese/speak-button";

type Prev = { best: number | null; attempts: number };
type Finished = { items: ExamItem[]; answers: Record<string, string>; seconds: number };

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Gợi ý ôn theo phần làm yếu */
const PRACTICE_LINK: Record<string, { href: string; label: string }> = {
  L1: { href: "/nghe-chep", label: "Luyện nghe chép" },
  L2: { href: "/nghe-chep", label: "Luyện nghe chép" },
  L3: { href: "/hoc", label: "Nghe lại phần Hội thoại trong bài" },
  R1: { href: "/on-tap", label: "Ôn flashcard" },
  R2: { href: "/hoc", label: "Đọc lại phần Hội thoại trong bài" },
  R3: { href: "/luyen-tap", label: "Luyện tập nhanh" },
};

export function MockExamPlayer({ level, initialItems, prev }: { level: ExamLevel; initialItems: ExamItem[]; prev: Prev }) {
  const spec = EXAMS[level];
  const [phase, setPhase] = useState<"intro" | "exam" | "result">("intro");
  const [items, setItems] = useState(initialItems);
  const [attempt, setAttempt] = useState(0);
  const [finished, setFinished] = useState<Finished | null>(null);
  const [saved, setSaved] = useState<{ xp: number; best: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function finish(f: Finished) {
    stopSpeaking();
    setFinished(f);
    setPhase("result");
    window.scrollTo({ top: 0 });
    const parts = partResults(level, f.items, f.answers);
    const lc = parts.filter((p) => p.part.section === "listening").reduce((n, p) => n + p.correct, 0);
    const rc = parts.filter((p) => p.part.section === "reading").reduce((n, p) => n + p.correct, 0);
    const score = scoreExam(level, lc, rc);
    playFx(score.passed ? "complete" : "wrong");
    const wrongWords = f.items.filter((i) => i.wordId && f.answers[i.id] !== i.answerId).map((i) => i.wordId!);
    startTransition(async () => {
      const res = await saveOrQueue("saveMockExam", level, lc, rc, f.seconds, wrongWords);
      if (res.ok) setSaved({ xp: res.xp, best: res.best });
      else if (res.reason === "queued") setSaved({ xp: Math.round(score.total / 10), best: Math.max(prev.best ?? 0, score.total) });
    });
  }

  function retry() {
    setError(null);
    startTransition(async () => {
      const res = await newMockExam(level).catch(() => null);
      if (!res?.ok) {
        setError("Chưa tạo được đề mới. Kiểm tra kết nối mạng rồi thử lại.");
        return;
      }
      setItems(res.items);
      setAttempt((a) => a + 1);
      setFinished(null);
      setSaved(null);
      setPhase("exam");
    });
  }

  const listeningCount = spec.parts.filter((p) => p.section === "listening").reduce((n, p) => n + p.count, 0);
  const readingCount = spec.parts.filter((p) => p.section === "reading").reduce((n, p) => n + p.count, 0);

  return (
    <div className="min-h-dvh">
      {phase !== "exam" && (
        <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
            <Link href="/thi-thu" className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-paper-2 hover:text-ink" aria-label="Về trang Thi thử">
              <X className="size-5" />
            </Link>
            <p className="min-w-0 flex-1 truncate text-sm font-bold">{spec.title}</p>
          </div>
        </header>
      )}

      {phase === "intro" && (
        <main className="mx-auto max-w-xl px-4 pt-6 pb-24 text-center sm:px-6 sm:pt-10">
          <div className="mx-auto grid size-28 -rotate-6 place-items-center rounded-[2rem] border-4 border-indigo bg-card">
            <Hanzi className="text-5xl leading-none font-bold text-indigo">{EXAM_NUMERAL[level]}级</Hanzi>
          </div>
          <p className="mt-6 text-sm font-bold tracking-wide text-indigo uppercase">Thi thử</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{spec.title.replace("Thi thử ", "")}</h1>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              [String(listeningCount + readingCount), "câu hỏi"],
              [String(spec.minutes), "phút"],
              [`${PASS_TOTAL}/${MAX_SCORE}`, "để đạt"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-3xl border border-line bg-card p-4">
                <p className="text-2xl font-extrabold">{v}</p>
                <p className="text-xs font-semibold text-ink-faint uppercase">{l}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
            <SectionCard icon={<Headphones className="size-5" />} title={`Nghe · ${listeningCount} câu`} parts={spec.parts.filter((p) => p.section === "listening")} />
            <SectionCard icon={<BookOpen className="size-5" />} title={`Đọc · ${readingCount} câu`} parts={spec.parts.filter((p) => p.section === "reading")} />
          </div>

          <ul className="mt-4 space-y-2 rounded-3xl border border-line bg-card p-5 text-left text-sm text-ink-soft">
            <li className="flex gap-2">
              <Volume2 className="mt-0.5 size-4 shrink-0 text-indigo" /> Mỗi câu nghe được phát tối đa {MAX_PLAYS} lần, như đề thật. Nên dùng tai nghe.
            </li>
            <li className="flex gap-2">
              <Clock className="mt-0.5 size-4 shrink-0 text-indigo" /> Hết {spec.minutes} phút bài tự nộp. Phần Nghe làm lần lượt; phần Đọc được quay lại sửa đáp án.
            </li>
            <li className="flex gap-2">
              <ListChecks className="mt-0.5 size-4 shrink-0 text-indigo" /> Mỗi phần tính trên 100 điểm, tổng {MAX_SCORE}. Đạt từ {PASS_TOTAL} điểm, giống cách chấm đề HSK thật.
            </li>
          </ul>

          {prev.attempts > 0 && (
            <p className="mt-5 text-sm text-ink-soft">
              Điểm cao nhất của bạn: <b className={(prev.best ?? 0) >= PASS_TOTAL ? "text-jade" : "text-ink"}>{prev.best}/{MAX_SCORE}</b> · {prev.attempts} lần thi
            </p>
          )}
          <Button size="xl" className="mt-8 w-full sm:w-auto" onClick={() => setPhase("exam")}>
            Bắt đầu làm bài <ArrowRight />
          </Button>
        </main>
      )}

      {phase === "exam" && <Exam key={attempt} level={level} items={items} onFinish={finish} />}

      {phase === "result" && finished && (
        <Result level={level} finished={finished} saved={saved} saving={pending} error={error} onRetry={retry} />
      )}
    </div>
  );
}

function SectionCard({ icon, title, parts }: { icon: React.ReactNode; title: string; parts: { id: string; instruction: string; count: number }[] }) {
  return (
    <div className="rounded-3xl border border-line bg-card p-5">
      <p className="flex items-center gap-2 font-extrabold">
        <span className="text-indigo">{icon}</span> {title}
      </p>
      <ol className="mt-3 space-y-1.5 text-sm text-ink-soft">
        {parts.map((p) => (
          <li key={p.id} className="flex justify-between gap-3">
            <span>{p.instruction}</span>
            <span className="shrink-0 font-semibold text-ink-faint tabular-nums">{p.count}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------------------------- Làm bài ---------------------------------- */

function Exam({ level, items, onFinish }: { level: ExamLevel; items: ExamItem[]; onFinish: (f: Finished) => void }) {
  const spec = EXAMS[level];
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [left, setLeft] = useState(spec.minutes * 60);
  const [confirming, setConfirming] = useState(false);
  const startRef = useRef(0);
  const doneRef = useRef(false);

  const item = items[index];
  const firstReading = items.findIndex((i) => i.section === "reading");
  const inReading = item.section === "reading";
  const part = spec.parts.find((p) => p.id === item.part)!;
  const sectionItems = items.filter((i) => i.section === item.section);
  const posInSection = sectionItems.indexOf(item) + 1;

  const submit = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onFinish({ items, answers, seconds: Math.round((Date.now() - startRef.current) / 1000) });
  }, [items, answers, onFinish]);

  // Giữ hàm nộp bài mới nhất cho đồng hồ
  const submitRef = useRef(submit);
  useEffect(() => {
    submitRef.current = submit;
  });

  // Đồng hồ đếm ngược: hết giờ thì tự nộp
  useEffect(() => {
    startRef.current = Date.now();
    const total = spec.minutes * 60;
    const t = setInterval(() => {
      const remain = Math.max(0, total - Math.floor((Date.now() - startRef.current) / 1000));
      setLeft(remain);
      if (remain === 0) {
        clearInterval(t);
        submitRef.current();
      }
    }, 1000);
    return () => clearInterval(t);
  }, [spec.minutes]);

  // Câu nghe: đếm lượt nghe trong ref (phát âm là việc phụ, không đặt trong hàm cập nhật state)
  const playsRef = useRef<Record<string, number>>({});
  const play = useCallback((it: ExamItem) => {
    const n = playsRef.current[it.id] ?? 0;
    if (!it.audio || n >= MAX_PLAYS) return;
    playsRef.current = { ...playsRef.current, [it.id]: n + 1 };
    setPlays(playsRef.current);
    void speak(it.audio, { rate: 0.85 });
  }, []);
  // Tự phát lần đầu khi sang câu nghe mới
  useEffect(() => {
    if (item.section !== "listening" || (playsRef.current[item.id] ?? 0) > 0) return;
    const t = setTimeout(() => play(item), 400);
    return () => clearTimeout(t);
  }, [item, play]);

  const answered = Object.keys(answers).length;
  const isLast = index === items.length - 1;
  const chosen = answers[item.id];

  const goNext = useCallback(() => {
    stopSpeaking();
    if (isLast) setConfirming(true);
    else setIndex((i) => i + 1);
  }, [isLast]);

  // Phím tắt: 1–4 chọn, Enter sang câu, ← quay lại (phần Đọc)
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (confirming) return;
      if (/^[1-4]$/.test(e.key)) {
        const opt = item.options[Number(e.key) - 1];
        if (opt) setAnswers((a) => ({ ...a, [item.id]: opt.id }));
      } else if (e.key === "Enter" && (chosen || inReading)) {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" && inReading && index > firstReading) setIndex((i) => i - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, chosen, inReading, index, firstReading, goNext, confirming]);

  const playsUsed = plays[item.id] ?? 0;
  const unanswered = items.length - answered;

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/thi-thu" className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-paper-2 hover:text-ink" aria-label="Thoát (không lưu bài)">
            <X className="size-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">
              {inReading ? "Phần Đọc" : "Phần Nghe"} · câu {posInSection}/{sectionItems.length}
            </p>
            <ProgressBar value={((index + 1) / items.length) * 100} tone="jade" className="mt-1 h-1.5" />
          </div>
          <span
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-sm font-bold tabular-nums",
              left <= 60 ? "bg-brand-soft text-brand" : left <= 300 ? "bg-gold-soft text-gold" : "bg-paper-2",
            )}
            aria-label={`Còn ${fmt(left)}`}
          >
            <Clock className="size-4" /> {fmt(left)}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pt-6 pb-32 sm:px-6 sm:pt-8">
        {index === firstReading && (
          <p className="mb-4 rounded-2xl bg-indigo-soft px-4 py-2.5 text-sm font-semibold text-indigo">Hết phần Nghe. Bắt đầu phần Đọc: từ đây bạn có thể quay lại sửa đáp án.</p>
        )}
        <motion.div key={item.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }} className="rounded-[2rem] border border-line bg-card p-5 shadow-card sm:p-7">
          <p className="text-xs font-bold tracking-wide text-ink-faint uppercase">
            Câu {index + 1} · {part.title}
          </p>
          <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">{part.instruction}</h2>

          {item.section === "listening" ? (
            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={() => play(item)}
                disabled={playsUsed >= MAX_PLAYS}
                className="grid size-20 shrink-0 place-items-center rounded-2xl bg-brand text-white shadow-[0_4px_0_var(--brand-strong)] transition active:translate-y-0.5 disabled:bg-paper-2 disabled:text-ink-faint disabled:shadow-none"
                aria-label="Nghe lại"
              >
                <Volume2 className="size-9" />
              </button>
              <p className="text-sm text-ink-soft">
                Đã nghe {playsUsed}/{MAX_PLAYS} lần.
                {playsUsed < MAX_PLAYS ? " Bấm loa để nghe lại." : " Hết lượt nghe."}
              </p>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl bg-paper-2 px-4 py-4">
              <Hanzi className={cn("block leading-snug", item.part === "R1" ? "text-5xl" : "text-3xl sm:text-4xl")}>{item.zh}</Hanzi>
              {item.pinyin && <Pinyin text={item.pinyin} className="mt-1 block text-base" />}
            </div>
          )}

          <div className={cn("mt-6 grid gap-3", item.options.some((o) => o.zh && [...o.zh].length > 4) ? "" : "sm:grid-cols-2")}>
            {item.options.map((o, i) => (
              <OptionButton key={o.id} option={o} n={i + 1} selected={chosen === o.id} onSelect={() => setAnswers((a) => ({ ...a, [item.id]: o.id }))} />
            ))}
          </div>
        </motion.div>

        {inReading && (
          <div className="mt-6 rounded-3xl border border-line bg-card p-4">
            <p className="mb-3 text-xs font-bold tracking-wide text-ink-faint uppercase">Phần Đọc · bấm số để chuyển câu</p>
            <div className="flex flex-wrap gap-1.5">
              {items.slice(firstReading).map((it, k) => {
                const idx = firstReading + k;
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => setIndex(idx)}
                    className={cn(
                      "grid size-9 place-items-center rounded-lg border text-sm font-bold tabular-nums",
                      idx === index ? "border-brand bg-brand text-white" : answers[it.id] ? "border-jade/40 bg-jade-soft text-jade" : "border-line text-ink-faint hover:border-line-strong",
                    )}
                    aria-label={`Câu ${idx + 1}${answers[it.id] ? ", đã trả lời" : ""}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
          {inReading && index > firstReading ? (
            <Button variant="secondary" size="lg" onClick={() => setIndex((i) => i - 1)} aria-label="Câu trước">
              <ArrowLeft />
            </Button>
          ) : null}
          <p className="flex-1 text-sm text-ink-faint">
            Đã làm {answered}/{items.length}
          </p>
          {inReading && !isLast && (
            <Button variant="secondary" size="lg" onClick={() => setConfirming(true)}>
              Nộp bài
            </Button>
          )}
          <Button size="lg" onClick={goNext} disabled={!chosen && !inReading} className="min-w-32">
            {isLast ? "Nộp bài" : item.section === "listening" && !chosen ? "Chọn đáp án" : "Câu tiếp"} {!isLast && <ArrowRight />}
          </Button>
        </div>
      </div>

      {confirming && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 px-4" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <div className="w-full max-w-sm rounded-3xl bg-card p-6 text-center shadow-xl">
            <p id="confirm-title" className="text-lg font-extrabold">
              Nộp bài?
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              {unanswered > 0 ? `Còn ${unanswered} câu chưa trả lời, các câu này tính là sai.` : "Bạn đã trả lời tất cả các câu."} Thời gian còn lại: {fmt(left)}.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Button variant="secondary" onClick={() => setConfirming(false)} autoFocus>
                Làm tiếp
              </Button>
              <Button onClick={submit}>Nộp bài</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OptionButton({ option, n, selected, onSelect, state }: { option: ExamOption; n: number; selected: boolean; onSelect?: () => void; state?: "right" | "wrong" | "dim" }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      disabled={!onSelect}
      className={cn(
        "flex items-start gap-3 rounded-2xl border-2 bg-card px-4 py-3 text-left font-semibold transition-all",
        !state && (selected ? "border-brand bg-brand-soft shadow-[0_3px_0_var(--brand)]" : "border-line shadow-[0_3px_0_var(--line)] hover:border-line-strong"),
        state === "right" && "border-jade bg-jade-soft",
        state === "wrong" && "border-brand bg-brand-soft",
        state === "dim" && "border-line opacity-60",
      )}
    >
      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border border-line text-xs font-bold text-ink-faint">{String.fromCharCode(64 + n)}</span>
      {option.zh ? (
        <span className="min-w-0">
          <Hanzi className="block text-2xl leading-snug">{option.zh}</Hanzi>
          {option.pinyin && <Pinyin text={option.pinyin} className="block text-sm" />}
        </span>
      ) : (
        <span className="pt-0.5">{option.vi}</span>
      )}
    </button>
  );
}

/* ---------------------------------- Kết quả ---------------------------------- */

function Result({
  level,
  finished,
  saved,
  saving,
  error,
  onRetry,
}: {
  level: ExamLevel;
  finished: Finished;
  saved: { xp: number; best: number } | null;
  saving: boolean;
  error: string | null;
  onRetry: () => void;
}) {
  const parts = partResults(level, finished.items, finished.answers);
  const correctOf = (section: "listening" | "reading") => parts.filter((p) => p.part.section === section).reduce((n, p) => n + p.correct, 0);
  const score = scoreExam(level, correctOf("listening"), correctOf("reading"));
  const weak = [...parts].filter((p) => p.total > 0 && p.correct / p.total < 0.6).sort((a, b) => a.correct / a.total - b.correct / b.total);
  const mistakes = finished.items.filter((i) => finished.answers[i.id] !== i.answerId);
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? mistakes : mistakes.slice(0, 8);

  return (
    <main className="mx-auto max-w-2xl px-4 pt-6 pb-24 sm:px-6 sm:pt-10">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.3, rotate: -25, opacity: 0 }}
          animate={{ scale: 1, rotate: -8, opacity: 1 }}
          transition={{ type: "spring", stiffness: 240, damping: 13 }}
          className={cn("mx-auto grid size-36 place-items-center rounded-[2rem] border-4", score.passed ? "border-jade bg-jade-soft text-jade" : "border-gold bg-gold-soft text-gold")}
        >
          <Hanzi className="text-6xl leading-none font-bold">{score.passed ? "合格" : "加油"}</Hanzi>
        </motion.div>
        <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">{score.passed ? "Bạn đã đạt đề thi thử!" : "Chưa đạt, cố lên!"}</h1>
        <p className="mt-2 text-ink-soft">
          {score.passed
            ? `Với điểm này, nhiều khả năng bạn đỗ ${EXAMS[level].title.replace("Thi thử ", "")} thật.`
            : `Cần ${PASS_TOTAL}/${MAX_SCORE} điểm để đạt. Xem các phần còn yếu bên dưới.`}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-3">
        <ScoreTile label="Tổng" value={`${score.total}`} sub={`/${MAX_SCORE}`} strong tone={score.passed ? "jade" : "gold"} />
        <ScoreTile label="Nghe" value={`${score.listening}`} sub="/100" />
        <ScoreTile label="Đọc" value={`${score.reading}`} sub="/100" />
      </div>
      <p className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-ink-soft">
        <span className="flex items-center gap-1">
          <Clock className="size-4" /> {fmt(finished.seconds)}
        </span>
        <span className="flex items-center gap-1">
          <Sparkles className="size-4 text-gold" /> {saved ? `+${saved.xp} XP` : saving ? "Đang lưu…" : "–"}
        </span>
        {saved && saved.best > score.total && <span>Cao nhất: {saved.best}</span>}
        {saved && saved.best === score.total && score.total > 0 && <span className="font-semibold text-jade">Điểm cao nhất của bạn!</span>}
      </p>

      <div className="mt-8 rounded-3xl border border-line bg-card p-5">
        <p className="text-sm font-extrabold">Kết quả từng phần</p>
        <ul className="mt-3 space-y-3">
          {parts.map((p) => (
            <PartRow key={p.part.id} p={p} />
          ))}
        </ul>
        {weak.length > 0 && (
          <div className="mt-5 rounded-2xl bg-paper-2 p-4 text-sm">
            <p className="font-bold">Nên ôn thêm</p>
            <ul className="mt-2 space-y-1.5">
              {weak.slice(0, 3).map((p) => (
                <li key={p.part.id}>
                  <span className="text-ink-soft">{p.part.title}:</span>{" "}
                  <Link href={PRACTICE_LINK[p.part.id].href} className="font-semibold text-brand hover:underline">
                    {PRACTICE_LINK[p.part.id].label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {mistakes.some((m) => m.wordId) && <p className="mt-4 text-xs text-ink-faint">Các từ trả lời sai đã được đưa vào hàng Ôn tập.</p>}
      </div>

      {mistakes.length > 0 && (
        <div className="mt-6 rounded-3xl border border-line bg-card px-5 py-2">
          <p className="pt-3 text-sm font-extrabold">Đáp án các câu sai ({mistakes.length})</p>
          <ul>
            {shown.map((it) => (
              <MistakeRow key={it.id} item={it} chosen={finished.answers[it.id]} index={finished.items.indexOf(it) + 1} />
            ))}
          </ul>
          {mistakes.length > shown.length && (
            <button type="button" onClick={() => setShowAll(true)} className="w-full py-3 text-sm font-semibold text-brand hover:underline">
              Xem thêm {mistakes.length - shown.length} câu
            </button>
          )}
        </div>
      )}

      {error && <p className="mt-6 rounded-2xl bg-brand-soft px-4 py-3 text-sm font-semibold text-brand">{error}</p>}
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Button size="xl" onClick={onRetry} disabled={saving}>
          <RotateCcw /> Làm đề khác
        </Button>
        <LinkButton href="/thi-thu" size="xl" variant="secondary">
          Về trang Thi thử
        </LinkButton>
      </div>
    </main>
  );
}

function ScoreTile({ label, value, sub, strong, tone }: { label: string; value: string; sub: string; strong?: boolean; tone?: "jade" | "gold" }) {
  return (
    <div className={cn("rounded-3xl border bg-card p-4 text-center", strong ? (tone === "jade" ? "border-jade/40" : "border-gold/40") : "border-line")}>
      <p className="text-xs font-semibold text-ink-faint uppercase">{label}</p>
      <p className={cn("mt-1 text-3xl font-extrabold tabular-nums", strong && (tone === "jade" ? "text-jade" : "text-gold"))}>
        {value}
        <span className="text-base font-bold text-ink-faint">{sub}</span>
      </p>
    </div>
  );
}

function PartRow({ p }: { p: PartResult }) {
  const pct = p.total ? (p.correct / p.total) * 100 : 0;
  return (
    <li>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="flex items-center gap-2">
          {p.part.section === "listening" ? <Headphones className="size-4 text-indigo" /> : <BookOpen className="size-4 text-indigo" />}
          {p.part.instruction}
        </span>
        <span className="shrink-0 font-bold tabular-nums">
          {p.correct}/{p.total}
        </span>
      </div>
      <ProgressBar value={pct} tone={pct >= 80 ? "jade" : pct >= 60 ? "gold" : "brand"} className="mt-1.5 h-2" />
    </li>
  );
}

function MistakeRow({ item, chosen, index }: { item: ExamItem; chosen: string | undefined; index: number }) {
  const picked = item.options.find((o) => o.id === chosen);
  const right = item.options.find((o) => o.id === item.answerId)!;
  const label = (o: ExamOption) => o.zh ?? o.vi;
  return (
    <li className="flex items-start gap-3 border-b border-line py-3 last:border-b-0">
      <SpeakButton text={item.reveal.zh} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-ink-faint">Câu {index}</p>
        <Hanzi className="text-xl">{item.reveal.zh}</Hanzi>
        <p className="text-sm">
          {item.reveal.pinyin && <Pinyin text={item.reveal.pinyin} />} {item.reveal.vi && <span className="text-ink-soft">· {item.reveal.vi}</span>}
        </p>
        <p className="mt-1 text-sm">
          <span className="text-jade">Đáp án: {label(right)}</span>
          {picked ? <span className="text-brand"> · Bạn chọn: {label(picked)}</span> : <span className="text-ink-faint"> · Bạn chưa trả lời</span>}
        </p>
      </div>
    </li>
  );
}
