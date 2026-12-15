"use client";

import { Mic, MicOff } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getRecognition, similarity } from "@/lib/audio";
import { cn } from "@/lib/utils";

const noop = () => () => {};

type State = { kind: "idle" } | { kind: "listening" } | { kind: "result"; said: string; score: number } | { kind: "error"; msg: string };

/**
 * "Nói theo": dùng nhận dạng giọng nói của trình duyệt (Chrome/Edge) để kiểm tra người học nói đúng câu chưa.
 * Trình duyệt không hỗ trợ → tự ẩn.
 */
export function SpeakCheck({ target, className, compact }: { target: string; className?: string; compact?: boolean }) {
  const supported = useSyncExternalStore(noop, () => !!getRecognition(), () => false);
  // Kết quả gắn với câu đang luyện: đổi câu → tự về trạng thái ban đầu
  const [entry, setEntry] = useState<{ target: string; state: State }>({ target, state: { kind: "idle" } });
  const state: State = entry.target === target ? entry.state : { kind: "idle" };
  const setState = (u: State | ((prev: State) => State)) =>
    setEntry((e) => {
      const prev: State = e.target === target ? e.state : { kind: "idle" };
      return { target, state: typeof u === "function" ? u(prev) : u };
    });
  const recRef = useRef<{ abort(): void } | null>(null);

  useEffect(() => () => recRef.current?.abort(), []);

  if (!supported) return null;

  function start() {
    const Ctor = getRecognition();
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = "zh-CN";
    rec.interimResults = false;
    rec.maxAlternatives = 5;
    rec.continuous = false;
    recRef.current = rec;
    let got = false;
    rec.onresult = (e) => {
      got = true;
      const alts = Array.from(e.results[0] ?? []);
      let best = { said: alts[0]?.transcript ?? "", score: 0 };
      for (const a of alts) {
        const sc = similarity(a.transcript, target);
        if (sc > best.score) best = { said: a.transcript, score: sc };
      }
      setState({ kind: "result", ...best });
    };
    rec.onerror = (e) =>
      setState({
        kind: "error",
        msg: e.error === "not-allowed" ? "Bạn cần cho phép dùng micro." : e.error === "no-speech" ? "Không nghe thấy gì, thử lại nhé." : "Không nhận dạng được, thử lại nhé.",
      });
    rec.onend = () => setState((s) => (s.kind === "listening" && !got ? { kind: "error", msg: "Không nghe thấy gì, thử lại nhé." } : s));
    setState({ kind: "listening" });
    rec.start();
  }

  const listening = state.kind === "listening";
  const pct = state.kind === "result" ? Math.round(state.score * 100) : 0;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <button
        type="button"
        onClick={() => (listening ? recRef.current?.abort() : start())}
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-sm font-semibold transition-colors",
          listening ? "border-brand bg-brand text-white" : "border-line bg-card text-ink hover:bg-paper-2",
        )}
      >
        {listening ? <MicOff className="size-4" /> : <Mic className="size-4 text-brand" />}
        {listening ? "Đang nghe…" : compact ? "Nói" : "Nói theo"}
      </button>
      {state.kind === "result" && (
        <span
          className={cn(
            "animate-pop rounded-xl px-2.5 py-1 text-sm font-semibold",
            pct >= 85 ? "bg-jade-soft text-jade" : pct >= 50 ? "bg-gold-soft text-gold" : "bg-brand-soft text-brand",
          )}
        >
          {pct >= 85 ? "Chuẩn rồi! " : pct >= 50 ? "Gần đúng · " : "Chưa đúng · "}
          <span className="font-kai">“{state.said || "…"}”</span>
        </span>
      )}
      {state.kind === "error" && <span className="text-sm text-ink-soft">{state.msg}</span>}
    </div>
  );
}
