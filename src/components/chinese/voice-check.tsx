"use client";

import { Volume2, VolumeX, X } from "lucide-react";
import { useEffect, useState } from "react";
import { getVoice, speak } from "@/lib/audio";

const DISMISS_KEY = "ntt-voice-notice-dismissed";

type Problem = "no-speech" | "no-voice";

/** Hướng dẫn cài giọng tiếng Trung theo loại máy */
function guideFor(ua: string): string {
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && "ontouchend" in document))
    return "Trên iPhone/iPad: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Trung (Trung Quốc đại lục), tải một giọng về rồi mở lại trang.";
  if (/Android/i.test(ua))
    return "Trên Android: cài hoặc cập nhật ứng dụng “Dịch vụ lời nói của Google” trên CH Play, rồi trong Cài đặt → Chuyển văn bản thành giọng nói, tải dữ liệu giọng Tiếng Trung và mở lại trang.";
  if (/Windows/i.test(ua))
    return "Trên Windows: mở trang bằng Microsoft Edge (có sẵn giọng tiếng Trung), hoặc vào Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng nói → Tiếng Trung (Giản thể).";
  if (/Macintosh/i.test(ua))
    return "Trên Mac: Cài đặt hệ thống → Trợ năng → Nội dung được đọc → Giọng hệ thống → Quản lý giọng → thêm một giọng Tiếng Trung (Trung Quốc đại lục).";
  return "Hãy dùng Chrome hoặc Edge bản mới, trên máy có cài giọng đọc tiếng Trung.";
}

/**
 * Báo cho học viên khi máy không phát được tiếng Trung (chưa có file thu âm nên web dùng giọng đọc của máy).
 * Không có giọng tiếng Trung thì trình duyệt đọc bằng giọng khác hoặc im lặng – học viên cần biết để cài thêm.
 */
export function VoiceCheck() {
  const [problem, setProblem] = useState<Problem | null>(null);
  const [guide, setGuide] = useState("");

  useEffect(() => {
    let cancelled = false;
    try {
      if (localStorage.getItem(DISMISS_KEY)) return;
    } catch {
      /* chế độ riêng tư: vẫn kiểm tra */
    }
    const ua = navigator.userAgent;
    if (!("speechSynthesis" in window)) {
      // setTimeout: không đổi state ngay trong effect
      const t = setTimeout(() => {
        setGuide(guideFor(ua));
        setProblem("no-speech");
      }, 0);
      return () => clearTimeout(t);
    }
    void getVoice().then((v) => {
      if (cancelled || v) return;
      setGuide(guideFor(ua));
      setProblem("no-voice");
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!problem) return null;

  function dismiss() {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* bỏ qua */
    }
    setProblem(null);
  }

  return (
    <div role="status" className="mb-6 flex items-start gap-3 rounded-2xl border border-gold/40 bg-gold-soft px-4 py-3 text-sm">
      <VolumeX className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="font-bold">
          {problem === "no-speech" ? "Trình duyệt này không đọc được thành tiếng" : "Máy của bạn chưa có giọng đọc tiếng Trung"}
        </p>
        <p className="mt-0.5 text-ink-soft">
          {problem === "no-speech"
            ? "Phần nghe sẽ không có âm thanh. Hãy mở web bằng Chrome, Edge hoặc Safari bản mới."
            : "Âm thanh có thể sai giọng hoặc không phát."}{" "}
          {guide}
        </p>
        {problem === "no-voice" && (
          <button
            type="button"
            onClick={() => void speak("你好，我们一起学中文吧！")}
            className="mt-2 inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"
          >
            <Volume2 className="size-4" /> Nghe thử
          </button>
        )}
      </div>
      <button type="button" onClick={dismiss} className="grid size-8 shrink-0 place-items-center rounded-lg text-ink-faint hover:bg-paper-2 hover:text-ink" aria-label="Đã hiểu, ẩn thông báo">
        <X className="size-4" />
      </button>
    </div>
  );
}
