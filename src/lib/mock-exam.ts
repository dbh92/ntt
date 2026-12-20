/**
 * Đề thi thử HSK 1 / HSK 2 / HSK 3.
 *
 * Bám cấu trúc đề thật: hai phần Nghe và Đọc, mỗi phần quy về 100 điểm, tổng 200, đạt từ 120.
 * Đề thật có câu hỏi bằng tranh; nội dung chưa có tranh nên thay bằng dạng tương đương (chọn nghĩa).
 * Đề sinh từ từ vựng, hội thoại và câu ví dụ trong bài của cấp đó, nên không cần soạn thêm nội dung.
 */
import type { Dialogue, HskLesson, Sentence, Word } from "@/content/types";
import { syllablesOf } from "./pinyin";
import { shuffle } from "./utils";

export type ExamLevel = "hsk1" | "hsk2" | "hsk3";
export type ExamSection = "listening" | "reading";
export type ExamPartId = "L1" | "L2" | "L3" | "R1" | "R2" | "R3";

export type ExamPart = {
  id: ExamPartId;
  section: ExamSection;
  /** Tên ngắn, dùng ở phần nhận xét kết quả */
  title: string;
  instruction: string;
  count: number;
};

export type ExamSpec = {
  level: ExamLevel;
  title: string;
  minutes: number;
  parts: ExamPart[];
};

export type ExamOption = { id: string; zh?: string; pinyin?: string; vi?: string };

export type ExamItem = {
  id: string;
  part: ExamPartId;
  section: ExamSection;
  /** Câu nghe: văn bản để phát âm (không hiện chữ) */
  audio?: string;
  /** Câu đọc: đề bài. Câu điền từ có "（　）" ở chỗ trống */
  zh?: string;
  pinyin?: string;
  options: ExamOption[];
  answerId: string;
  /** Hiện khi xem đáp án */
  reveal: { zh: string; pinyin?: string; vi?: string };
  /** Từ được hỏi: trả lời sai thì đưa về hàng ôn tập */
  wordId?: string;
};

/** Ký hiệu chỗ trống trong câu điền từ */
export const BLANK = "（　）";
export const MAX_SCORE = 200;
export const PASS_TOTAL = 120;
/** Số lần được nghe mỗi câu, như đề thật */
export const MAX_PLAYS = 2;

const LISTENING = {
  L1: { title: "Nghe từ", instruction: "Nghe từ, chọn nghĩa đúng" },
  L2: { title: "Nghe câu", instruction: "Nghe câu, chọn nghĩa đúng" },
  L3: { title: "Nghe hỏi – đáp", instruction: "Nghe câu hỏi, chọn câu trả lời phù hợp" },
} as const;
const READING = {
  R1: { title: "Đọc từ", instruction: "Đọc từ, chọn nghĩa đúng" },
  R2: { title: "Đọc hỏi – đáp", instruction: "Đọc câu hỏi, chọn câu trả lời phù hợp" },
  R3: { title: "Điền từ", instruction: "Chọn từ điền vào chỗ trống" },
} as const;

function parts(l: [number, number, number], r: [number, number, number]): ExamPart[] {
  return [
    { id: "L1", section: "listening", count: l[0], ...LISTENING.L1 },
    { id: "L2", section: "listening", count: l[1], ...LISTENING.L2 },
    { id: "L3", section: "listening", count: l[2], ...LISTENING.L3 },
    { id: "R1", section: "reading", count: r[0], ...READING.R1 },
    { id: "R2", section: "reading", count: r[1], ...READING.R2 },
    { id: "R3", section: "reading", count: r[2], ...READING.R3 },
  ];
}

/**
 * Số câu và thời gian theo đề thật: HSK 1 có 40 câu (20 nghe, 20 đọc), HSK 2 có 60 câu (35 nghe, 25 đọc).
 * HSK 3 mới có 70 câu: Nghe 35, Đọc 25, Viết 10. Phần Viết (viết chữ theo pinyin, đặt câu theo tranh) chưa làm được,
 * nên đề thi thử HSK 3 chỉ gồm Nghe và Đọc; thời gian 65 phút là ước lượng cho hai phần này.
 */
export const EXAMS: Record<ExamLevel, ExamSpec> = {
  hsk1: { level: "hsk1", title: "Thi thử HSK 1", minutes: 35, parts: parts([7, 7, 6], [6, 7, 7]) },
  hsk2: { level: "hsk2", title: "Thi thử HSK 2", minutes: 50, parts: parts([10, 13, 12], [5, 10, 10]) },
  hsk3: { level: "hsk3", title: "Thi thử HSK 3", minutes: 65, parts: parts([10, 13, 12], [5, 10, 10]) },
};

