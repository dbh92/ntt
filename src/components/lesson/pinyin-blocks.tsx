"use client";

import { AlertTriangle, Info, Volume2 } from "lucide-react";
import { useState } from "react";
import type { PinyinBlock } from "@/content/types";
import { markTone, type Tone } from "@/lib/pinyin";
import { speak } from "@/lib/audio";
import { cn } from "@/lib/utils";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { ToneContour } from "@/components/chinese/tone-contour";

export type ToneChars = Record<string, Partial<Record<1 | 2 | 3 | 4, { char: string; pinyin: string }>>>;

const TONE_VI: Record<1 | 2 | 3 | 4, { name: string; like: string; mark: string }> = {
  1: { name: "Thanh 1", like: "≈ thanh ngang, nhưng CAO", mark: "ˉ" },
  2: { name: "Thanh 2", like: "≈ dấu sắc", mark: "ˊ" },
  3: { name: "Thanh 3", like: "≈ dấu hỏi, xuống sâu", mark: "ˇ" },
  4: { name: "Thanh 4", like: "≈ dấu huyền, rơi mạnh", mark: "ˋ" },
};

/** Bảng 4 thanh có đường cong cao độ – bấm để nghe */
export function ToneExplorer({ syllable, chars }: { syllable: string; chars?: ToneChars[string] }) {
  const [active, setActive] = useState<{ tone: Tone; n: number } | null>(null);
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {([1, 2, 3, 4] as const).map((t) => {
        const entry = chars?.[t];
        const isActive = active?.tone === t;
        return (
          <button
            key={t}
            type="button"
            onClick={() => {
              setActive({ tone: t, n: (active?.n ?? 0) + 1 });
              if (entry) void speak(entry.char, { rate: 0.75 });
            }}
            className={cn(
              "group flex flex-col items-center rounded-3xl border-2 bg-card p-4 transition-all",
              isActive ? "border-current shadow-[0_4px_0_currentColor]" : "border-line shadow-[0_4px_0_var(--line)] hover:-translate-y-0.5",
              `tone-${t}`,
            )}
          >
            <span className="text-xs font-extrabold tracking-wide uppercase">{TONE_VI[t].name}</span>
            <ToneContour tone={t} className="my-2 h-16 w-full max-w-36" animateKey={isActive ? active.n : 0} />
            <span className="text-3xl font-extrabold">{markTone(syllable, t)}</span>
            {entry && <Hanzi className="mt-1 text-2xl text-ink">{entry.char}</Hanzi>}
            <span className="mt-2 text-center text-xs font-semibold text-ink-soft">{TONE_VI[t].like}</span>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold opacity-0 transition-opacity group-hover:opacity-100">
              <Volume2 className="size-3.5" /> Nghe
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((p, i) => (
        <p key={i} className="leading-relaxed text-pretty">
          {p}
        </p>
      ))}
    </>
  );
}

/** Đọc phần chữ Hán trong một chuỗi ví dụ như "你好 nǐ hǎo → đọc ní hǎo" */
function SpeakableExample({ text }: { text: string }) {
  const zh = (text.match(/\p{Script=Han}+/gu) ?? []).join("");
  return (
    <button
      type="button"
      onClick={() => zh && void speak(zh)}
      className={cn("inline-flex items-center gap-1.5 rounded-xl border border-line bg-card px-3 py-1.5 text-sm", zh && "hover:border-brand-muted hover:bg-brand-soft")}
    >
      {zh && <Volume2 className="size-3.5 text-brand" />}
      {text.split(/(\p{Script=Han}+)/u).map((part, i) =>
        /\p{Script=Han}/u.test(part) ? (
          <Hanzi key={i} className="text-lg">
            {part}
          </Hanzi>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </button>
  );
}

export function PinyinBlocks({ blocks, toneChars }: { blocks: PinyinBlock[]; toneChars: ToneChars }) {
  return (
    <div className="space-y-6">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "text":
            return (
              <section key={i} className="space-y-2">
                {b.title && <h3 className="text-xl font-extrabold">{b.title}</h3>}
                <Paragraphs text={b.body} />
              </section>
            );
          case "tones":
            return (
              <section key={i}>
                {b.title && <h3 className="mb-3 text-lg font-extrabold">{b.title}</h3>}
                <ToneExplorer syllable={b.syllable} chars={toneChars[b.syllable]} />
              </section>
            );
          case "tip":
            return (
              <aside
                key={i}
                className={cn("flex gap-3 rounded-3xl border p-5", b.tone === "warn" ? "border-brand/25 bg-brand-soft" : "border-indigo/20 bg-indigo-soft")}
              >
                {b.tone === "warn" ? <AlertTriangle className="mt-0.5 size-5 shrink-0 text-brand" /> : <Info className="mt-0.5 size-5 shrink-0 text-indigo" />}
                <div className="space-y-1.5">
                  <p className={cn("font-extrabold", b.tone === "warn" ? "text-brand" : "text-indigo")}>{b.title}</p>
                  <Paragraphs text={b.body} />
                </div>
              </aside>
            );
          case "sounds":
            return (
              <section key={i}>
                <h3 className="text-lg font-extrabold">{b.title}</h3>
                {b.intro && <p className="mt-1 text-sm text-ink-soft">{b.intro}</p>}
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {b.items.map((it) => (
                    <button
                      key={it.label}
                      type="button"
                      onClick={() => void speak(it.exampleZh, { rate: 0.75 })}
                      className="group flex items-start gap-3 rounded-2xl border border-line bg-card p-3.5 text-left shadow-[0_3px_0_var(--line)] transition hover:border-line-strong active:translate-y-0.5"
                    >
                      <span className="grid h-12 min-w-12 shrink-0 place-items-center rounded-xl bg-ink px-2 text-lg font-extrabold text-paper">{it.label}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <Pinyin text={it.example} className="text-lg" />
                          <Hanzi className="text-xl">{it.exampleZh}</Hanzi>
                          <Volume2 className="ml-auto size-4 text-brand opacity-60 group-hover:opacity-100" />
                        </span>
                        <span className="block text-sm text-ink-soft">{it.hint}</span>
                        {it.warn && <span className="mt-1 block text-xs font-semibold text-brand">⚠ {it.warn}</span>}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            );
          case "pairs":
            return (
              <section key={i}>
                <h3 className="text-lg font-extrabold">{b.title}</h3>
                {b.intro && <p className="mt-1 text-sm text-ink-soft">{b.intro}</p>}
                <div className="mt-3 space-y-2.5">
                  {b.pairs.map((p, k) => (
                    <div key={k} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-card p-3">
                      {[p.a, p.b].map((x, j) => (
                        <button
                          key={j}
                          type="button"
                          onClick={() => void speak(x.zh, { rate: 0.75 })}
                          className="flex items-center gap-2 rounded-xl bg-paper-2 px-3 py-2 hover:bg-brand-soft"
                        >
                          <Volume2 className="size-4 text-brand" />
                          <Pinyin text={x.pinyin} className="text-lg" />
                          <Hanzi className="text-xl">{x.zh}</Hanzi>
                        </button>
                      ))}
                      <span className="text-sm text-ink-soft">{p.hint}</span>
                    </div>
                  ))}
                </div>
              </section>
            );
          case "rules":
            return (
              <section key={i}>
                <h3 className="text-lg font-extrabold">{b.title}</h3>
                <ol className="mt-3 space-y-3">
                  {b.rules.map((r, k) => (
                    <li key={k} className="rounded-2xl border border-line bg-card p-4">
                      <p className="font-semibold">
                        <span className="mr-2 text-brand">{k + 1}.</span>
                        {r.rule}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {r.examples.map((e) => (
                          <SpeakableExample key={e} text={e} />
                        ))}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            );
        }
      })}
    </div>
  );
}
