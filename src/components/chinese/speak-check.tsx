"use client";

import { Loader2, Mic, Square } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getRecognition, stopSpeaking, type Recognition } from "@/lib/audio";
import type { SpeechGrade } from "@/lib/speech-grade";
import { cn } from "@/lib/utils";
import { Pinyin } from "./pinyin";

const noop = () => () => {};

type State =
  | { kind: "idle" }
  | { kind: "starting" }
  | { kind: "listening" }
  | { kind: "grading" }
  | { kind: "result"; grade: SpeechGrade }
  | { kind: "error"; msg: string; unheard?: boolean };

/** Lỗi của trình duyệt → lời nhắc học viên hiểu được */
const ERRORS: Record<string, string> = {
  "not-allowed": "Bạn cần cho phép dùng micro: bấm biểu tượng ổ khoá cạnh thanh địa chỉ → Micro → Cho phép.",
  "service-not-allowed": "Trình duyệt này không cho dùng nhận dạng giọng nói. Hãy mở web bằng Chrome, Edge hoặc Safari.",
  "audio-capture": "Không tìm thấy micro. Kiểm tra micro đã cắm và được chọn trong cài đặt trình duyệt.",
  network: "Không kết nối được dịch vụ nhận dạng giọng nói. Kiểm tra mạng, hoặc mở web bằng Chrome hay Edge.",
  "language-not-supported": "Trình duyệt này chưa nhận dạng được tiếng Trung. Hãy dùng Chrome hoặc Edge.",
};
const NO_SOUND = "Không nghe thấy tiếng. Hãy nói to hơn hoặc lại gần micro.";
const NOT_RECOGNIZED = "Chưa nhận ra. Hãy đọc chậm và rõ hơn.";

/** Chrome tự dừng khi im lặng; phòng khi dịch vụ không phản hồi */
const STOP_AFTER_MS = 10_000;
const GIVE_UP_AFTER_MS = 14_000;

/**
 * "Nói theo": nhận dạng giọng nói của trình duyệt (Chrome/Edge/Safari) rồi chấm theo pinyin (lib/speech-grade).
 * Trình duyệt không hỗ trợ → tự ẩn.
 */
