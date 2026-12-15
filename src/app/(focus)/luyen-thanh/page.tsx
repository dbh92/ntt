import type { Metadata } from "next";
import { Suspense } from "react";
import chart from "@/content/generated/pinyin-chart.json";
import { hskLessons } from "@/content";
import { getCurrentUser } from "@/server/data";
import { stripTones, syllablesOf, toneOf } from "@/lib/pinyin";
import { isPairCandidate, MAIN_TONES, type MainTone, type TonePairWord, type ToneSyllable } from "@/lib/tone-drill";
import { ToneDrill } from "@/components/review/tone-drill";
import { Skeleton } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Luyện tai thanh điệu",
  description: "Nghe một âm, chọn đúng thanh. Bài luyện ghi nhớ bạn hay nhầm thanh nào (thanh 2 và thanh 3 chẳng hạn) để hỏi lại nhiều hơn.",
};

type ChartJson = Record<string, Partial<Record<"1" | "2" | "3" | "4", { char: string; pinyin: string; common?: boolean }>>>;

/** Âm tiết có đủ 4 thanh và cả 4 chữ đều thông dụng → máy đọc đúng thanh */
function toneSyllables(): ToneSyllable[] {
  const out: ToneSyllable[] = [];
  for (const [syllable, tones] of Object.entries(chart as ChartJson)) {
    const entries = MAIN_TONES.map((t) => tones[String(t) as "1"]);
    if (entries.some((e) => !e || !e.common)) continue;
    out.push({ syllable, tones: Object.fromEntries(MAIN_TONES.map((t, i) => [t, { char: entries[i]!.char, pinyin: entries[i]!.pinyin }])) as ToneSyllable["tones"] });
  }
  return out;
}

export default function ToneDrillPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl space-y-4 px-4 pt-24">
          <Skeleton className="h-3 rounded-full" />
          <Skeleton className="h-[28rem] rounded-[2rem]" />
        </div>
      }
    >
      <ToneDrillGate />
    </Suspense>
  );
}

async function ToneDrillGate() {
  const me = await getCurrentUser();
  const words: TonePairWord[] = [];
  // Bài này chỉ nghe thanh, không lộ nội dung bài học → dùng từ của mọi bài cho cả tài khoản miễn phí
  for (const lesson of hskLessons) {
    for (const w of lesson.words) {
      const syl = syllablesOf(w.pinyin).map((s) => ({ base: stripTones(s), tone: toneOf(s) }));
      if ([...w.hanzi].length !== 2 || !isPairCandidate(syl)) continue;
      words.push({
        id: w.id,
        hanzi: w.hanzi,
        pinyin: w.pinyin,
        meaning: w.meaning,
        bases: [syl[0].base, syl[1].base],
        tones: [syl[0].tone as MainTone, syl[1].tone as MainTone],
      });
    }
  }
  return <ToneDrill syllables={toneSyllables()} words={words} loggedIn={!!me} />;
}