/** Chữ số Hán của từng cấp, dùng làm biểu tượng đề */
export const EXAM_NUMERAL: Record<ExamLevel, string> = { hsk1: "一", hsk2: "二", hsk3: "三" };

export const EXAM_LEVELS = Object.keys(EXAMS) as ExamLevel[];

export function isExamLevel(v: unknown): v is ExamLevel {
  return typeof v === "string" && v in EXAMS;
}

export function sectionSize(level: ExamLevel, section: ExamSection): number {
  return EXAMS[level].parts.filter((p) => p.section === section).reduce((n, p) => n + p.count, 0);
}

export type ExamScore = { listening: number; reading: number; total: number; passed: boolean };

/** Quy số câu đúng về thang điểm của đề thật (mỗi phần 100 điểm) */
export function scoreExam(level: ExamLevel, listeningCorrect: number, readingCorrect: number): ExamScore {
  const scale = (correct: number, n: number) => Math.round((Math.max(0, Math.min(correct, n)) / n) * 100);
  const listening = scale(listeningCorrect, sectionSize(level, "listening"));
  const reading = scale(readingCorrect, sectionSize(level, "reading"));
  const total = listening + reading;
  return { listening, reading, total, passed: total >= PASS_TOTAL };
}

/* --------------------------------- Chất liệu --------------------------------- */

const HAN = /\p{Script=Han}|〇/gu;
const hanCount = (s: string) => s.match(HAN)?.length ?? 0;

/** Từ loại chính: "danh từ / động từ" → "danh từ" */
const mainPos = (w: Word) => (w.pos ?? "").split("/")[0].trim();

/**
 * Từ loại không dùng làm phương án nhiễu khi điền từ, vì điền vào thường vẫn ra câu đúng:
 * số từ ghép với số trong câu (她（二）十八岁), phó từ và động từ năng nguyện chen được trước động từ (我们（都）有…).
 */
const LOOSE_POS = new Set(["danh từ riêng", "số từ", "phó từ", "động từ năng nguyện"]);
const DISTRACTOR_POS_OK = (pos: string) => !LOOSE_POS.has(pos);

/** Câu trả lời kiểu có/không */
const YES_NO_REPLY = /^(是|不|对|没|有|会|能|可以|想|要)/;

type QaPair = { q: Sentence; a: Sentence; key: string };

/** Cặp hỏi – đáp liền nhau trong hội thoại: câu hỏi đủ rõ nghĩa khi đứng một mình (≥ 4 chữ) */
export function qaPairs(dialogues: Dialogue[]): QaPair[] {
  const out: QaPair[] = [];
  for (const d of dialogues)
    for (let i = 0; i + 1 < d.lines.length; i++) {
      const q = d.lines[i];
      const a = d.lines[i + 1];
      if (!/[？?]\s*$/.test(q.zh) || q.speaker === a.speaker) continue;
      if (hanCount(q.zh) < 4 || hanCount(a.zh) < 2) continue;
      out.push({ q, a, key: q.zh });
    }
  return out;
}

/**
 * Pinyin của câu với chỗ trống: mỗi chữ Hán ứng với một âm tiết (npm run content:check đảm bảo điều này).
 * Trả undefined nếu không khớp được.
 */
export function blankPinyin(zh: string, pinyin: string, start: number, length: number): string | undefined {
  const syl = syllablesOf(pinyin);
  const chars = [...zh];
  // Vị trí (theo số chữ Hán) của chỗ trống
  const before = hanCount(chars.slice(0, start).join(""));
  if (syl.length !== hanCount(zh)) return undefined;
  const out = [...syl.slice(0, before), BLANK, ...syl.slice(before + length)];
  return out.join(" ");
}

type BlankCandidate = { word: Word; sentence: Sentence; zh: string; pinyin?: string };

