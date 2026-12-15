"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeftRight, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState, useTransition } from "react";
import type { Grade } from "ts-fsrs";
import type { Word } from "@/content/types";
import { deserializeCard, formatInterval, GRADES, scheduler, type StoredCard } from "@/lib/srs";
import { speak } from "@/lib/audio";
import { playFx } from "@/lib/fx";
import { cn } from "@/lib/utils";
import { finishReviewSession } from "@/server/actions";
import { saveOrQueue } from "@/lib/offline";
import { Button, LinkButton } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/primitives";
import { HanViet, Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { SpeakButton } from "@/components/chinese/speak-button";

export type ReviewItem = { wordId: string; word: Word; lesson: string; card: StoredCard };

const GRADE_STYLE: Record<number, string> = {
  1: "border-brand/30 bg-brand-soft text-brand shadow-[0_4px_0_color-mix(in_oklab,var(--brand)_35%,transparent)]",
  2: "border-gold/30 bg-gold-soft text-gold shadow-[0_4px_0_color-mix(in_oklab,var(--gold)_35%,transparent)]",
  3: "border-jade/30 bg-jade-soft text-jade shadow-[0_4px_0_color-mix(in_oklab,var(--jade)_35%,transparent)]",
  4: "border-indigo/30 bg-indigo-soft text-indigo shadow-[0_4px_0_color-mix(in_oklab,var(--indigo)_35%,transparent)]",
};

type Mode = "zh" | "vi";

export function ReviewSession({ items }: { items: ReviewItem[] }) {
  const [queue, setQueue] = useState(() => items.map((it) => ({ ...it, card: deserializeCard(it.card) })));
  const [flipped, setFlipped] = useState(false);
  const [mode, setMode] = useState<Mode>("zh");
  const [stats, setStats] = useState({ done: 0, again: 0, xp: 0 });
  const [, startTransition] = useTransition();
  const total = items.length;
  const current = queue[0];

  const preview = useMemo(() => {
    if (!current || !flipped) return null;
    const now = new Date();
    const res = scheduler.repeat(current.card, now);
    return Object.fromEntries(GRADES.map((g) => [g.grade, formatInterval(now, res[g.grade].card.due)])) as Record<number, string>;
  }, [current, flipped]);

  function flip() {
    if (!current || flipped) return;
    setFlipped(true);
    void speak(current.word.hanzi);
  }

  function grade(g: Grade) {
    if (!current) return;
    const now = new Date();
    const { card } = scheduler.next(current.card, now, g);
    const soon = card.due.getTime() - now.getTime() < 15 * 60_000;
    playFx(g === 1 ? "wrong" : "correct");
    startTransition(async () => {
      await saveOrQueue("reviewWord", current.wordId, g);
    });
    setStats((s) => ({ done: s.done + (soon ? 0 : 1), again: s.again + (g === 1 ? 1 : 0), xp: s.xp + 2 }));
    setFlipped(false);
    // Thẻ quên / khó với khoảng ôn rất ngắn → quay lại cuối hàng trong phiên này
    setQueue(([, ...rest]) => (soon ? [...rest, { ...current, card }] : rest));
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement) return;
      if (!flipped && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        flip();
      } else if (flipped) {
        const g = GRADES.find((x) => x.key === e.key);
        if (g) grade(g.grade);
        else if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          grade(3 as Grade);
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Làm mới số thẻ đến hạn ở thanh bên khi xong phiên
  useEffect(() => {
    // Mất mạng thì bỏ qua: thanh bên tự cập nhật ở lần tải trang sau
    if (!current && navigator.onLine) startTransition(() => finishReviewSession().catch(() => undefined));
  }, [current]);

  if (!current) {
    return (
      <div className="mx-auto max-w-lg text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: -6 }}
          transition={{ type: "spring", stiffness: 260, damping: 15 }}
          className="mx-auto grid size-28 place-items-center rounded-[2rem] border-4 border-jade bg-jade-soft"
        >
          <Hanzi className="text-6xl leading-none text-jade">棒</Hanzi>
        </motion.div>
        <h2 className="mt-6 text-3xl font-extrabold">Hoàn thành phiên ôn tập!</h2>
        <p className="mt-2 text-ink-soft">
          Bạn đã ôn <b className="text-ink">{total}</b> thẻ{stats.again > 0 && <>, nhắc lại {stats.again} lần</>}. <Sparkles className="inline size-4 text-gold" /> +{stats.xp} XP
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <LinkButton href="/luyen-tap" size="lg">
            Luyện nhanh 10 câu
          </LinkButton>
          <LinkButton href="/hoc" size="lg" variant="secondary">
            Học bài mới
          </LinkButton>
        </div>
      </div>
    );
  }

  const w = current.word;
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-4 flex items-center gap-3">
        <ProgressBar value={(stats.done / total) * 100} tone="jade" className="flex-1" />
        <span className="text-sm font-bold text-ink-soft tabular-nums">
          {stats.done}/{total}
        </span>
        <button
          type="button"
          onClick={() => setMode((m) => (m === "zh" ? "vi" : "zh"))}
          className="flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-bold text-ink-soft hover:text-ink"
          title="Đổi mặt trước của thẻ"
        >
          <ArrowLeftRight className="size-3.5" /> {mode === "zh" ? "Hán → Việt" : "Việt → Hán"}
        </button>
      </div>

      <div className="[perspective:1400px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={current.wordId + ":" + stats.done + ":" + queue.length}
            initial={{ opacity: 0, x: 60, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -80, rotate: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
          >
            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.45, ease: [0.3, 0.7, 0.3, 1] }}
              className="relative h-[24rem] [transform-style:preserve-3d] sm:h-[26rem]"
            >
              {/* Mặt trước */}
              <button
                type="button"
                onClick={flip}
                className="absolute inset-0 flex flex-col items-center justify-center rounded-[2rem] border border-line bg-card p-6 shadow-pop [backface-visibility:hidden]"
              >
                <span className="absolute top-5 left-6 text-xs font-bold text-ink-faint">{current.lesson}</span>
                {mode === "zh" ? (
                  <Hanzi className="text-8xl leading-none sm:text-9xl">{w.hanzi}</Hanzi>
                ) : (
                  <span className="text-center text-3xl font-extrabold text-balance sm:text-4xl">{w.meaning}</span>
                )}
                <span className="absolute bottom-6 text-sm font-semibold text-ink-faint">Chạm hoặc nhấn Space để lật thẻ</span>
              </button>

              {/* Mặt sau */}
              <div className="absolute inset-0 flex [transform:rotateY(180deg)] flex-col items-center justify-center rounded-[2rem] border border-line bg-card p-6 text-center shadow-pop [backface-visibility:hidden]">
                <div className="flex items-center gap-4">
                  <Hanzi className="text-7xl leading-none sm:text-8xl">{w.hanzi}</Hanzi>
                  <div className="flex flex-col gap-2">
                    <SpeakButton text={w.hanzi} />
                    <SpeakButton text={w.hanzi} slow />
                  </div>
                </div>
                <Pinyin text={w.pinyin} className="mt-3 text-3xl" />
                <div className="mt-2">
                  <HanViet text={w.hanViet} />
                </div>
                <p className="mt-3 text-xl font-bold text-balance">{w.meaning}</p>
                {w.example && (
                  <div className="mt-4 w-full rounded-2xl bg-paper-2/70 px-4 py-3 text-left">
                    <div className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <Hanzi className="text-xl">{w.example.zh}</Hanzi>
                        <p className="text-sm text-ink-soft">{w.example.vi}</p>
                      </div>
                      <SpeakButton text={w.example.zh} size="sm" />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 min-h-20">
        {flipped && preview ? (
          <div className="grid grid-cols-4 gap-2">
            {GRADES.map((g) => (
              <button
                key={g.grade}
                type="button"
                onClick={() => grade(g.grade)}
                className={cn("flex flex-col items-center rounded-2xl border-2 px-2 py-3 font-extrabold transition-transform active:translate-y-1", GRADE_STYLE[g.grade])}
              >
                <span>{g.label}</span>
                <span className="text-xs font-semibold opacity-80">{preview[g.grade]}</span>
                <kbd className="mt-1 hidden text-[10px] opacity-60 sm:block">{g.key}</kbd>
              </button>
            ))}
          </div>
        ) : (
          <Button size="xl" className="w-full" onClick={flip}>
            <RotateCcw /> Lật thẻ
          </Button>
        )}
      </div>
    </div>
  );
}
