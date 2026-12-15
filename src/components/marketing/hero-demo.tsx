"use client";

import { AnimatePresence, motion } from "motion/react";
import { Flame, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { speak } from "@/lib/audio";
import { HanziWriterBox } from "@/components/chinese/hanzi-writer";
import { HanViet, Pinyin } from "@/components/chinese/pinyin";
import { ToneContour } from "@/components/chinese/tone-contour";

const WORDS = [
  { hanzi: "学生", pinyin: "xuésheng", hanViet: "học sinh", vi: "học sinh, sinh viên" },
  { hanzi: "老师", pinyin: "lǎoshī", hanViet: "lão sư", vi: "thầy giáo, cô giáo" },
  { hanzi: "中国", pinyin: "Zhōngguó", hanViet: "trung quốc", vi: "Trung Quốc" },
  { hanzi: "朋友", pinyin: "péngyou", hanViet: "bằng hữu", vi: "bạn bè" },
];

/** Thẻ minh hoạ ở hero: chữ Hán tự viết từng nét + âm Hán Việt + pinyin tô màu thanh điệu. */
export function HeroDemo() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % WORDS.length), 6500);
    return () => clearInterval(t);
  }, []);
  const w = WORDS[i];

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(circle_at_30%_20%,var(--brand-soft),transparent_60%),radial-gradient(circle_at_80%_80%,var(--gold-soft),transparent_55%)]" />
      <div className="rotate-1 rounded-[2.5rem] border border-line bg-card p-6 shadow-pop sm:p-8">
        <div className="flex justify-center gap-3">
          {[...w.hanzi].map((c, k) => (
            <HanziWriterBox key={`${i}-${k}`} char={c} size={150} autoAnimate controls={false} className="rounded-3xl" />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-5 text-center">
            <div className="flex items-center justify-center gap-3">
              <Pinyin text={w.pinyin} className="text-3xl" />
              <button
                type="button"
                onClick={() => void speak(w.hanzi)}
                className="grid size-10 place-items-center rounded-full bg-brand text-white shadow-[0_3px_0_var(--brand-strong)] active:translate-y-0.5"
                aria-label="Nghe"
              >
                <Volume2 className="size-5" />
              </button>
            </div>
            <div className="mt-3 flex items-center justify-center gap-2">
              <HanViet text={w.hanViet} />
              <span className="text-ink-soft">→ {w.vi}</span>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-5 flex justify-center gap-1.5">
          {WORDS.map((x, k) => (
            <button
              key={x.hanzi}
              type="button"
              onClick={() => setI(k)}
              className={`h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-brand" : "w-1.5 bg-line-strong"}`}
              aria-label={x.hanzi}
            />
          ))}
        </div>
      </div>

      {/* Huy hiệu: bật ra như dán sticker một lần rồi đứng yên, rê chuột thì phóng nhẹ */}
      <div className="absolute -top-5 -left-4 flex animate-sticker items-center gap-2 rounded-2xl border border-line bg-card px-3 py-2 shadow-card transition-[scale] duration-200 [--tilt:-4deg] [animation-delay:0.4s] hover:scale-110 sm:-left-10">
        <Flame className="size-5 fill-gold text-gold" />
        <span className="text-sm font-extrabold">12 ngày liên tiếp</span>
      </div>
      <div className="absolute -right-3 -bottom-6 flex animate-sticker items-center gap-2 rounded-2xl border border-line bg-card px-3 py-2 shadow-card transition-[scale] duration-200 [--tilt:3deg] [animation-delay:0.75s] hover:scale-110 sm:-right-8">
        <ToneContour tone={3} className="h-7 w-12" />
        <span className="text-sm leading-tight font-bold">
          Thanh 3<span className="block text-xs font-medium text-ink-soft">≈ dấu hỏi</span>
        </span>
      </div>
    </div>
  );
}
