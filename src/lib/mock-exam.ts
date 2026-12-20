/**
 * Đề thi thử HSK 1 / HSK 2 / HSK 3 theo dạng đề HSK 3.0 (đề mẫu cuối sách bài tập 《新HSK教程》).
 *
 * - HSK 1: 40 câu, Nghe 4 phần × 5, Đọc 4 phần × 5.
 * - HSK 2: 60 câu, Nghe 25, Đọc 25, Viết 10.
 * - HSK 3: 70 câu, Nghe 30, Đọc 30, Viết 10.
 *
 * Mỗi phần (Nghe, Đọc, Viết) quy về 100 điểm; đạt từ 60% tổng điểm như cách chấm HSK trước đây
 * (sách chưa ghi cách chấm đề mới). Đề sinh từ từ vựng, hội thoại, câu ví dụ và bài sắp xếp câu trong bài
 * của cấp đó, nên không cần soạn thêm nội dung.
 *
 * Dạng thay thế (chưa có tranh minh hoạ riêng):
 * - Câu chọn tranh / nối tranh → chọn nghĩa tiếng Việt.
 * - HSK 2 “điền bộ kiện cho chữ” → chọn chữ còn thiếu trong từ.
 * - HSK 3 “nhìn tranh đặt câu với từ cho sẵn” → sắp xếp các từ thành câu.
 * - Câu hỏi về nội dung bài nghe → chọn từ được nhắc đến trong bài nghe.
 */
import type { ArrangeItem, Dialogue, HskLesson, Sentence, Word } from "@/content/types";
import { stripTones, syllablesOf } from "./pinyin";
import { shuffle } from "./utils";

export type ExamLevel = "hsk1" | "hsk2" | "hsk3";
export type ExamSection = "listening" | "reading" | "writing";
export type ExamPartId = "L1" | "L2" | "L3" | "L4" | "R1" | "R2" | "R3" | "R4" | "W1" | "W2";

/** Cách sinh câu của một phần */
export type PartKind =
  /** từ → nghĩa */
  | "word-meaning"
  /** câu → nghĩa */
  | "sentence-meaning"
  /** câu hỏi → câu trả lời phù hợp */
  | "reply"
  /** bài nghe → từ được nhắc đến */
  | "mention"
  /** điền từ vào chỗ trống */
  | "fill-blank"
  /** đoạn hội thoại → nội dung đúng */
  | "passage"
  /** chọn chữ còn thiếu trong từ */
  | "pick-char"
  /** viết chữ theo pinyin (vẽ nét trên màn hình) */
  | "write-char"
  /** sắp xếp từ thành câu */
  | "arrange";

export type ExamPart = {
  id: ExamPartId;
  section: ExamSection;
  kind: PartKind;
  /** Tên ngắn, dùng ở phần nhận xét kết quả */
  title: string;
  instruction: string;
  count: number;
  /** Số câu thoại trong mỗi bài nghe (dạng "mention") */
  lines?: number;
};

export type ExamSpec = {
  level: ExamLevel;
  title: string;
  minutes: number;
  /** Đề có pinyin trên chữ Hán (HSK 1, 2) hay không (HSK 3) */
  pinyin: boolean;
  parts: ExamPart[];
};

export type ExamOption = { id: string; zh?: string; pinyin?: string; vi?: string };

export type ExamItem = {
  id: string;
  part: ExamPartId;
  section: ExamSection;
  /** choice: chọn một phương án; write: viết chữ; arrange: sắp xếp các phương án thành câu */
  type: "choice" | "write" | "arrange";
  /** Câu nghe: văn bản để phát âm (không hiện chữ) */
  audio?: string;
  /** Đề bài. Câu điền có "（　）" ở chỗ trống */
  zh?: string;
  pinyin?: string;
  /** Câu hỏi kèm theo (★) */
  question?: string;
  /** Câu viết chữ: pinyin của chữ cần viết */
  writePinyin?: string;
  /** choice: các phương án; arrange: các mảnh câu (đã xáo) */
  options: ExamOption[];
  /**
   * choice: id phương án đúng; write: chữ cần viết; arrange: câu đúng (các mảnh nối liền).
   * Câu trả lời của học viên đúng khi bằng đúng chuỗi này.
   */
  answerId: string;
  /** Hiện khi xem đáp án */
  reveal: { zh: string; pinyin?: string; vi?: string };
  /** Từ được hỏi: trả lời sai thì đưa về hàng ôn tập */
  wordId?: string;
};

