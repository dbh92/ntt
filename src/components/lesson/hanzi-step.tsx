"use client";

import { Check, Puzzle } from "lucide-react";
import { useState } from "react";
import type { CharacterNote } from "@/content/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Hanzi, HanViet, Pinyin } from "@/components/chinese/pinyin";
import { HanziWriterBox } from "@/components/chinese/hanzi-writer";
import { SpeakButton } from "@/components/chinese/speak-button";

export function CharacterStudy({ characters, onPracticed }: { characters: CharacterNote[]; onPracticed?: (char: string) => void }) {
  const [i, setI] = useState(0);
  const [practiced, setPracticed] = useState<Set<string>>(() => new Set());
  const c = characters[i];
  return (
    <div>
      <div className="scrollbar-none mb-5 flex gap-2 overflow-x-auto pb-1">
        {characters.map((x, k) => (
          <button
            key={x.char}
            type="button"
            onClick={() => setI(k)}
            className={cn(
              "relative grid size-14 shrink-0 place-items-center rounded-2xl border-2 font-kai text-3xl transition-all",
              k === i ? "border-brand bg-brand-soft text-brand shadow-[0_3px_0_var(--brand)]" : "border-line bg-card shadow-[0_3px_0_var(--line)] hover:border-line-strong",
            )}
          >
            {x.char}
            {practiced.has(x.char) && (
              <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-jade text-white">
                <Check className="size-3" strokeWidth={3} />
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="grid gap-6 rounded-[2rem] border border-line bg-card p-5 shadow-card sm:p-7 md:grid-cols-[auto_1fr]">
        <HanziWriterBox
          key={c.char}
          char={c.char}
          size={260}
          autoAnimate
          onQuizComplete={() => {
            setPracticed((s) => new Set(s).add(c.char));
            onPracticed?.(c.char);
          }}
        />
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <Hanzi className="text-6xl leading-none">{c.char}</Hanzi>
            <div>
              <Pinyin text={c.pinyin} className="text-2xl" />
              <p className="font-semibold">{c.meaning}</p>
            </div>
            <SpeakButton text={c.char} className="ml-auto" />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <HanViet text={c.hanViet} />
          </div>
          {c.parts && (
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-paper-2/70 p-4">
              <Puzzle className="mt-0.5 size-4 shrink-0 text-indigo" />
              <div>
                <p className="text-xs font-extrabold tracking-wide text-indigo uppercase">Cấu tạo</p>
                <p className="mt-1 font-kai text-lg">{c.parts}</p>
              </div>
            </div>
          )}
          <div className="mt-3 rounded-2xl border border-brand/15 bg-brand-soft p-4">
            <p className="text-xs font-extrabold tracking-wide text-brand uppercase">Câu chuyện ghi nhớ</p>
            <p className="mt-1 leading-relaxed">{c.mnemonic}</p>
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Bấm <b>Tập viết</b> rồi dùng chuột hoặc ngón tay viết từng nét vào ô. Viết sai thứ tự nét sẽ được nhắc.
          </p>
        </div>
      </div>
    </div>
  );
}

export function HanziStep({ characters, onDone, done }: { characters: CharacterNote[]; onDone: () => void; done: boolean }) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <CharacterStudy characters={characters} onPracticed={() => setCount((n) => n + 1)} />
      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-sm text-ink-soft">{count > 0 ? `Đã tập viết ${Math.min(count, characters.length)}/${characters.length} chữ` : "Hãy thử tập viết ít nhất 1 chữ nhé!"}</p>
        <Button size="lg" variant={done ? "secondary" : "primary"} onClick={onDone}>
          {done ? "Sang phần tiếp →" : "Tiếp tục →"}
        </Button>
      </div>
    </div>
  );
}
