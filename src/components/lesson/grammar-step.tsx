"use client";

import { Sparkles } from "lucide-react";
import type { GrammarPoint, HskLesson } from "@/content/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { SpeakButton } from "@/components/chinese/speak-button";

const CHIP_COLORS = ["bg-brand-soft text-brand border-brand/20", "bg-indigo-soft text-indigo border-indigo/20", "bg-jade-soft text-jade border-jade/20", "bg-gold-soft text-gold border-gold/20"];

/** "Chủ ngữ + 很 + Tính từ" → các chip màu, phần tiếng Trung dùng font Khải thư */
export function PatternChips({ pattern }: { pattern: string }) {
  const parts = pattern.split(/\s\+\s/);
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {parts.map((p, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span className="font-bold text-ink-faint">+</span>}
          <span className={cn("rounded-xl border px-3 py-1.5 text-sm font-bold", /\p{Script=Han}/u.test(p) && "font-kai text-lg", CHIP_COLORS[i % CHIP_COLORS.length])}>{p}</span>
        </span>
      ))}
    </div>
  );
}

function GrammarCard({ g, index }: { g: GrammarPoint; index: number }) {
  return (
    <article className="rounded-[2rem] border border-line bg-card p-5 shadow-card sm:p-7">
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-ink text-sm font-extrabold text-paper">{index + 1}</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-extrabold sm:text-xl">{g.title}</h3>
          <div className="mt-3">
            <PatternChips pattern={g.pattern} />
          </div>
        </div>
      </div>
      <p className="mt-4 leading-relaxed text-pretty">{g.explanation}</p>
      {g.compareVi && (
        <div className="mt-4 flex gap-3 rounded-2xl border border-gold/30 bg-gold-soft p-4">
          <span className="text-xl leading-none" aria-hidden>
            🇻🇳
          </span>
          <div>
            <p className="text-xs font-extrabold tracking-wide text-gold uppercase">So với tiếng Việt</p>
            <p className="mt-1 text-sm leading-relaxed">{g.compareVi}</p>
          </div>
        </div>
      )}
      <ul className="mt-5 space-y-3">
        {g.examples.map((e, k) => (
          <li key={k} className="flex items-start gap-3 rounded-2xl bg-paper-2/70 p-3">
            <SpeakButton text={e.zh} size="sm" />
            <div>
              <Hanzi className="text-xl sm:text-2xl">{e.zh}</Hanzi>
              <div>
                <Pinyin text={e.pinyin} className="text-sm" />
              </div>
              <p className="text-sm text-ink-soft">{e.vi}</p>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function GrammarStep({ lesson, onDone, done }: { lesson: HskLesson; onDone: () => void; done: boolean }) {
  return (
    <div className="space-y-5">
      {lesson.grammar.map((g, i) => (
        <GrammarCard key={g.title} g={g} index={i} />
      ))}
      {lesson.culture && (
        <aside className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-paper sm:p-7">
          <p className="flex items-center gap-2 text-xs font-extrabold tracking-wide text-gold uppercase">
            <Sparkles className="size-4" /> Góc văn hoá
          </p>
          <h3 className="mt-2 text-xl font-extrabold">{lesson.culture.title}</h3>
          <p className="mt-2 leading-relaxed text-pretty opacity-90">{lesson.culture.body}</p>
          <Hanzi className="pointer-events-none absolute -right-3 -bottom-8 text-[9rem] leading-none opacity-10">文</Hanzi>
        </aside>
      )}
      <div className="flex justify-end pt-2">
        <Button size="lg" variant={done ? "secondary" : "primary"} onClick={onDone}>
          {done ? "Sang phần tiếp →" : "Đã hiểu, tiếp tục →"}
        </Button>
      </div>
    </div>
  );
}
