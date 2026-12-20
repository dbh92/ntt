"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Dialogue } from "@/content/types";
import { speak, stopSpeaking } from "@/lib/audio";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { SpeakButton } from "@/components/chinese/speak-button";
import { SpeakCheck } from "@/components/chinese/speak-check";

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      className={cn("inline-flex h-9 items-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-colors", on ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink-soft")}
    >
      <span className={cn("size-2 rounded-full", on ? "bg-jade" : "bg-line-strong")} />
      {label}
    </button>
  );
}

export function DialogueStep({ dialogues, onDone, done }: { dialogues: Dialogue[]; onDone: () => void; done: boolean }) {
  const [tab, setTab] = useState(0);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const [playing, setPlaying] = useState<number | null>(null);
  const [visited, setVisited] = useState<Set<number>>(() => new Set([0]));
  const stopRef = useRef(false);
  const d = dialogues[tab];
  const speakers = [...new Set(d.lines.map((l) => l.speaker))];

  // Rời màn (bấm X, sang bước khác): chặn vòng "Nghe cả bài" trước khi tắt tiếng,
  // vì tắt tiếng sẽ báo câu đang đọc "đã xong" và vòng lặp sẽ đọc tiếp câu sau
  useEffect(
    () => () => {
      stopRef.current = true;
      stopSpeaking();
    },
    [],
  );

  async function playAll() {
    if (playing !== null) {
      stopRef.current = true;
      stopSpeaking();
      setPlaying(null);
      return;
    }
    stopRef.current = false;
    for (let k = 0; k < d.lines.length; k++) {
      if (stopRef.current) break;
      setPlaying(k);
      await new Promise<void>((resolve) => {
        void speak(d.lines[k].zh, { onEnd: () => resolve() }).then((ok) => !ok && resolve());
      });
      await new Promise((r) => setTimeout(r, 350));
    }
    setPlaying(null);
  }

  return (
    <div>
      {dialogues.length > 1 && (
        <div className="scrollbar-none mb-4 flex gap-2 overflow-x-auto">
          {dialogues.map((x, k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                stopRef.current = true;
                stopSpeaking();
                setPlaying(null);
                setTab(k);
                setVisited((v) => new Set(v).add(k));
              }}
              className={cn(
                "shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold whitespace-nowrap",
                k === tab ? "border-brand bg-brand text-white" : "border-line bg-card text-ink-soft hover:text-ink",
              )}
            >
              {k + 1}. {x.title}
            </button>
          ))}
        </div>
      )}

      <div className="rounded-[2rem] border border-line bg-card p-4 shadow-card sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold">{d.title}</h3>
            {d.scene && <p className="text-sm text-ink-soft">{d.scene}</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            <Toggle on={showPinyin} onChange={setShowPinyin} label="Pinyin" />
            <Toggle on={showVi} onChange={setShowVi} label="Dịch" />
            <Button size="sm" onClick={playAll} variant={playing !== null ? "secondary" : "primary"}>
              {playing !== null ? <Pause /> : <Play />} {playing !== null ? "Dừng" : "Nghe cả bài"}
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {d.lines.map((line, k) => {
            const right = speakers.indexOf(line.speaker) % 2 === 1;
            return (
              <div key={k} className={cn("flex gap-3", right && "flex-row-reverse")}>
                <div
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold text-white",
                    right ? "bg-indigo" : "bg-brand",
                  )}
                  title={line.speaker}
                >
                  {line.speaker.split(" ").at(-1)?.[0]}
                </div>
                <div className={cn("max-w-[85%]", right && "items-end text-right")}>
                  <p className="mb-1 text-xs font-semibold text-ink-faint">{line.speaker}</p>
                  <div
                    className={cn(
                      "rounded-3xl border px-4 py-3 transition-all",
                      right ? "rounded-tr-md border-indigo/20 bg-indigo-soft" : "rounded-tl-md border-brand/15 bg-brand-soft",
                      playing === k && "ring-4 ring-gold/40",
                    )}
                  >
                    {showPinyin && <Pinyin text={line.pinyin} className="block text-sm" />}
                    <Hanzi className="block text-2xl leading-snug sm:text-[28px]">{line.zh}</Hanzi>
                    {showVi && <p className="mt-1 text-sm text-ink-soft">{line.vi}</p>}
                  </div>
                  <div className={cn("mt-2 flex items-center gap-2", right && "justify-end")}>
                    <SpeakButton text={line.zh} size="sm" />
                    <SpeakButton text={line.zh} size="sm" slow />
                    <SpeakCheck target={line.zh} compact />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-sm text-ink-soft">
        💡 Mẹo: tắt <b>Pinyin</b> và <b>Dịch</b> rồi đọc lại – nếu hiểu được hết là bạn đã nắm bài!
      </p>

      <div className="mt-6 flex justify-end">
        {visited.size < dialogues.length && !done ? (
          <Button
            size="lg"
            variant="secondary"
            onClick={() => {
              const nextTab = tab + 1 < dialogues.length ? tab + 1 : [...Array(dialogues.length).keys()].find((k) => !visited.has(k)) ?? 0;
              setTab(nextTab);
              setVisited((v) => new Set(v).add(nextTab));
            }}
          >
            Đoạn hội thoại tiếp →
          </Button>
        ) : (
          <Button size="lg" variant={done ? "secondary" : "primary"} onClick={onDone}>
            {done ? "Sang phần tiếp →" : "Hiểu rồi, tiếp tục →"}
          </Button>
        )}
      </div>
    </div>
  );
}
