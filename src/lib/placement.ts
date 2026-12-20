/**
 * Kiểm tra đầu vào: học viên đã biết tiếng Trung làm bài để bỏ qua các bài dễ.
 *
 * Bài gồm các phần từ dễ đến khó (Pinyin → HSK 1 → HSK 2 → HSK 3). Mỗi phần vài câu chọn đáp án;
 * đạt phần này mới sang phần sau. Học viên bắt đầu học từ bài đầu tiên của phần chưa đạt.
 * Câu hỏi HSK lấy từ bộ sinh đề thi thử (src/lib/mock-exam.ts), câu Pinyin là nghe từ, chọn pinyin đúng thanh.
 */
import type { Word } from "@/content/types";
import { buildMockExam, type ExamItem, type ExamLevel, type PartKind, EXAMS } from "./mock-exam";
import { markTone, stripTones, syllablesOf, toneOf, type Tone } from "./pinyin";
import { shuffle } from "./utils";

export type PlacementStageId = "pinyin" | ExamLevel;

export type PlacementStage = {
  id: PlacementStageId;
  /** Tên phần */
  title: string;
  /** Trình độ khi đạt phần này */
  passedLabel: string;
  count: number;
  /** Số câu đúng tối thiểu để đạt */
  pass: number;
};

export const PLACEMENT_STAGES: PlacementStage[] = [
  { id: "pinyin", title: "Pinyin và thanh điệu", passedLabel: "Đã vững pinyin", count: 6, pass: 5 },
  { id: "hsk1", title: "HSK 1", passedLabel: "Trình độ HSK 1", count: 8, pass: 6 },
  { id: "hsk2", title: "HSK 2", passedLabel: "Trình độ HSK 2", count: 8, pass: 6 },
  { id: "hsk3", title: "HSK 3", passedLabel: "Trình độ HSK 3", count: 8, pass: 6 },
];

export function isPlacementStage(v: unknown): v is PlacementStageId {
  return typeof v === "string" && PLACEMENT_STAGES.some((s) => s.id === v);
}

export function stageIndex(id: PlacementStageId): number {
  return PLACEMENT_STAGES.findIndex((s) => s.id === id);
}

/**
 * Phần học viên bắt đầu học, theo số phần đã đạt liên tiếp từ đầu.
 * null = đạt hết, đã vững cả HSK 3.
 */
export function startStage(passedCount: number): PlacementStageId | null {
  return PLACEMENT_STAGES[passedCount]?.id ?? null;
}

/** Trình độ hiện tại theo số phần đã đạt */
export function levelLabel(passedCount: number): string {
  return passedCount === 0 ? "Mới bắt đầu" : PLACEMENT_STAGES[passedCount - 1].passedLabel;
}

/* --------------------------------- Phần Pinyin --------------------------------- */

const MAIN: Tone[] = [1, 2, 3, 4];

/** Đổi thanh của một âm tiết (giữ chữ hoa đầu nếu có) */
function retone(syllable: string, tone: Tone): string {
  const base = stripTones(syllable);
  const out = markTone(base, tone);
  return syllable[0] !== syllable[0].toLowerCase() ? out[0].toUpperCase() + out.slice(1) : out;
}

/**
 * Câu Pinyin: nghe một từ (máy đọc chữ Hán), chọn pinyin đúng thanh trong 4 phương án.
 * Phương án nhiễu cùng âm, khác thanh, nên phải nghe ra thanh điệu mới chọn đúng.
 */
export function pinyinItems(words: Word[], n: number): ExamItem[] {
  const usable = words.filter((w) => {
    const syl = syllablesOf(w.pinyin);
    return /^\p{Script=Han}{1,2}$/u.test(w.hanzi) && syl.length === [...w.hanzi].length && syl.every((s) => toneOf(s) !== 5);
  });
  const items: ExamItem[] = [];
  const seen = new Set<string>();
  for (const w of shuffle(usable)) {
    if (items.length >= n) break;
    if (seen.has(w.pinyin)) continue;
    const syl = syllablesOf(w.pinyin);
    const answer = syl.join(" ");
    const options = new Set([answer]);
    for (let tries = 0; options.size < 4 && tries < 40; tries++) {
      // Đổi thanh một âm tiết (đôi khi cả hai) để ra phương án khác
      const k = Math.floor(Math.random() * syl.length);
      const both = syl.length === 2 && Math.random() < 0.3;
      const variant = syl.map((s, i) => (i === k || both ? retone(s, MAIN.filter((t) => t !== toneOf(s))[Math.floor(Math.random() * 3)]) : s));
      options.add(variant.join(" "));
    }
    if (options.size < 4) continue;
    seen.add(w.pinyin);
    items.push({
      id: `pinyin-${items.length + 1}`,
      part: "L1",
      section: "listening",
      type: "choice",
      audio: w.hanzi,
      options: shuffle([...options]).map((p, i) => ({ id: p === answer ? "answer" : `o${i}`, pinyin: p })),
      answerId: "answer",
      reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
      wordId: w.id,
    });
  }
  return items;
}

/* ---------------------------------- Phần HSK ---------------------------------- */

/** Dạng câu dùng trong kiểm tra đầu vào: ngắn, chọn đáp án */
const HSK_KINDS: PartKind[] = ["word-meaning", "sentence-meaning", "reply", "mention", "fill-blank"];

/**
 * Câu của một phần HSK: lấy từ một đề thi thử của cấp đó, xen kẽ các dạng câu cho đa dạng,
 * ưu tiên câu đọc (ít nhất 2 câu nghe nếu có).
 */
export function hskItems(level: ExamLevel, items: ExamItem[], n: number): ExamItem[] {
  const kindOf = new Map(EXAMS[level].parts.map((p) => [p.id, p.kind]));
  const usable = items.filter((i) => i.type === "choice" && HSK_KINDS.includes(kindOf.get(i.part)!));
  const groups = [...new Set(usable.map((i) => i.part))].map((p) => shuffle(usable.filter((i) => i.part === p)));
  const out: ExamItem[] = [];
  // Lấy lần lượt mỗi phần một câu cho đến đủ
  while (out.length < n && groups.some((g) => g.length)) {
    for (const g of groups) {
      const it = g.shift();
      if (it && out.length < n) out.push(it);
    }
  }
  // Câu nghe trước, câu đọc sau, như đề thật
  return [...out.filter((i) => i.section === "listening"), ...out.filter((i) => i.section !== "listening")];
}

/**
 * Sinh câu cho một phần.
 * @param sources bài và từ của mỗi cấp (nguồn câu hỏi, phương án nhiễu)
 */
export function buildStage(stage: PlacementStageId, sources: (level: ExamLevel) => { lessons: Parameters<typeof buildMockExam>[1]; pool: Word[] }): ExamItem[] {
  const spec = PLACEMENT_STAGES[stageIndex(stage)];
  if (stage === "pinyin") return pinyinItems(sources("hsk1").pool, spec.count);
  const { lessons, pool } = sources(stage);
  return hskItems(stage, buildMockExam(stage, lessons, pool), spec.count);
}
