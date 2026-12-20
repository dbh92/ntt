"use client";

import { AnimatePresence, motion } from "motion/react";
import { Play, Volume2, X } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import { decompose, FINAL_GROUPS, INITIALS, type ChartGrid } from "@/lib/pinyin-chart";
import { markTone, type Tone } from "@/lib/pinyin";
import { speak, stopSpeaking } from "@/lib/audio";
import { cn } from "@/lib/utils";
import { Hanzi } from "@/components/chinese/pinyin";
import { ToneContour } from "@/components/chinese/tone-contour";

export type ChartData = Record<string, Partial<Record<"1" | "2" | "3" | "4", { char: string; pinyin: string; common?: boolean }>>>;

const TONES = [1, 2, 3, 4] as const;

export function PinyinChart({ grid, chart }: { grid: ChartGrid; chart: ChartData }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [playing, setPlaying] = useState<Tone | null>(null);
  const [group, setGroup] = useState<string>("all");
  const playId = useRef(0);

  const sel = selected ? chart[selected] : undefined;
  const selInitial = selected ? (decompose(selected)?.initial ?? null) : null;

  async function playTone(syl: string, t: Tone) {
    const entry = chart[syl]?.[String(t) as "1"];
    if (!entry) return;
    await new Promise<void>((resolve) => {
      void speak(entry.char, {
        rate: 0.7,
        onStart: () => setPlaying(t),
        onEnd: () => {
          setPlaying(null);
          resolve();
        },
      }).then((ok) => {
        if (!ok) {
          setPlaying(null);
          resolve();
        }
      });
    });
  }

  useEffect(
    () => () => {
      playId.current++;
      stopSpeaking();
    },
    [],
  );

  async function playAll(syl: string) {
    const id = ++playId.current;
    stopSpeaking();
    for (const t of TONES) {
      if (playId.current !== id) return;
      await playTone(syl, t);
      await new Promise((r) => setTimeout(r, 180));
    }
  }

  function select(syl: string) {
    setSelected(syl);
    void playAll(syl);
  }

  const groups = group === "all" ? FINAL_GROUPS : FINAL_GROUPS.filter((g) => g.id === group);

  return (
    <div className="pb-40 lg:pb-0">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {[{ id: "all", label: "Tất cả" }, ...FINAL_GROUPS].map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGroup(g.id)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm font-semibold",
              group === g.id ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink-soft hover:text-ink",
            )}
          >
            {g.label}
          </button>
        ))}
        <span className="ml-auto hidden items-center gap-3 text-xs font-semibold text-ink-soft sm:flex">
          {TONES.map((t) => (
            <span key={t} className={cn("flex items-center gap-1", `tone-${t}`)}>
              <span className="size-2.5 rounded-full bg-current" /> Thanh {t}
            </span>
          ))}
        </span>
      </div>

      <div>
        <div className="scrollbar-none max-h-[70dvh] overflow-auto rounded-3xl border border-line bg-card shadow-card">
          <table className="w-full border-separate border-spacing-0 text-[13px]">
            <thead>
              <tr>
                <th className="sticky top-0 left-0 z-20 border-r border-b border-line bg-paper-2 px-3 py-2 text-left text-xs whitespace-nowrap text-ink-faint">vần</th>
                {INITIALS.map((i) => (
                  <th
                    key={i || "zero"}
                    className={cn(
                      "sticky top-0 z-10 border-b border-line bg-paper-2 px-0.5 py-2 font-extrabold",
                      selInitial === i ? "text-brand" : "text-ink",
                    )}
                  >
                    {i || "∅"}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groups.map((g) => (
                <Fragment key={g.id}>
                  <tr>
                    <td colSpan={INITIALS.length + 1} className="border-b border-line bg-paper/60 px-3 py-1.5 text-xs font-extrabold tracking-wide text-ink-faint uppercase">
                      <span className="sticky left-3">{g.label}</span>
                    </td>
                  </tr>
                  {g.finals.map((f) => {
                    const row = grid.cells[f] ?? {};
                    const rowSel = selected && Object.values(row).includes(selected);
                    return (
                      <tr key={f}>
                        <th className={cn("sticky left-0 z-10 border-r border-b border-line bg-card px-2.5 py-1 text-left font-extrabold", rowSel ? "text-brand" : "text-ink")}>{f}</th>
                        {INITIALS.map((i) => {
                          const syl = row[i];
                          return (
                            <td key={i || "zero"} className="border-b border-line/70 p-0.5 text-center">
                              {syl ? (
                                <button
                                  type="button"
                                  onClick={() => select(syl)}
                                  className={cn(
                                    "w-full rounded-lg px-0.5 py-1.5 font-semibold transition-colors",
                                    selected === syl ? "bg-brand text-white" : "hover:bg-brand-soft hover:text-brand",
                                  )}
                                >
                                  {syl}
                                </button>
                              ) : null}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bảng chi tiết: cố định dưới màn hình trên điện thoại, cột phải trên máy tính */}
        <AnimatePresence>
          {selected && (
            <motion.aside
              key="panel"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="fixed inset-x-3 bottom-20 z-40 rounded-3xl border border-line bg-card p-4 shadow-pop lg:inset-x-auto lg:right-8 lg:bottom-8 lg:w-80 lg:p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-3xl font-extrabold">{selected}</p>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => void playAll(selected)}
                    className="flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-sm font-bold text-white"
                  >
                    <Play className="size-3.5 fill-current" /> 4 thanh
                  </button>
                  <button type="button" onClick={() => setSelected(null)} className="grid size-8 place-items-center rounded-full text-ink-soft hover:bg-paper-2" aria-label="Đóng">
                    <X className="size-4" />
                  </button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {TONES.map((t) => {
                  const e = sel?.[String(t) as "1"];
                  return (
                    <button
                      key={t}
                      type="button"
                      disabled={!e}
                      onClick={() => {
                        playId.current++;
                        stopSpeaking();
                        void playTone(selected, t);
                      }}
                      className={cn(
                        "flex flex-col items-center rounded-2xl border-2 p-2 transition-all disabled:opacity-30",
                        `tone-${t}`,
                        playing === t ? "border-current bg-paper-2" : "border-line",
                      )}
                    >
                      <ToneContour tone={t} className="h-6 w-full max-w-16" animateKey={playing === t ? 1 : 0} />
                      <span className="text-lg font-extrabold">{markTone(selected, t)}</span>
                      {e ? <Hanzi className="text-xl text-ink">{e.char}</Hanzi> : <span className="text-xs text-ink-faint">–</span>}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 flex items-start gap-1.5 text-xs text-ink-faint">
                <Volume2 className="mt-0.5 size-3.5 shrink-0" /> Giọng đọc máy qua chữ Hán ví dụ. Sẽ thay bằng giọng người bản xứ.
              </p>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      <ul className="mt-5 grid gap-2 text-sm text-ink-soft sm:grid-cols-3">
        <li className="rounded-2xl border border-line bg-card px-4 py-3">
          <b className="text-ink">j, q, x</b> đi với <b className="text-ink">ü</b> nhưng viết là u: ju, qu, xu.
        </li>
        <li className="rounded-2xl border border-line bg-card px-4 py-3">
          Không có phụ âm đầu (cột ∅): <b className="text-ink">i → y</b>, <b className="text-ink">u → w</b>, <b className="text-ink">ü → yu</b>.
        </li>
        <li className="rounded-2xl border border-line bg-card px-4 py-3">
          zhi, chi, shi, ri, zi, ci, si: chữ <b className="text-ink">i</b> ở đây không đọc là &quot;i&quot;.
        </li>
      </ul>

      {grid.others.length > 0 && (
        <p className="mt-5 text-sm text-ink-soft">
          Âm đặc biệt:{" "}
          {grid.others.map((s) => (
            <button key={s} type="button" onClick={() => select(s)} className="mr-2 font-semibold text-brand hover:underline">
              {s}
            </button>
          ))}
        </p>
      )}
    </div>
  );
}