/** Câu điền từ: câu chứa từ đúng một lần, và từ không nằm trong một từ dài hơn có mặt trong câu (学 trong 学生) */
function blankCandidates(words: Word[], sentences: Sentence[], allWords: Word[]): BlankCandidate[] {
  const out: BlankCandidate[] = [];
  for (const word of words) {
    if (!mainPos(word) || mainPos(word) === "danh từ riêng" || hanCount(word.hanzi) !== [...word.hanzi].length) continue;
    const longer = allWords.filter((o) => o.hanzi !== word.hanzi && o.hanzi.includes(word.hanzi));
    for (const s of sentences) {
      const first = s.zh.indexOf(word.hanzi);
      if (first < 0 || s.zh.indexOf(word.hanzi, first + 1) >= 0) continue;
      if (longer.some((o) => s.zh.includes(o.hanzi))) continue;
      if (hanCount(s.zh) < word.hanzi.length + 2) continue;
      // Chỗ trống ở đầu câu: danh từ nào cũng làm chủ ngữ được (（菜）贵了！) → dễ có hai đáp án
      if (hanCount(s.zh.slice(0, first)) === 0) continue;
      // Trước 们: danh từ chỉ người nào cũng ghép được (姐姐们)
      if (s.zh[first + word.hanzi.length] === "们") continue;
      const start = [...s.zh.slice(0, first)].length;
      const chars = [...s.zh];
      const zh = [...chars.slice(0, start), BLANK, ...chars.slice(start + [...word.hanzi].length)].join("");
      out.push({ word, sentence: s, zh, pinyin: blankPinyin(s.zh, s.pinyin, start, [...word.hanzi].length) });
    }
  }
  return out;
}

/* ---------------------------------- Sinh đề ---------------------------------- */

/**
 * Sinh một đề thi thử.
 * @param lessons bài của cấp đang thi (nguồn câu hỏi)
 * @param pool mọi từ dùng làm phương án nhiễu (HSK 2 gồm cả từ HSK 1)
 */