export function SpeakCheck({ target, className, compact }: { target: string; className?: string; compact?: boolean }) {
  const supported = useSyncExternalStore(noop, () => !!getRecognition(), () => false);
  // Kết quả gắn với câu đang luyện: đổi câu → tự về trạng thái ban đầu
  const [entry, setEntry] = useState<{ target: string; state: State }>({ target, state: { kind: "idle" } });
  const state: State = entry.target === target ? entry.state : { kind: "idle" };
  const setState = (s: State) => setEntry({ target, state: s });
  const recRef = useRef<Recognition | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(
    () => () => {
      clearTimers();
      recRef.current?.abort();
    },
    [],
  );

  if (!supported) return null;

  function start() {
    const Ctor = getRecognition();
    if (!Ctor) return;
    stopSpeaking(); // đang phát mẫu thì tắt, để micro không thu lại tiếng loa
    // Tải bộ chấm (kèm từ điển pinyin) song song với lúc học viên nói
    const graderP = import("@/lib/speech-grade");

    const rec = new Ctor();
    rec.lang = "zh-CN";
    rec.interimResults = true; // từ một âm: máy hay đoán ra ở kết quả tạm rồi trả kết quả cuối rỗng
    rec.maxAlternatives = 1; // chỉ chấm phương án máy tin nhất, không chọn phương án "giống đáp án" mà học viên không nói
    rec.continuous = false;
    recRef.current = rec;

    let finalText = "";
    let interimText = "";
    let sawSpeech = false;
    let errorCode = "";
    let cancelled = false;
    /** Đã tự huỷ vì dịch vụ không phản hồi: sự kiện kết thúc đến sau không được ghi đè thông báo */
    let gaveUp = false;

    rec.onaudiostart = () => setState({ kind: "listening" });
    rec.onspeechstart = () => {
      sawSpeech = true;
    };
    rec.onresult = (e) => {
      const all = Array.from(e.results);
      const text = all.map((r) => r[0]?.transcript ?? "").join("");
      if (all.length > 0 && all[all.length - 1].isFinal) finalText = text;
      else interimText = text;
    };
    rec.onerror = (e) => {
      if (e.error === "aborted") cancelled = true;
      else errorCode = e.error;
    };
    rec.onend = () => {
      clearTimers();
      recRef.current = null;
      if (gaveUp) return;
      if (cancelled) return setState({ kind: "idle" });
      const text = (finalText || interimText).trim();
      if (text) {
        setState({ kind: "grading" });
        void graderP
          .then(({ gradeSpeech }) => setState({ kind: "result", grade: gradeSpeech(target, text) }))
          .catch(() => setState({ kind: "error", msg: "Chưa chấm được, kiểm tra mạng rồi thử lại." }));
        return;
      }
      if (errorCode && ERRORS[errorCode]) return setState({ kind: "error", msg: ERRORS[errorCode] });
      setState({ kind: "error", msg: sawSpeech ? NOT_RECOGNIZED : NO_SOUND, unheard: true });
    };

    timers.current.push(
      setTimeout(() => rec.stop(), STOP_AFTER_MS),
      setTimeout(() => {
        // Dịch vụ không trả lời: bỏ, báo lỗi
        gaveUp = true;
        rec.abort();
        recRef.current = null;
        setState({ kind: "error", msg: "Dịch vụ nhận dạng không phản hồi. Thử lại sau ít phút." });
      }, GIVE_UP_AFTER_MS),
    );

    setState({ kind: "starting" });
    try {
      rec.start();
    } catch {
      clearTimers();
      setState({ kind: "error", msg: "Chưa bật được micro, thử lại nhé." });
    }
  }

  function onClick() {
    if (state.kind === "listening") recRef.current?.stop(); // nói xong bấm dừng: vẫn chấm phần đã nghe
    else if (state.kind === "starting") recRef.current?.abort();
    else if (state.kind !== "grading") start();
  }

  const busy = state.kind === "starting" || state.kind === "listening" || state.kind === "grading";
  const singleSyllable = [...target.replace(/[^\p{Script=Han}]/gu, "")].length === 1;
  const showTip =
    singleSyllable && ((state.kind === "error" && state.unheard) || (state.kind === "result" && state.grade.verdict === "wrong"));

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <button
        type="button"
        onClick={onClick}
        disabled={state.kind === "grading"}
        aria-live="polite"
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-sm font-semibold transition-colors",
          state.kind === "listening" ? "border-brand bg-brand text-white" : busy ? "border-line bg-paper-2 text-ink-soft" : "border-line bg-card text-ink hover:bg-paper-2",
        )}
      >
        {state.kind === "listening" ? (
          <>
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-white" />
            </span>
            Mời nói…
            <Square className="size-3.5 fill-current" aria-label="Dừng" />
          </>
        ) : state.kind === "starting" ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Đang mở micro…
          </>
        ) : state.kind === "grading" ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Đang chấm…
          </>
        ) : (
          <>
            <Mic className="size-4 text-brand" /> {compact ? "Nói" : "Nói theo"}
          </>
        )}
      </button>

      {state.kind === "result" && <Verdict grade={state.grade} />}
      {state.kind === "error" && <span className="text-sm text-ink-soft">{state.msg}</span>}
      {showTip && (
        <span className="basis-full text-xs text-ink-faint">
          Mẹo: từ một âm, hãy đọc rõ và hơi kéo dài, hoặc đọc trong một câu ngắn có từ này. Máy vẫn chấm đúng từ đó.
        </span>
      )}
    </div>
  );
}

function Verdict({ grade }: { grade: SpeechGrade }) {
  const box = "animate-pop rounded-xl px-2.5 py-1 text-sm font-semibold";
  switch (grade.verdict) {
    case "correct":
      return <span className={cn(box, "bg-jade-soft text-jade")}>Chuẩn rồi!</span>;
    case "tone":
      return (
        <span className={cn(box, "bg-gold-soft text-gold")}>
          Đúng âm, có thể sai thanh · máy nghe thành <Pinyin text={grade.heard} />, mẫu là <Pinyin text={grade.expected} />
        </span>
      );
    case "close":
      return (
        <span className={cn(box, "bg-gold-soft text-gold")}>
          Gần đúng · máy nghe thành <Pinyin text={grade.heard} />
        </span>
      );
    default:
      // Câu sai: không hiện chữ máy nghe được (có thể là từ không phù hợp), chỉ nhắc nghe lại mẫu
      return <span className={cn(box, "bg-brand-soft text-brand")}>Chưa đúng · nghe mẫu rồi thử lại nhé</span>;
  }
}
