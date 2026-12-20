"use client";

import { Eye, EyeOff, PenLine, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type HanziWriterType from "hanzi-writer";
import { cn } from "@/lib/utils";

type Mode = "idle" | "animating" | "quiz" | "done";

function cssVar(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

export function loadCharData(char: string) {
  return fetch(`/hanzi/${encodeURIComponent(char)}.json`).then((r) => {
    if (!r.ok) throw new Error("no data");
    return r.json();
  });
}

/**
 * Ô chữ Hán: xem hoạt hình thứ tự nét, tập viết có chấm từng nét.
 * Dữ liệu nét lấy từ /hanzi/<chữ>.json (script copy-hanzi-data tạo sẵn).
 *
 * `exam`: dùng trong đề thi – không hiện chữ mờ, không gợi ý nét, không có nút; bắt đầu viết ngay.
 */
export function HanziWriterBox({
  char,
  size = 240,
  autoAnimate = false,
  controls = true,
  onQuizComplete,
  exam = false,
  className,
}: {
  char: string;
  size?: number;
  autoAnimate?: boolean;
  controls?: boolean;
  onQuizComplete?: (mistakes: number) => void;
  exam?: boolean;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const writer = useRef<HanziWriterType | null>(null);
  const [mode, setMode] = useState<Mode>("idle");
  const [outline, setOutline] = useState(true);
  const [mistakes, setMistakes] = useState(0);
  const [failed, setFailed] = useState(false);
  const onCompleteRef = useRef(onQuizComplete);
  useEffect(() => {
    onCompleteRef.current = onQuizComplete;
  });

  useEffect(() => {
    let cancelled = false;
    const el = host.current;
    if (!el) return;
    el.innerHTML = "";
    setMode("idle");
    setMistakes(0);
    setFailed(false);

    import("hanzi-writer").then(({ default: HanziWriter }) => {
      if (cancelled || !host.current) return;
      const w = HanziWriter.create(host.current, char, {
        width: size,
        height: size,
        padding: Math.round(size * 0.06),
        showOutline: !exam,
        showCharacter: !exam,
        strokeColor: cssVar("--ink", "#1f1a17"),
        radicalColor: cssVar("--brand", "#c8372d"),
        outlineColor: cssVar("--line-strong", "#d9ccb9"),
        drawingColor: cssVar("--brand", "#c8372d"),
        highlightColor: cssVar("--gold", "#d4931a"),
        drawingWidth: Math.max(14, size / 14),
        strokeAnimationSpeed: 1.1,
        delayBetweenStrokes: 180,
        showHintAfterMisses: exam ? false : 2,
        charDataLoader: (c, onLoad, onError) => {
          loadCharData(c)
            .then(onLoad)
            .catch((e) => {
              if (!cancelled) setFailed(true);
              onError(e);
            });
        },
      });
      writer.current = w;
      if (exam) {
        setMode("quiz");
        void w.quiz({
          onMistake: (d) => setMistakes(d.totalMistakes),
          onComplete: (d) => {
            setMode("done");
            onCompleteRef.current?.(d.totalMistakes);
          },
        });
      } else if (autoAnimate) {
        setMode("animating");
        void w.animateCharacter({ onComplete: () => !cancelled && setMode("idle") });
      }
    });

    return () => {
      cancelled = true;
      writer.current = null;
    };
  }, [char, size, autoAnimate, exam]);

  const animate = useCallback(() => {
    const w = writer.current;
    if (!w) return;
    w.cancelQuiz();
    w.showCharacter();
    setMode("animating");
    void w.animateCharacter({ onComplete: () => setMode("idle") });
  }, []);

  const quiz = useCallback(() => {
    const w = writer.current;
    if (!w) return;
    setMistakes(0);
    setMode("quiz");
    w.hideCharacter();
    void w.quiz({
      onMistake: (d) => setMistakes(d.totalMistakes),
      onComplete: (d) => {
        setMode("done");
        onCompleteRef.current?.(d.totalMistakes);
      },
    });
  }, []);

  const toggleOutline = useCallback(() => {
    const w = writer.current;
    if (!w) return;
    setOutline((o) => {
      if (o) w.hideOutline();
      else w.showOutline();
      return !o;
    });
  }, []);

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div className="mi-grid relative rounded-2xl border-2 border-brand-muted bg-card" style={{ width: size, height: size }}>
        <div ref={host} className="absolute inset-0 touch-none" />
        {failed && !exam && (
          <div className="absolute inset-0 grid place-items-center font-kai text-[8rem] text-ink-faint" style={{ fontSize: size * 0.6 }}>
            {char}
          </div>
        )}
        {failed && exam && <div className="absolute inset-0 grid place-items-center px-4 text-center text-sm text-ink-faint">Không tải được dữ liệu nét chữ.</div>}
        {mode === "done" && exam && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 animate-pop rounded-full bg-indigo px-3 py-1 text-xs font-bold whitespace-nowrap text-white shadow-card">
            Đã viết xong
          </div>
        )}
        {mode === "done" && !exam && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 animate-pop rounded-full bg-jade px-3 py-1 text-xs font-bold whitespace-nowrap text-white shadow-card">
            {mistakes === 0 ? "Hoàn hảo! 🎉" : `Xong · ${mistakes} lỗi`}
          </div>
        )}
        {mode === "quiz" && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-1 text-xs font-bold whitespace-nowrap text-white">
            Viết theo thứ tự nét · {mistakes} lỗi
          </div>
        )}
      </div>
      {controls && !exam && !failed && (
        <div className="flex items-center gap-2">
          <button type="button" onClick={animate} className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-card px-3 text-sm font-semibold hover:bg-paper-2">
            <Play className="size-4 text-brand" /> Xem nét
          </button>
          <button type="button" onClick={quiz} className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-brand px-3 text-sm font-semibold text-white hover:brightness-110">
            {mode === "done" ? <RotateCcw className="size-4" /> : <PenLine className="size-4" />}
            {mode === "done" ? "Viết lại" : "Tập viết"}
          </button>
          <button
            type="button"
            onClick={toggleOutline}
            title={outline ? "Ẩn chữ mờ" : "Hiện chữ mờ"}
            className="inline-grid size-9 place-items-center rounded-xl border border-line bg-card hover:bg-paper-2"
          >
            {outline ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
          </button>
        </div>
      )}
    </div>
  );
}
