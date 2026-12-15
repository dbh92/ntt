"use client";

import { Volume2 } from "lucide-react";
import { useState } from "react";
import { speak } from "@/lib/audio";
import { cn } from "@/lib/utils";

/** Nút loa phát âm. Truyền `slow` để đọc chậm. */
export function SpeakButton({
  text,
  slow,
  size = "md",
  className,
  label,
}: {
  text: string;
  slow?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const dims = { sm: "size-8", md: "size-10", lg: "size-14" }[size];
  return (
    <button
      type="button"
      aria-label={label ?? `Nghe phát âm ${text}`}
      title={slow ? "Nghe chậm" : "Nghe"}
      onClick={(e) => {
        e.stopPropagation();
        void speak(text, { rate: slow ? 0.55 : 0.9, onStart: () => setPlaying(true), onEnd: () => setPlaying(false) });
      }}
      className={cn(
        "relative inline-grid shrink-0 place-items-center rounded-full border border-line bg-card text-brand transition-all hover:border-brand-muted hover:bg-brand-soft active:scale-95",
        playing && "border-brand bg-brand text-white",
        dims,
        className,
      )}
    >
      {slow ? <span className="text-[13px] leading-none">🐢</span> : <Volume2 className={size === "lg" ? "size-6" : "size-[18px]"} />}
      {playing && <span className="absolute inset-0 animate-ping rounded-full border-2 border-brand opacity-40" />}
    </button>
  );
}
