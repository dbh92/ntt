"use client";

import { motion } from "motion/react";
import { Layers, Map, RotateCcw, Sparkles, X, Zap } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore, useTransition } from "react";
import type { Word } from "@/content/types";
import { buildPracticeQuiz } from "@/lib/quiz";
import { playFx } from "@/lib/fx";
import { cn } from "@/lib/utils";
import { saveOrQueue } from "@/lib/offline";
import { Button, LinkButton } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/primitives";
import { Hanzi } from "@/components/chinese/pinyin";
import { QuizRunner, type QuizResult } from "@/components/lesson/quiz-runner";
import { MistakeRow } from "@/components/lesson/unit-test-player";

const noop = () => () => {};

export function PracticePlayer({ focus, pool }: { focus: Word[]; pool: Word[] }) {
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [saved, setSaved] = useState<{ xp: number; requeued: number } | null>(null);
  const [, startTransition] = useTransition();

  function finish(r: QuizResult) {
    setResult(r);
    playFx(r.score >= 80 ? "complete" : "correct");
    window.scrollTo({ top: 0 });
    const wrong = r.mistakes.flatMap((q) => (q.kind === "choice" && q.wordId ? [q.wordId] : []));
    startTransition(async () => {
      const res = await saveOrQueue("savePractice", r.correct, wrong);
      if (res.ok) setSaved({ xp: res.xp, requeued: res.requeued });
      else if (res.reason === "queued") setSaved({ xp: r.correct, requeued: 0 });
    });
  }

  function again() {
    setResult(null);
    setSaved(null);
    setRound((n) => n + 1);
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/on-tap" className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-paper-2 hover:text-ink" aria-label="Về trang ôn tập">
            <X className="size-5" />
          </Link>
          <p className="flex min-w-0 flex-1 items-center gap-1.5 truncate text-sm font-bold">
            <Zap className="size-4 text-gold" /> Luyện tập nhanh
            {round > 0 && <span className="font-semibold text-ink-faint">· lượt {round + 1}</span>}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pt-6 pb-24 sm:px-6 sm:pt-10">
        {result ? (
          <Result result={result} saved={saved} onAgain={again} />
        ) : (
          <div className="rounded-[2rem] border border-line bg-card px-4 pt-5 shadow-card sm:px-6 sm:pt-7">
            <Quiz key={round} focus={focus} pool={pool} onFinish={finish} />
          </div>
        )}
      </main>
    </div>
  );
}

/** Đề xáo ngẫu nhiên → chỉ tạo trên trình duyệt, cố định trong một lượt */
function Quiz(props: { focus: Word[]; pool: Word[]; onFinish: (r: QuizResult) => void }) {
  const isClient = useSyncExternalStore(noop, () => true, () => false);
  if (!isClient) return <div className="h-96" />;
  return <QuizInner {...props} />;
}

function QuizInner({ focus, pool, onFinish }: { focus: Word[]; pool: Word[]; onFinish: (r: QuizResult) => void }) {
  const [questions] = useState(() => buildPracticeQuiz(focus, pool));
  return <QuizRunner questions={questions} onFinish={onFinish} />;
}

function Result({ result, saved, onAgain }: { result: QuizResult; saved: { xp: number; requeued: number } | null; onAgain: () => void }) {
  const great = result.score >= 80;
  return (
    <div className="mx-auto max-w-xl">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.3, rotate: -25, opacity: 0 }}
          animate={{ scale: 1, rotate: -6, opacity: 1 }}
          transition={{ type: "spring", stiffness: 240, damping: 13 }}
          className={cn(
            "mx-auto grid size-28 place-items-center rounded-[2rem] border-4",
            great ? "border-jade bg-jade-soft text-jade" : "border-gold bg-gold-soft text-gold",
          )}
        >
          <Hanzi className="text-6xl leading-none font-bold">{great ? "棒" : "练"}</Hanzi>
        </motion.div>
        <p className="mt-3 text-sm text-ink-faint">{great ? "bàng · bổng · giỏi lắm!" : "liàn · luyện · luyện thêm nhé"}</p>
        <h1 className="mt-3 text-3xl font-extrabold">
          {result.correct}/{result.total} câu đúng
        </h1>
        <p className="mt-2 text-ink-soft">
          {result.mistakes.length === 0
            ? "Không sai câu nào. Trí nhớ của bạn đang rất tốt!"
            : saved && saved.requeued > 0
              ? `${saved.requeued} từ trả lời sai đã được đưa vào hàng ôn tập hôm nay.`
              : "Xem lại các từ trả lời sai bên dưới."}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <div className="grid place-items-center rounded-3xl border border-line bg-card p-3">
          <ProgressRing value={result.score} size={68} stroke={7} color={great ? "var(--jade)" : "var(--gold)"}>
            <span className="text-sm font-extrabold">{result.score}%</span>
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

      {result.mistakes.length > 0 && (
        <div className="mt-8 rounded-3xl border border-line bg-card px-5 py-2">
          <p className="pt-3 text-sm font-extrabold">Từ cần nhớ lại ({result.mistakes.length})</p>
          <ul>
            {result.mistakes.map((q) => (
              <MistakeRow key={q.id} q={q} />
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 grid gap-3">
        <Button size="xl" onClick={onAgain}>
          <RotateCcw /> Luyện tiếp 10 câu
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