/** Ký hiệu chỗ trống trong câu điền */
export const BLANK = "（　）";
/** Số lần được nghe mỗi câu, như đề thật */
export const MAX_PLAYS = 2;
/** Câu viết chữ: số nét viết sai tối đa vẫn tính là đúng */
export const WRITE_MAX_MISTAKES = 3;
/** Câu trả lời ghi nhận khi học viên không viết được chữ */
export const WRITE_FAILED = "✗";

const SECTION_OF = { L: "listening", R: "reading", W: "writing" } as const;

const TEXT: Record<PartKind, Partial<Record<ExamSection, { title: string; instruction: string }>>> = {
  "word-meaning": {
    listening: { title: "Nghe từ", instruction: "Nghe từ, chọn nghĩa đúng" },
    reading: { title: "Đọc từ", instruction: "Đọc từ, chọn nghĩa đúng" },
  },
  "sentence-meaning": {
    listening: { title: "Nghe câu", instruction: "Nghe câu, chọn nghĩa đúng" },
    reading: { title: "Đọc câu", instruction: "Đọc câu, chọn nghĩa đúng" },
  },
  reply: {
    listening: { title: "Nghe hỏi – đáp", instruction: "Nghe câu hỏi, chọn câu trả lời phù hợp" },
    reading: { title: "Đọc hỏi – đáp", instruction: "Đọc câu hỏi, chọn câu trả lời phù hợp" },
  },
  mention: { listening: { title: "Nghe hiểu", instruction: "Nghe, chọn từ được nhắc đến" } },
  "fill-blank": { reading: { title: "Điền từ", instruction: "Chọn từ điền vào chỗ trống" } },
  passage: { reading: { title: "Đọc hiểu", instruction: "Đọc đoạn hội thoại, chọn nội dung đúng" } },
  "pick-char": { writing: { title: "Hoàn thành từ", instruction: "Chọn chữ còn thiếu trong từ" } },
  "write-char": { writing: { title: "Viết chữ", instruction: "Viết chữ Hán theo pinyin" } },
  arrange: { writing: { title: "Sắp xếp câu", instruction: "Sắp xếp các từ thành câu đúng" } },
};

function part(id: ExamPartId, kind: PartKind, count: number, lines?: number): ExamPart {
  const section = SECTION_OF[id[0] as "L" | "R" | "W"];
  const text = TEXT[kind][section];
  if (!text) throw new Error(`${kind} không dùng được ở phần ${section}`);
  const instruction = kind === "mention" ? (lines && lines > 1 ? "Nghe hội thoại, chọn từ được nhắc đến" : "Nghe câu, chọn từ được nhắc đến") : text.instruction;
  return { id, section, kind, count, lines, ...text, instruction };
}

