"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Volume2, XCircle } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { QuizQuestion } from "@/lib/quiz";
import { speak } from "@/lib/audio";
import { playFx } from "@/lib/fx";
import { shuffle } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/primitives";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { ToneContour } from "@/components/chinese/tone-contour";

export type QuizResult = { score: number; correct: number; total: number; mistakes: QuizQuestion[] };

/**
 * Làm bài trắc nghiệm.
 * exam = chế độ thi: không báo đúng/sai từng câu, chấm điểm khi nộp bài.
 */
export function QuizRunner({ questions, onFinish, exam = false }: { questions: QuizQuestion[]; onFinish: (r: QuizResult) => void; exam?: boolean }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [arranged, setArranged] = useState<number[]>([]);
  const [checked, setChecked] = useState<null | boolean>(null);
  const [correct, setCorrect] = useState(0);
  const [mistakes, setMistakes] = useState<QuizQuestion[]>([]);

  const q = questions[index];
  const bank = useMemo(() => (q?.kind === "arrange" ? shuffle(q.tokens.map((t, i) => ({ t, i }))) : []), [q]);

  // Tự phát âm câu hỏi nghe
  useEffect(() => {
    if (q?.kind === "choice" && q.audio && q.audioOnly) {
      const t = setTimeout(() => void speak(q.audio!), 250);
      return () => clearTimeout(t);
    }
  }, [q]);

  const canCheck = q?.kind === "choice" ? selected !== null : arranged.length === (q?.kind === "arrange" ? q.tokens.length : 0);

  const check = useCallback(() => {
    if (!q || checked !== null || !canCheck) return;
    const ok = q.kind === "choice" ? selected === q.answerId : arranged.map((i) => q.tokens[i]).join("") === q.tokens.join("");
    setChecked(ok);
    playFx(ok ? "correct" : "wrong");
    if (ok) setCorrect((c) => c + 1);
    else setMistakes((m) => [...m, q]);
    const say = q.kind === "choice" ? q.reveal?.zh ?? q.audio : q.tokens.join("");
    if (say) setTimeout(() => void speak(say), 200);
  }, [q, checked, canCheck, selected, arranged]);

  const next = useCallback(() => {
    if (index + 1 >= questions.length) {
      const total = questions.length;
      onFinish({ score: Math.round((correct / total) * 100), correct, total, mistakes });
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setArranged([]);
    setChecked(null);
  }, [index, questions.length, correct, mistakes, onFinish]);

  /** Chế độ thi: ghi nhận đáp án rồi sang câu mới ngay */
  const submitExam = useCallback(() => {
    if (!q || !canCheck) return;
    const ok = q.kind === "choice" ? selected === q.answerId : arranged.map((i) => q.tokens[i]).join("") === q.tokens.join("");
    const nextCorrect = correct + (ok ? 1 : 0);
    const nextMistakes = ok ? mistakes : [...mistakes, q];
    if (index + 1 >= questions.length) {
      const total = questions.length;
      onFinish({ score: Math.round((nextCorrect / total) * 100), correct: nextCorrect, total, mistakes: nextMistakes });
      return;
    }
    setCorrect(nextCorrect);
    setMistakes(nextMistakes);
    setIndex((i) => i + 1);
    setSelected(null);
    setArranged([]);
  }, [q, canCheck, selected, arranged, correct, mistakes, index, questions.length, onFinish]);

  // Phím tắt: 1-4 chọn, Enter kiểm tra / tiếp tục
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Enter") {
        e.preventDefault();
        if (exam) submitExam();
        else if (checked === null) check();
        else next();
      } else if (q?.kind === "choice" && checked === null && /^[1-9]$/.test(e.key)) {
        const opt = q.options[Number(e.key) - 1];
        if (opt) setSelected(opt.id);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [q, checked, check, next, exam, submitExam]);

  if (!q) return null;

  return (
    <div className="flex min-h-[60vh] flex-col">
      <div className="mb-6 flex items-center gap-3">
        <ProgressBar value={(index / questions.length) * 100} tone="jade" className="h-3" />
        <span className="shrink-0 text-sm font-bold text-ink-faint tabular-nums">
          {index + 1}/{questions.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22 }}
          className="flex-1"
        >
          <h3 className="text-xl font-extrabold sm:text-2xl">{q.instruction}</h3>

          {q.kind === "choice" ? (
            <ChoiceQuestion q={q} selected={selected} checked={checked} onSelect={(id) => checked === null && setSelected(id)} />
          ) : (
            <ArrangeQuestion
              q={q}
              bank={bank}
              arranged={arranged}
              checked={checked}
              onAdd={(i) => checked === null && setArranged((a) => [...a, i])}
              onRemove={(i) => checked === null && setArranged((a) => a.filter((x) => x !== i))}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Thanh phản hồi */}
      <div
        className={cn(
          "sticky bottom-0 -mx-4 mt-8 border-t px-4 py-4 transition-colors sm:-mx-6 sm:rounded-b-3xl sm:px-6",
          checked === null && "border-line bg-paper/90 backdrop-blur",
          checked === true && "border-jade/30 bg-jade-soft",
          checked === false && "border-brand/30 bg-brand-soft",
        )}
      >
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-h-10">
            {exam && <p className="pt-2 text-sm font-semibold text-ink-faint">Chế độ kiểm tra: đáp án và điểm hiện khi nộp bài</p>}
            {checked === true && (
              <p className="flex items-center gap-2 text-lg font-extrabold text-jade">
                <CheckCircle2 className="size-6" /> Chính xác!
              </p>
            )}
            {checked === false && (
              <div className="text-brand">
                <p className="flex items-center gap-2 text-lg font-extrabold">
                  <XCircle className="size-6" /> Chưa đúng
                </p>
                <p className="mt-0.5 text-sm font-semibold">
                  Đáp án:{" "}
                  {q.kind === "choice" ? (
                    <>
                      {q.reveal?.zh && <Hanzi className="text-base">{q.reveal.zh} </Hanzi>}
                      {q.reveal?.pinyin && <Pinyin text={q.reveal.pinyin} />} {q.reveal?.vi && `– ${q.reveal.vi}`}
                    </>
                  ) : (
                    <>
                      <Hanzi className="text-base">{q.tokens.join("")}</Hanzi> · <Pinyin text={q.pinyin} />
                    </>
                  )}
                </p>
              </div>
            )}
          </div>
          {exam ? (
            <Button size="lg" onClick={submitExam} disabled={!canCheck} className="sm:min-w-40">
              {index + 1 >= questions.length ? "Nộp bài" : "Câu tiếp →"}
            </Button>
          ) : checked === null ? (
            <Button size="lg" onClick={check} disabled={!canCheck} className="sm:min-w-40">
              Kiểm tra
            </Button>
          ) : (
            <Button size="lg" variant={checked ? "jade" : "primary"} onClick={next} className="sm:min-w-40" autoFocus>
              Tiếp tục
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function ChoiceQuestion({
  q,
  selected,
  checked,
  onSelect,
}: {
  q: Extract<QuizQuestion, { kind: "choice" }>;
  selected: string | null;
  checked: boolean | null;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="mt-6">
      {(q.zh || q.vi || q.audioOnly) && (
        <div className="mb-6 flex items-center gap-4">
          {q.audio && (
            <button
              type="button"
              onClick={() => void speak(q.audio!)}
              className={cn(
                "grid shrink-0 place-items-center rounded-2xl bg-brand text-white shadow-[0_4px_0_var(--brand-strong)] transition active:translate-y-0.5",
                q.audioOnly ? "size-24" : "size-14",
              )}
              aria-label="Nghe lại"
            >
              <Volume2 className={q.audioOnly ? "size-10" : "size-6"} />
            </button>
          )}
          {!q.audioOnly && (
            <div>
              {q.zh && <Hanzi className="block text-5xl leading-tight sm:text-6xl">{q.zh}</Hanzi>}
              {q.pinyin && <Pinyin text={q.pinyin} className="text-lg" />}
              {q.vi && !q.zh && <p className="text-2xl font-bold">“{q.vi}”</p>}
              {q.vi && q.zh && <p className="text-ink-soft">{q.vi}</p>}
            </div>
          )}
          {q.audioOnly && <p className="text-ink-soft">Bấm loa để nghe lại. Có thể nghe bao nhiêu lần tuỳ thích.</p>}
        </div>
      )}
      <div className={cn("grid gap-3", q.layout === "tones" ? "grid-cols-2 sm:grid-cols-4" : "sm:grid-cols-2")}>
        {q.options.map((o, i) => {
          const isSel = selected === o.id;
          const isAns = o.id === q.answerId;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={isSel}
              onClick={() => onSelect(o.id)}
              className={cn(
                "group relative flex items-center gap-3 rounded-2xl border-2 bg-card px-4 py-3.5 text-left font-semibold transition-all",
                checked === null && (isSel ? "border-brand bg-brand-soft shadow-[0_3px_0_var(--brand)]" : "border-line shadow-[0_3px_0_var(--line)] hover:border-line-strong"),
                checked !== null && isAns && "border-jade bg-jade-soft shadow-[0_3px_0_var(--jade)]",
                checked === false && isSel && !isAns && "animate-shake border-brand bg-brand-soft",
                checked !== null && !isAns && !isSel && "opacity-50",
                q.layout === "tones" && "flex-col py-4 text-center",
              )}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-line text-xs font-bold text-ink-faint">{i + 1}</span>
              {o.tone ? (
                <>
                  <ToneContour tone={o.tone} className="h-12 w-20" />
                  <span className={`tone-${o.tone} font-bold`}>{o.text}</span>
                </>
              ) : o.kai ? (
                <Hanzi className="text-3xl">{o.text}</Hanzi>
              ) : o.pinyin ? (
                <Pinyin text={o.text} className="text-lg" />
              ) : (
                <span>{o.text}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ArrangeQuestion({
  q,
  bank,
  arranged,
  checked,
  onAdd,
  onRemove,
}: {
  q: Extract<QuizQuestion, { kind: "arrange" }>;
  bank: { t: string; i: number }[];
  arranged: number[];
  checked: boolean | null;
  onAdd: (i: number) => void;
  onRemove: (i: number) => void;
}) {
  return (
    <div className="mt-6">
      <p className="mb-5 rounded-2xl border border-line bg-card px-4 py-3 text-lg font-semibold">“{q.vi}”</p>
      <div
        className={cn(
          "flex min-h-20 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-3",
          checked === true ? "border-jade bg-jade-soft" : checked === false ? "border-brand bg-brand-soft" : "border-line-strong",
        )}
      >
        {arranged.length === 0 && <span className="px-2 text-sm text-ink-faint">Chạm vào các mảnh bên dưới theo đúng thứ tự…</span>}
        {arranged.map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => onRemove(i)}
            className="animate-pop rounded-xl border-2 border-line bg-card px-3.5 py-2 font-kai text-2xl shadow-[0_3px_0_var(--line)]"
          >
            {q.tokens[i]}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {bank.map(({ t, i }) => {
          const used = arranged.includes(i);
          return (
            <button
              key={i}
              type="button"
              disabled={used}
              onClick={() => onAdd(i)}
              className={cn(
                "rounded-xl border-2 px-3.5 py-2 font-kai text-2xl transition-all",
                used ? "border-transparent bg-paper-2 text-transparent" : "border-line bg-card shadow-[0_3px_0_var(--line)] hover:border-line-strong active:translate-y-0.5",
              )}
            >
              {t}
            </button>
          );
        })}
      </div>
    </div>
  );
}