export function buildMockExam(level: ExamLevel, lessons: HskLesson[], pool: Word[]): ExamItem[] {
  let uid = 0;
  const id = () => `${level}-${++uid}`;
  const spec = EXAMS[level];
  const count = (p: ExamPartId) => spec.parts.find((x) => x.id === p)!.count;

  const words = lessons.flatMap((l) => l.words);
  const dialogues = lessons.flatMap((l) => l.dialogues);
  const lines = dialogues.flatMap((d) => d.lines);
  const sentences: Sentence[] = [
    ...lines,
    ...lessons.flatMap((l) => l.grammar.flatMap((g) => g.examples)),
    ...words.flatMap((w) => (w.example ? [w.example] : [])),
  ];
  const allWords = [...new Map([...pool, ...words].map((w) => [w.id, w])).values()];

  // Mỗi từ, mỗi câu chỉ được hỏi một lần trong đề
  const usedWords = new Set<string>();
  const usedLines = new Set<string>();

  const meaningOptions = (answer: Word): ExamOption[] => {
    const seen = new Set([answer.meaning]);
    const out: Word[] = [];
    for (const w of shuffle(allWords)) {
      if (out.length >= 3) break;
      if (seen.has(w.meaning) || w.hanzi === answer.hanzi) continue;
      seen.add(w.meaning);
      out.push(w);
    }
    return shuffle([answer, ...out]).map((w) => ({ id: w.id, vi: w.meaning }));
  };

  const takeWords = (n: number) => {
    const picked: Word[] = [];
    for (const w of shuffle(words)) {
      if (picked.length >= n) break;
      if (usedWords.has(w.hanzi)) continue;
      usedWords.add(w.hanzi);
      picked.push(w);
    }
    return picked;
  };

  const items: ExamItem[] = [];

  // ---- Nghe 1: nghe từ, chọn nghĩa
  for (const w of takeWords(count("L1")))
    items.push({
      id: id(),
      part: "L1",
      section: "listening",
      audio: w.hanzi,
      options: meaningOptions(w),
      answerId: w.id,
      reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
      wordId: w.id,
    });

  // ---- Nghe 2: nghe câu, chọn nghĩa
  const sentenceLines = shuffle(lines.filter((l) => hanCount(l.zh) >= 4 && hanCount(l.zh) <= 14));
  let made = 0;
  for (const line of sentenceLines) {
    if (made >= count("L2")) break;
    if (usedLines.has(line.zh)) continue;
    const seen = new Set([line.vi]);
    const others: string[] = [];
    for (const o of shuffle(lines)) {
      if (others.length >= 3) break;
      if (seen.has(o.vi)) continue;
      seen.add(o.vi);
      others.push(o.vi);
    }
    if (others.length < 3) continue;
    usedLines.add(line.zh);
    made++;
    items.push({
      id: id(),
      part: "L2",
      section: "listening",
      audio: line.zh,
      options: shuffle([{ id: "answer", vi: line.vi }, ...others.map((vi, i) => ({ id: `o${i}`, vi }))]),
      answerId: "answer",
      reveal: { zh: line.zh, pinyin: line.pinyin, vi: line.vi },
    });
  }

  // ---- Hỏi – đáp (Nghe 3 và Đọc 2): 3 phương án như đề thật
  const pairs = shuffle(qaPairs(dialogues));
  const qaItem = (part: "L3" | "R2", p: QaPair): ExamItem | null => {
    const wrong: Sentence[] = [];
    const seen = new Set([p.a.zh]);
    // Câu hỏi có/không (…吗？): câu trả lời mở đầu bằng 是/不/对… hợp với gần như mọi câu hỏi loại này → không làm phương án nhiễu
    const yesNo = /吗[？?]\s*$/.test(p.q.zh);
    for (const o of shuffle(pairs)) {
      if (wrong.length >= 2) break;
      if (o.key === p.key || seen.has(o.a.zh) || o.a.zh === p.q.zh) continue;
      if (yesNo && YES_NO_REPLY.test(o.a.zh)) continue;
      seen.add(o.a.zh);
      wrong.push(o.a);
    }
    if (wrong.length < 2) return null;
    const options = shuffle([
      { id: "answer", zh: p.a.zh, pinyin: p.a.pinyin, vi: p.a.vi },
      ...wrong.map((s, i) => ({ id: `o${i}`, zh: s.zh, pinyin: s.pinyin, vi: s.vi })),
    ]);
    const base = { id: id(), part, options, answerId: "answer", reveal: { zh: `${p.q.zh} ${p.a.zh}`, pinyin: `${p.q.pinyin} ${p.a.pinyin}`, vi: `${p.q.vi} – ${p.a.vi}` } };
    return part === "L3"
      ? { ...base, section: "listening", audio: p.q.zh }
      : { ...base, section: "reading", zh: p.q.zh, pinyin: p.q.pinyin };
  };
  for (const part of ["L3", "R2"] as const) {
    let n = 0;
    for (const p of pairs) {
      if (n >= count(part)) break;
      if (usedLines.has(p.q.zh)) continue;
      const item = qaItem(part, p);
      if (!item) continue;
      usedLines.add(p.q.zh);
      n++;
      items.push(item);
    }
  }

  // ---- Đọc 1: đọc từ, chọn nghĩa
  for (const w of takeWords(count("R1")))
    items.push({
      id: id(),
      part: "R1",
      section: "reading",
      zh: w.hanzi,
      pinyin: w.pinyin,
      options: meaningOptions(w),
      answerId: w.id,
      reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
      wordId: w.id,
    });

  // ---- Đọc 3: điền từ. Phương án nhiễu khác từ loại với đáp án, để chỉ một từ đặt vào câu là đúng ngữ pháp
  const candidates = shuffle(blankCandidates(words, sentences, allWords));
  const usedSentences = new Set<string>();
  made = 0;
  for (const c of candidates) {
    if (made >= count("R3")) break;
    if (usedWords.has(c.word.hanzi) || usedSentences.has(c.sentence.zh)) continue;
    const pos = mainPos(c.word);
    const wrong: Word[] = [];
    const seen = new Set([c.word.hanzi]);
    for (const w of shuffle(allWords)) {
      if (wrong.length >= 3) break;
      const p = mainPos(w);
      if (!p || p === pos || !DISTRACTOR_POS_OK(p) || seen.has(w.hanzi) || c.sentence.zh.includes(w.hanzi)) continue;
      // Không chọn hai phương án nhiễu cùng từ loại: đề đa dạng hơn
      if (wrong.some((x) => mainPos(x) === p)) continue;
      seen.add(w.hanzi);
      wrong.push(w);
    }
    if (wrong.length < 3) continue;
    usedWords.add(c.word.hanzi);
    usedSentences.add(c.sentence.zh);
    made++;
    items.push({
      id: id(),
      part: "R3",
      section: "reading",
      zh: c.zh,
      pinyin: c.pinyin,
      options: shuffle([c.word, ...wrong]).map((w) => ({ id: w.id, zh: w.hanzi, pinyin: w.pinyin })),
      answerId: c.word.id,
      reveal: { zh: c.sentence.zh, pinyin: c.sentence.pinyin, vi: c.sentence.vi },
      wordId: c.word.id,
    });
  }

  // Giữ thứ tự phần như đề thật; trong mỗi phần thì xáo
  const order: ExamPartId[] = ["L1", "L2", "L3", "R1", "R2", "R3"];
  return order.flatMap((p) => shuffle(items.filter((i) => i.part === p)));
}

/* ------------------------------- Kết quả theo phần ------------------------------- */

export type PartResult = { part: ExamPart; correct: number; total: number };

export function partResults(level: ExamLevel, items: ExamItem[], answers: Record<string, string>): PartResult[] {
  return EXAMS[level].parts.map((part) => {
    const its = items.filter((i) => i.part === part.id);
    return { part, total: its.length, correct: its.filter((i) => answers[i.id] === i.answerId).length };
  });
}