/** Số câu, số phần và thời gian theo đề mẫu HSK 3.0 */
export const EXAMS: Record<ExamLevel, ExamSpec> = {
  hsk1: {
    level: "hsk1",
    title: "Thi thử HSK 1",
    minutes: 35,
    pinyin: true,
    parts: [
      part("L1", "word-meaning", 5),
      part("L2", "reply", 5),
      part("L3", "sentence-meaning", 5),
      part("L4", "mention", 5, 1),
      part("R1", "sentence-meaning", 5),
      part("R2", "reply", 5),
      part("R3", "fill-blank", 5),
      part("R4", "passage", 5),
    ],
  },
  hsk2: {
    level: "hsk2",
    title: "Thi thử HSK 2",
    minutes: 55,
    pinyin: true,
    parts: [
      part("L1", "word-meaning", 5),
      part("L2", "sentence-meaning", 10),
      part("L3", "mention", 10, 2),
      part("R1", "sentence-meaning", 5),
      part("R2", "fill-blank", 5),
      part("R3", "reply", 10),
      part("R4", "passage", 5),
      part("W1", "pick-char", 5),
      part("W2", "write-char", 5),
    ],
  },
  hsk3: {
    level: "hsk3",
    title: "Thi thử HSK 3",
    minutes: 78,
    pinyin: false,
    parts: [
      part("L1", "sentence-meaning", 10),
      part("L2", "mention", 10, 2),
      part("L3", "mention", 10, 3),
      part("R1", "reply", 10),
      part("R2", "fill-blank", 10),
      part("R3", "passage", 10),
      part("W1", "write-char", 5),
      part("W2", "arrange", 5),
    ],
  },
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

/** Các phần thi của một cấp, theo thứ tự */
export function sectionsOf(level: ExamLevel): ExamSection[] {
  return (["listening", "reading", "writing"] as const).filter((s) => sectionSize(level, s) > 0);
}

/** Điểm tối đa: 100 cho mỗi phần */
export function maxScore(level: ExamLevel): number {
  return sectionsOf(level).length * 100;
}

/** Điểm đạt: 60% tổng điểm (120/200, 180/300) */
export function passScore(level: ExamLevel): number {
  return Math.round(maxScore(level) * 0.6);
}

export type SectionCorrect = Record<ExamSection, number>;
export type ExamScore = { listening: number; reading: number; writing: number | null; total: number; passed: boolean };

/** Quy số câu đúng về thang điểm: mỗi phần 100 điểm */
export function scoreExam(level: ExamLevel, correct: SectionCorrect): ExamScore {
  const scale = (s: ExamSection) => {
    const n = sectionSize(level, s);
    return Math.round((Math.max(0, Math.min(correct[s] || 0, n)) / n) * 100);
  };
  const listening = scale("listening");
  const reading = scale("reading");
  const writing = sectionSize(level, "writing") > 0 ? scale("writing") : null;
  const total = listening + reading + (writing ?? 0);
  return { listening, reading, writing, total, passed: total >= passScore(level) };
}

/* --------------------------------- Chất liệu --------------------------------- */

const HAN = /\p{Script=Han}|〇/gu;
const hanCount = (s: string) => s.match(HAN)?.length ?? 0;
const allHan = (s: string) => s.length > 0 && hanCount(s) === [...s].length;

/** Từ loại chính: "danh từ / động từ" → "danh từ" */
const mainPos = (w: Word) => (w.pos ?? "").split("/")[0].trim();

/**
 * Từ loại không dùng làm phương án nhiễu khi điền từ, vì điền vào thường vẫn ra câu đúng:
 * số từ ghép với số trong câu (她（二）十八岁), phó từ và động từ năng nguyện chen được trước động từ (我们（都）有…).
 */
const LOOSE_POS = new Set(["danh từ riêng", "số từ", "phó từ", "động từ năng nguyện"]);
const DISTRACTOR_POS_OK = (pos: string) => !LOOSE_POS.has(pos);

/** Từ loại hỏi được trong câu "từ nào được nhắc đến" */
const MENTION_POS = new Set(["danh từ", "động từ", "tính từ"]);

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

type Line = Dialogue["lines"][number];

/** Đoạn hội thoại: n câu liền nhau, hai người nói xen kẽ */
function dialogueChunks(dialogues: Dialogue[], n: number, maxHan: number) {
  const out: { lines: Line[]; zh: string }[] = [];
  for (const d of dialogues)
    for (let i = 0; i + n <= d.lines.length; i++) {
      const lines = d.lines.slice(i, i + n);
      if (lines.some((l, k) => k > 0 && l.speaker === lines[k - 1].speaker)) continue;
      const zh = lines.map((l) => l.zh).join("");
      if (hanCount(zh) < 6 || hanCount(zh) > maxHan) continue;
      out.push({ lines, zh });
    }
  return out;
}

/** Đoạn hội thoại hiển thị với người nói A/B như đề thật */
const LABELS = ["A", "B"];
const labelled = (lines: Sentence[], key: "zh" | "pinyin" | "vi") =>
  lines.map((l, k) => `${LABELS[k % 2]}${key === "zh" ? "：" : ": "}${l[key]}`).join("\n");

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

/** Âm tiết (có dấu) của chữ Hán thứ `hanIndex` trong câu, nếu pinyin khớp số chữ */
function syllableAt(s: Sentence, hanIndex: number): string | undefined {
  const syl = syllablesOf(s.pinyin);
  return syl.length === hanCount(s.zh) ? syl[hanIndex] : undefined;
}

type BlankCandidate = { word: Word; sentence: Sentence; zh: string; pinyin?: string };

/** Vị trí từ trong câu nếu từ xuất hiện đúng một lần và không nằm trong một từ dài hơn có mặt trong câu (学 trong 学生) */
function soleOccurrence(word: Word, zh: string, allWords: Word[]): number {
  const first = zh.indexOf(word.hanzi);
  if (first < 0 || zh.indexOf(word.hanzi, first + 1) >= 0) return -1;
  if (allWords.some((o) => o.hanzi !== word.hanzi && o.hanzi.includes(word.hanzi) && zh.includes(o.hanzi))) return -1;
  return first;
}

/** Câu điền từ: câu chứa từ đúng một lần */
function blankCandidates(words: Word[], sentences: Sentence[], allWords: Word[]): BlankCandidate[] {
  const out: BlankCandidate[] = [];
  for (const word of words) {
    if (!mainPos(word) || mainPos(word) === "danh từ riêng" || !allHan(word.hanzi)) continue;
    for (const s of sentences) {
      const first = soleOccurrence(word, s.zh, allWords);
      if (first < 0) continue;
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

/** Âm tiết không dấu của từng chữ, lấy từ pinyin của các từ (dùng tìm chữ đồng âm làm phương án nhiễu) */
function charSounds(words: Word[]): Map<string, Set<string>> {
  const map = new Map<string, Set<string>>();
  for (const w of words) {
    const chars = [...w.hanzi];
    const syl = syllablesOf(w.pinyin);
    if (!allHan(w.hanzi) || syl.length !== chars.length) continue;
    chars.forEach((c, i) => {
      const set = map.get(c) ?? new Set<string>();
      set.add(stripTones(syl[i]));
      map.set(c, set);
    });
  }
  return map;
}

/* ---------------------------------- Sinh đề ---------------------------------- */

/**
 * Sinh một đề thi thử.
 * @param lessons bài của cấp đang thi (nguồn câu hỏi)
 * @param pool mọi từ dùng làm phương án nhiễu (mỗi cấp gồm cả từ của các cấp dưới)
 */
export function buildMockExam(level: ExamLevel, lessons: HskLesson[], pool: Word[]): ExamItem[] {
  let uid = 0;
  const id = () => `${level}-${++uid}`;
  const spec = EXAMS[level];
  const py = (v: string | undefined) => (spec.pinyin ? v : undefined);

  const words = lessons.flatMap((l) => l.words);
  const dialogues = lessons.flatMap((l) => l.dialogues);
  const lines = dialogues.flatMap((d) => d.lines);
  const sentences: Sentence[] = [
    ...lines,
    ...lessons.flatMap((l) => l.grammar.flatMap((g) => g.examples)),
    ...words.flatMap((w) => (w.example ? [w.example] : [])),
  ];
  const arranges: ArrangeItem[] = lessons.flatMap((l) => l.arrange);
  const allWords = [...new Map([...pool, ...words].map((w) => [w.id, w])).values()];

  // Mỗi từ, mỗi câu, mỗi chữ (câu viết) chỉ được hỏi một lần trong đề
  const usedWords = new Set<string>();
  const usedLines = new Set<string>();
  const usedChars = new Set<string>();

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

  /** Phương án nghĩa: đáp án + n nghĩa khác */
  const viOptions = (answer: string, others: string[], n: number): ExamOption[] | null => {
    const seen = new Set([answer]);
    const picked: string[] = [];
    for (const o of shuffle(others)) {
      if (picked.length >= n) break;
      if (seen.has(o)) continue;
      seen.add(o);
      picked.push(o);
    }
    if (picked.length < n) return null;
    return shuffle([{ id: "answer", vi: answer }, ...picked.map((vi, i) => ({ id: `o${i}`, vi }))]);
  };

  const items: ExamItem[] = [];
  const base = (p: ExamPart) => ({ id: id(), part: p.id, section: p.section });

  /* ---- từ → nghĩa */
  function wordMeaning(p: ExamPart) {
    let made = 0;
    for (const w of shuffle(words)) {
      if (made >= p.count) break;
      if (usedWords.has(w.hanzi)) continue;
      usedWords.add(w.hanzi);
      made++;
      items.push({
        ...base(p),
        type: "choice",
        ...(p.section === "listening" ? { audio: w.hanzi } : { zh: w.hanzi, pinyin: py(w.pinyin) }),
        options: meaningOptions(w),
        answerId: w.id,
        reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
        wordId: w.id,
      });
    }
  }

  /* ---- câu → nghĩa */
  function sentenceMeaning(p: ExamPart) {
    const maxHan = level === "hsk3" ? 20 : 14;
    const allVi = lines.map((o) => o.vi);
    let made = 0;
    for (const line of shuffle(lines.filter((l) => hanCount(l.zh) >= 4 && hanCount(l.zh) <= maxHan))) {
      if (made >= p.count) break;
      if (usedLines.has(line.zh)) continue;
      const options = viOptions(line.vi, allVi, 3);
      if (!options) continue;
      usedLines.add(line.zh);
      made++;
      items.push({
        ...base(p),
        type: "choice",
        ...(p.section === "listening" ? { audio: line.zh } : { zh: line.zh, pinyin: py(line.pinyin) }),
        options,
        answerId: "answer",
        reveal: { zh: line.zh, pinyin: line.pinyin, vi: line.vi },
      });
    }
  }

  /* ---- câu hỏi → câu trả lời (3 phương án như đề thật) */
  const pairs = shuffle(qaPairs(dialogues));
  function reply(p: ExamPart) {
    let made = 0;
    for (const pair of pairs) {
      if (made >= p.count) break;
      if (usedLines.has(pair.q.zh)) continue;
      const wrong: Sentence[] = [];
      const seen = new Set([pair.a.zh]);
      // Câu hỏi có/không (…吗？): câu trả lời mở đầu bằng 是/不/对… hợp với gần như mọi câu hỏi loại này → không làm phương án nhiễu
      const yesNo = /吗[？?]\s*$/.test(pair.q.zh);
      for (const o of shuffle(pairs)) {
        if (wrong.length >= 2) break;
        if (o.key === pair.key || seen.has(o.a.zh) || o.a.zh === pair.q.zh) continue;
        if (yesNo && YES_NO_REPLY.test(o.a.zh)) continue;
        seen.add(o.a.zh);
        wrong.push(o.a);
      }
      if (wrong.length < 2) continue;
      usedLines.add(pair.q.zh);
      made++;
      const options = shuffle([
        { id: "answer", zh: pair.a.zh, pinyin: py(pair.a.pinyin), vi: pair.a.vi },
        ...wrong.map((s, i) => ({ id: `o${i}`, zh: s.zh, pinyin: py(s.pinyin), vi: s.vi })),
      ]);
      items.push({
        ...base(p),
        type: "choice",
        ...(p.section === "listening" ? { audio: pair.q.zh } : { zh: pair.q.zh, pinyin: py(pair.q.pinyin) }),
        options,
        answerId: "answer",
        reveal: { zh: `${pair.q.zh} ${pair.a.zh}`, pinyin: `${pair.q.pinyin} ${pair.a.pinyin}`, vi: `${pair.q.vi} – ${pair.a.vi}` },
      });
    }
  }

  /* ---- bài nghe → từ được nhắc đến. Phương án nhiễu cùng từ loại, không có trong bài nghe */
  const levelWordIds = new Set(words.map((w) => w.id));
  function mention(p: ExamPart) {
    const n = p.lines ?? 1;
    const chunks: { lines: Sentence[]; zh: string }[] =
      n === 1 ? sentences.filter((s) => hanCount(s.zh) >= 5 && hanCount(s.zh) <= 18).map((s) => ({ lines: [s], zh: s.zh })) : dialogueChunks(dialogues, n, n * 18);
    let made = 0;
    for (const chunk of shuffle(chunks)) {
      if (made >= p.count) break;
      if (chunk.lines.some((l) => usedLines.has(l.zh))) continue;
      const targets = shuffle(
        allWords.filter(
          (w) => levelWordIds.has(w.id) && !usedWords.has(w.hanzi) && MENTION_POS.has(mainPos(w)) && allHan(w.hanzi) && soleOccurrence(w, chunk.zh, allWords) >= 0,
        ),
      );
      const target = targets.find((w) => w.hanzi.length >= 2) ?? targets[0];
      if (!target) continue;
      const wrong: Word[] = [];
      const seen = new Set([target.hanzi]);
      const seenMeaning = new Set([target.meaning]);
      for (const w of shuffle(allWords)) {
        if (wrong.length >= 2) break;
        if (mainPos(w) !== mainPos(target) || !allHan(w.hanzi) || seen.has(w.hanzi) || seenMeaning.has(w.meaning)) continue;
        if (chunk.zh.includes(w.hanzi) || w.hanzi.includes(target.hanzi) || target.hanzi.includes(w.hanzi)) continue;
        if (Math.abs(w.hanzi.length - target.hanzi.length) > 1) continue;
        seen.add(w.hanzi);
        seenMeaning.add(w.meaning);
        wrong.push(w);
      }
      if (wrong.length < 2) continue;
      chunk.lines.forEach((l) => usedLines.add(l.zh));
      usedWords.add(target.hanzi);
      made++;
      const isDialogue = chunk.lines.length > 1;
      items.push({
        ...base(p),
        type: "choice",
        audio: chunk.lines.map((l) => l.zh).join(" "),
        question: isDialogue ? "Đoạn hội thoại có nhắc đến từ nào?" : "Câu vừa nghe có nhắc đến từ nào?",
        options: shuffle([target, ...wrong]).map((w) => ({ id: w.id, zh: w.hanzi, pinyin: py(w.pinyin) })),
        answerId: target.id,
        reveal: isDialogue
          ? { zh: labelled(chunk.lines, "zh"), pinyin: labelled(chunk.lines, "pinyin"), vi: labelled(chunk.lines, "vi") }
          : { zh: chunk.lines[0].zh, pinyin: chunk.lines[0].pinyin, vi: chunk.lines[0].vi },
        wordId: target.id,
      });
    }
  }

  /* ---- điền từ. Phương án nhiễu khác từ loại với đáp án, để chỉ một từ đặt vào câu là đúng ngữ pháp */
  function fillBlank(p: ExamPart) {
    let made = 0;
    for (const c of shuffle(blankCandidates(words, sentences, allWords))) {
      if (made >= p.count) break;
      if (usedWords.has(c.word.hanzi) || usedLines.has(c.sentence.zh)) continue;
      const pos = mainPos(c.word);
      const wrong: Word[] = [];
      const seen = new Set([c.word.hanzi]);
      for (const w of shuffle(allWords)) {
        if (wrong.length >= 3) break;
        const wp = mainPos(w);
        if (!wp || wp === pos || !DISTRACTOR_POS_OK(wp) || seen.has(w.hanzi) || c.sentence.zh.includes(w.hanzi)) continue;
        // Không chọn hai phương án nhiễu cùng từ loại: đề đa dạng hơn
        if (wrong.some((x) => mainPos(x) === wp)) continue;
        seen.add(w.hanzi);
        wrong.push(w);
      }
      if (wrong.length < 3) continue;
      usedWords.add(c.word.hanzi);
      usedLines.add(c.sentence.zh);
      made++;
      items.push({
        ...base(p),
        type: "choice",
        zh: c.zh,
        pinyin: py(c.pinyin),
        options: shuffle([c.word, ...wrong]).map((w) => ({ id: w.id, zh: w.hanzi, pinyin: py(w.pinyin) })),
        answerId: c.word.id,
        reveal: { zh: c.sentence.zh, pinyin: c.sentence.pinyin, vi: c.sentence.vi },
        wordId: c.word.id,
      });
    }
  }

  /* ---- đọc đoạn hội thoại → chọn nội dung (bản dịch) đúng */
  function passage(p: ExamPart) {
    const n = level === "hsk3" ? 3 : 2;
    const chunks = dialogueChunks(dialogues, n, n * 18);
    const vi = (c: (typeof chunks)[number]) => c.lines.map((l) => l.vi).join(" ");
    let made = 0;
    for (const chunk of shuffle(chunks)) {
      if (made >= p.count) break;
      if (chunk.lines.some((l) => usedLines.has(l.zh))) continue;
      const others = chunks.filter((o) => !o.lines.some((l) => chunk.lines.includes(l))).map(vi);
      const options = viOptions(vi(chunk), others, 2);
      if (!options) continue;
      chunk.lines.forEach((l) => usedLines.add(l.zh));
      made++;
      items.push({
        ...base(p),
        type: "choice",
        zh: labelled(chunk.lines, "zh"),
        pinyin: py(labelled(chunk.lines, "pinyin")),
        question: "Nội dung đoạn hội thoại là:",
        options,
        answerId: "answer",
        reveal: { zh: labelled(chunk.lines, "zh"), pinyin: labelled(chunk.lines, "pinyin"), vi: labelled(chunk.lines, "vi") },
      });
    }
  }

  /* ---- chọn chữ còn thiếu trong từ. Phương án nhiễu ưu tiên chữ đồng âm; bỏ chữ ghép lại vẫn ra một từ khác */
  const sounds = charSounds(allWords);
  const knownChars = [...sounds.keys()];
  const wordSet = new Set(allWords.map((w) => w.hanzi));
  function pickChar(p: ExamPart) {
    let made = 0;
    for (const w of shuffle(words.filter((x) => allHan(x.hanzi) && [...x.hanzi].length >= 2))) {
      if (made >= p.count) break;
      if (usedWords.has(w.hanzi)) continue;
      const chars = [...w.hanzi];
      const k = Math.floor(Math.random() * chars.length);
      const answer = chars[k];
      if (usedChars.has(answer)) continue;
      const mySounds = sounds.get(answer) ?? new Set<string>();
      const fits = (c: string) => c !== answer && !wordSet.has(chars.map((x, i) => (i === k ? c : x)).join(""));
      const homophones = shuffle(knownChars.filter((c) => fits(c) && [...(sounds.get(c) ?? [])].some((s) => mySounds.has(s))));
      const others = shuffle(knownChars.filter((c) => fits(c) && !homophones.includes(c)));
      const wrong = [...homophones, ...others].slice(0, 3);
      if (wrong.length < 3) continue;
      usedWords.add(w.hanzi);
      usedChars.add(answer);
      made++;
      items.push({
        ...base(p),
        type: "choice",
        zh: chars.map((x, i) => (i === k ? BLANK : x)).join(""),
        pinyin: w.pinyin,
        options: shuffle([answer, ...wrong]).map((c) => ({ id: c, zh: c })),
        answerId: answer,
        reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
        wordId: w.id,
      });
    }
  }

  /* ---- viết chữ theo pinyin: bỏ trống một chữ của một từ thuộc cấp này trong câu */
  function writeChar(p: ExamPart) {
    let made = 0;
    const candidates = shuffle(words.filter((w) => allHan(w.hanzi) && mainPos(w) !== "danh từ riêng").flatMap((w) => sentences.map((s) => ({ w, s }))));
    for (const { w, s } of candidates) {
      if (made >= p.count) break;
      if (usedWords.has(w.hanzi) || usedLines.has(s.zh)) continue;
      const first = soleOccurrence(w, s.zh, allWords);
      if (first < 0) continue;
      const chars = [...w.hanzi];
      const k = Math.floor(Math.random() * chars.length);
      const answer = chars[k];
      if (usedChars.has(answer)) continue;
      const start = [...s.zh.slice(0, first)].length + k;
      const all = [...s.zh];
      const syllable = syllableAt(s, hanCount(all.slice(0, start).join("")));
      if (!syllable) continue;
      usedWords.add(w.hanzi);
      usedLines.add(s.zh);
      usedChars.add(answer);
      made++;
      items.push({
        ...base(p),
        type: "write",
        zh: [...all.slice(0, start), BLANK, ...all.slice(start + 1)].join(""),
        pinyin: py(blankPinyin(s.zh, s.pinyin, start, 1)),
        writePinyin: syllable,
        options: [],
        answerId: answer,
        reveal: { zh: s.zh, pinyin: s.pinyin, vi: s.vi },
        wordId: w.id,
      });
    }
  }

  /* ---- sắp xếp các mảnh thành câu */
  function arrange(p: ExamPart) {
    let made = 0;
    for (const a of shuffle(arranges)) {
      if (made >= p.count) break;
      const sentence = a.tokens.join("");
      if (a.tokens.length < 3 || usedLines.has(sentence)) continue;
      let order = shuffle(a.tokens.map((t, i) => ({ id: `t${i}`, zh: t })));
      for (let tries = 0; tries < 5 && order.map((o) => o.zh).join("") === sentence; tries++) order = shuffle(order);
      if (order.map((o) => o.zh).join("") === sentence) continue;
      usedLines.add(sentence);
      made++;
      items.push({
        ...base(p),
        type: "arrange",
        options: order,
        answerId: sentence,
        reveal: { zh: sentence, pinyin: a.pinyin, vi: a.vi },
      });
    }
  }

  const MAKERS: Record<PartKind, (p: ExamPart) => void> = {
    "word-meaning": wordMeaning,
    "sentence-meaning": sentenceMeaning,
    reply,
    mention,
    "fill-blank": fillBlank,
    passage,
    "pick-char": pickChar,
    "write-char": writeChar,
    arrange,
  };
  // Sinh dạng nhiều ràng buộc trước, dạng dễ tìm nguyên liệu sau
  const ORDER: PartKind[] = ["arrange", "write-char", "pick-char", "fill-blank", "mention", "passage", "reply", "sentence-meaning", "word-meaning"];
  for (const kind of ORDER) for (const p of spec.parts.filter((x) => x.kind === kind)) MAKERS[kind](p);

  // Giữ thứ tự phần như đề thật; trong mỗi phần thì xáo
  return spec.parts.flatMap((p) => shuffle(items.filter((i) => i.part === p.id)));
}

/* ------------------------------- Kết quả theo phần ------------------------------- */

export type PartResult = { part: ExamPart; correct: number; total: number };

export const isCorrect = (item: ExamItem, answers: Record<string, string>) => answers[item.id] === item.answerId;

export function partResults(level: ExamLevel, items: ExamItem[], answers: Record<string, string>): PartResult[] {
  return EXAMS[level].parts.map((part) => {
    const its = items.filter((i) => i.part === part.id);
    return { part, total: its.length, correct: its.filter((i) => isCorrect(i, answers)).length };
  });
}

/** Số câu đúng theo từng phần thi (Nghe/Đọc/Viết) */
export function sectionCorrect(level: ExamLevel, items: ExamItem[], answers: Record<string, string>): SectionCorrect {
  const out: SectionCorrect = { listening: 0, reading: 0, writing: 0 };
  for (const r of partResults(level, items, answers)) out[r.part.section] += r.correct;
  return out;
}
