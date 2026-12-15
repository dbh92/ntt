/**
 * Chấm phần "Nói theo": so câu máy nghe được với câu mẫu THEO PINYIN, không theo chữ Hán.
 *
 * - Chữ đồng âm tính là đúng: đọc "tā", máy ghi 她 thay vì 他 vẫn là đúng âm.
 * - Câu nghe được CHỨA câu mẫu là đúng: đọc "nǐ hǎo" cho từ 你 vẫn đúng (máy hay không nhận một âm đứng riêng).
 * - Đúng âm nhưng máy chọn chữ khác thanh (mẫu 买 mǎi, máy ghi 卖 mài) → báo "có thể sai thanh".
 *
 * Nhận dạng giọng nói của trình duyệt không chấm được thanh điệu thật sự; nó chỉ đoán từ.
 * Hai phía đều đổi sang pinyin bằng cùng một từ điển (pinyin-pro) nên biến điệu 一/不 khớp nhau.
 *
 * File này kéo theo từ điển pinyin-pro (~1 MB): chỉ import động khi học viên bấm "Nói theo".
 */
import { pinyin } from "pinyin-pro";
import { markTone, type Tone } from "./pinyin";

type Syl = { base: string; tone: number };

export type SpeechVerdict = "correct" | "tone" | "close" | "wrong";

export type SpeechGrade = {
  verdict: SpeechVerdict;
  /** Pinyin (có dấu) của phần máy nghe được để hiện cho học viên. Rỗng khi verdict = "wrong" (không hiện câu sai). */
  heard: string;
  /** Pinyin của câu mẫu */
  expected: string;
  /** Số âm tiết của câu mẫu (gợi ý riêng cho từ một âm) */
  targetSyllables: number;
};

/** Chữ Hán → âm tiết pinyin (bỏ dấu câu, chữ Latinh, số). Thanh nhẹ = 0. */
export function toSyllables(text: string): Syl[] {
  const arr = pinyin(text, { type: "array", toneType: "num", nonZh: "removed" }) as string[];
  return arr
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
    .map((s) => {
      const m = /^(.*?)([0-5])$/.exec(s);
      return m ? { base: m[1].replace(/v/g, "ü"), tone: Number(m[2]) } : { base: s, tone: 0 };
    });
}

const show = (syls: Syl[]) => syls.map((s) => markTone(s.base, (s.tone === 0 ? 5 : s.tone) as Tone)).join(" ");
/** Thanh nhẹ ở một phía thì không tính lệch thanh */
const toneOk = (a: Syl, b: Syl) => a.tone === b.tone || a.tone === 0 || b.tone === 0;

function lcs(a: Syl[], b: Syl[]): number {
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) dp[i][j] = a[i - 1].base === b[j - 1].base ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[a.length][b.length];
}

export function gradeSpeech(target: string, heardText: string): SpeechGrade {
  const t = toSyllables(target);
  const h = toSyllables(heardText);
  const expected = show(t);
  const base = { expected, targetSyllables: t.length };
  if (t.length === 0 || h.length === 0) return { verdict: "wrong", heard: "", ...base };

  // Tìm câu mẫu nằm liền trong câu nghe được (so âm, chưa so thanh). Ưu tiên chỗ khớp cả thanh.
  let toneMismatch: Syl[] | null = null;
  for (let i = 0; i + t.length <= h.length; i++) {
    const seg = h.slice(i, i + t.length);
    if (!seg.every((s, k) => s.base === t[k].base)) continue;
    if (seg.every((s, k) => toneOk(s, t[k]))) return { verdict: "correct", heard: show(seg), ...base };
    toneMismatch ??= seg;
  }
  if (toneMismatch) return { verdict: "tone", heard: show(toneMismatch), ...base };

  // Không chứa trọn câu mẫu: tính phần âm khớp so với độ dài câu mẫu (nói thêm chữ không bị trừ điểm)
  const ratio = lcs(t, h) / t.length;
  if (ratio >= 0.5) return { verdict: "close", heard: show(h), ...base };
  return { verdict: "wrong", heard: "", ...base };
}
