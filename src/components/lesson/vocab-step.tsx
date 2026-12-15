"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, LayoutGrid, Lightbulb, Rows3 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { Word } from "@/content/types";
import { speak } from "@/lib/audio";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { SpeakButton } from "@/components/chinese/speak-button";
import { SpeakCheck } from "@/components/chinese/speak-check";

export function VocabStep({ words, onDone, done }: { words: Word[]; onDone: () => void; done: boolean }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [view, setView] = useState<"card" | "list">("card");
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const w = words[i];

  const go = useCallback(
    (to: number) => {
      if (to < 0 || to >= words.length) return;
      setDir(to > i ? 1 : -1);
      setI(to);
      setSeen((s) => new Set(s).add(to));
    },
    [i, words.length],
  );

  useEffect(() => {
    if (view !== "card") return;
    const t = setTimeout(() => void speak(words[i].hanzi), 300);
    return () => clearTimeout(t);
  }, [i, view, words]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (view !== "card") return;
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
      if (e.key === " ") {
        e.preventDefault();
        void speak(words[i].hanzi);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, i, view, words]);

  const allSeen = seen.size >= words.length;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-ink-soft">
          {words.length} từ mới<span className="hidden text-ink-faint sm:inline"> · ← → để chuyển, Space để nghe</span>
        </p>
        <div className="flex rounded-xl border border-line bg-card p-1">
          <button type="button" onClick={() => setView("card")} className={cn("rounded-lg p-1.5", view === "card" ? "bg-paper-2 text-ink" : "text-ink-faint")} aria-label="Xem dạng thẻ">
            <Rows3 className="size-4" />
          </button>
          <button type="button" onClick={() => setView("list")} className={cn("rounded-lg p-1.5", view === "list" ? "bg-paper-2 text-ink" : "text-ink-faint")} aria-label="Xem danh sách">
            <LayoutGrid className="size-4" />
          </button>
        </div>
      </div>

      {view === "card" ? (
        <>
          <div className="relative">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={w.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40, rotate: dir * 1.5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, x: dir * -40, rotate: dir * -1.5 }}
                transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <WordCard word={w} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3">
            <Button variant="secondary" size="icon" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Từ trước">
              <ChevronLeft />
            </Button>
            <div className="flex flex-wrap justify-center gap-1.5">
              {words.map((x, k) => (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => go(k)}
                  aria-label={`Từ ${k + 1}`}
                  className={cn("h-2 rounded-full transition-all", k === i ? "w-6 bg-brand" : seen.has(k) ? "w-2 bg-brand-muted" : "w-2 bg-line-strong")}
                />
              ))}
            </div>
            {i < words.length - 1 ? (
              <Button variant="secondary" size="icon" onClick={() => go(i + 1)} aria-label="Từ tiếp">
                <ChevronRight />
              </Button>
            ) : (
              <span className="size-10" />
            )}
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {words.map((x) => (
            <div key={x.id} className="flex min-w-0 items-center gap-4 rounded-2xl border border-line bg-card p-4">
              <Hanzi className="min-w-16 text-center text-4xl">{x.hanzi}</Hanzi>
              <div className="min-w-0 flex-1">
                <Pinyin text={x.pinyin} className="text-base" />
                <p className="truncate font-semibold">{x.meaning}</p>
                <p className="text-xs font-semibold text-brand uppercase">{x.hanViet}</p>
              </div>
              <SpeakButton text={x.hanzi} size="sm" />
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex justify-end">
        <Button size="lg" variant={done ? "secondary" : "primary"} onClick={onDone} disabled={!allSeen && view === "card" && !done}>
          {done ? "Sang phần tiếp →" : allSeen || view === "list" ? "Đã thuộc, tiếp tục →" : `Xem hết ${words.length} từ để tiếp tục`}
        </Button>
      </div>
    </div>
  );
}

function WordCard({ word }: { word: Word }) {
  const chars = [...word.hanzi];
  const hv = word.hanViet.split(/\s+/);
  return (
    <div className="overflow-hidden rounded-[2rem] border border-line bg-card shadow-pop">
      <div className="relative flex flex-col items-center px-6 pt-8 pb-6 text-center">
        {word.pos && <span className="absolute top-4 left-4 rounded-full bg-paper-2 px-2.5 py-1 text-xs font-semibold text-ink-soft">{word.pos}</span>}
        <div className="absolute top-3 right-3 flex gap-2">
          <SpeakButton text={word.hanzi} slow size="sm" />
          <SpeakButton text={word.hanzi} size="sm" />
        </div>
        <Pinyin text={word.pinyin} className="text-2xl sm:text-3xl" />
        <button type="button" onClick={() => void speak(word.hanzi)} className="mt-1 flex items-end gap-1 transition-transform active:scale-95" aria-label="Nghe">
          {chars.map((ch, k) => (
            <span key={k} className="flex flex-col items-center">
              <Hanzi className="text-7xl leading-none sm:text-8xl">{ch}</Hanzi>
              {hv[k] && <span className="mt-2 text-xs font-bold tracking-wider text-brand uppercase">{hv[k]}</span>}
            </span>
          ))}
        </button>
        <p className="mt-4 text-xl font-bold text-balance sm:text-2xl">{word.meaning}</p>
        <SpeakCheck target={word.hanzi} className="mt-4 justify-center" />
      </div>
      {(word.example || word.note) && (
        <div className="space-y-3 border-t border-line bg-paper-2/60 px-6 py-5">
          {word.example && (
            <div className="flex items-start gap-3">
              <SpeakButton text={word.example.zh} size="sm" />
              <div>
                <Hanzi className="text-xl">{word.example.zh}</Hanzi>
                <div>
                  <Pinyin text={word.example.pinyin} className="text-sm" />
                </div>
                <p className="text-sm text-ink-soft">{word.example.vi}</p>
              </div>
            </div>
          )}
          {word.note && (
            <p className="flex gap-2 text-sm text-ink-soft">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>{word.note}</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
