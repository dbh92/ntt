import type { DialogueLine, HskLesson, PinyinLesson, Unit, Word } from "@/content/types";
import { markTone, stripTones, syllablesOf, toneOf, type Tone } from "./pinyin";
import { sample, shuffle } from "./utils";

export type QuizOption = { id: string; text: string; sub?: string; kai?: boolean; pinyin?: boolean; tone?: Tone };

export type QuizQuestion =
  | {
      kind: "choice";
      id: string;
      instruction: string;
      /** Nội dung đề bài */
      zh?: string;
      pinyin?: string;
      vi?: string;
      /** Văn bản để phát âm. audioOnly = chỉ có loa, không hiện chữ */
      audio?: string;
      audioOnly?: boolean;
      options: QuizOption[];
      answerId: string;
      /** Hiện sau khi trả lời */
      reveal?: { zh?: string; pinyin?: string; vi?: string };
      layout?: "grid" | "tones";
      /** Từ đang được hỏi (để biết từ nào trả lời sai) */
      wordId?: string;
    }
  | { kind: "arrange"; id: string; instruction: string; vi: string; tokens: string[]; pinyin: string };

let uid = 0;
const qid = () => `q${++uid}`;

function wordOptions(answer: Word, pool: Word[], field: "meaning" | "hanzi", n = 4): QuizOption[] {
  const seen = new Set([answer[field]]);
  const distractors: Word[] = [];
  for (const w of shuffle(pool)) {
    if (distractors.length >= n - 1) break;
    if (seen.has(w[field])) continue;
    seen.add(w[field]);
    distractors.push(w);
  }
  return shuffle([answer, ...distractors]).map((w) =>
    field === "hanzi" ? { id: w.id, text: w.hanzi, kai: true, sub: undefined } : { id: w.id, text: w.meaning },
  );
}

/** Sinh các phương án pinyin sai thanh: "lǎoshī" → "láoshī", "lǎoshì"… */
function toneVariants(pinyin: string, n = 4): { answer: string; options: string[] } {
  const syl = syllablesOf(pinyin);
  const base = syl.map(stripTones);
  const tones = syl.map(toneOf);
  const sep = /\s/.test(pinyin.trim()) ? " " : "";
  const answer = syl.map((s) => s.toLowerCase()).join(sep);
  const out = new Set<string>([answer]);
  let guard = 0;
  while (out.size < n && guard++ < 60) {
    const alt = base
      .map((b, i) => {
        if (tones[i] === 5) return b;
        const change = Math.random() < 0.6 || base.length === 1;
        const t = change ? (((tones[i] + Math.floor(Math.random() * 3)) % 4) + 1) as Tone : tones[i];
        return markTone(b, t);
      })
      .join(sep);
    out.add(alt);
  }
  return { answer, options: shuffle([...out]) };
}

/** Bài luyện tập tổng hợp cho bài HSK (~10 câu) */
export function buildHskQuiz(lesson: HskLesson, extraPool: Word[] = []): QuizQuestion[] {
  const words = lesson.words;
  const pool = [...words, ...extraPool];
  const qs: QuizQuestion[] = [];
  const picks = shuffle(words);
  let i = 0;
  const next = () => picks[i++ % picks.length];

  for (let k = 0; k < 3; k++) {
    const w = next();
    qs.push({
      kind: "choice",
      id: qid(),
      instruction: "Từ này nghĩa là gì?",
      zh: w.hanzi,
      pinyin: w.pinyin,
      audio: w.hanzi,
      options: wordOptions(w, pool, "meaning"),
      answerId: w.id,
      reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
    });
  }
  for (let k = 0; k < 2; k++) {
    const w = next();
    qs.push({
      kind: "choice",
      id: qid(),
      instruction: "Nghe và chọn chữ đúng",
      audio: w.hanzi,
      audioOnly: true,
      options: wordOptions(w, pool, "hanzi"),
      answerId: w.id,
      reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
    });
  }
  for (let k = 0; k < 2; k++) {
    const w = next();
    qs.push({
      kind: "choice",
      id: qid(),
      instruction: "Chọn chữ Hán đúng",
      vi: w.meaning,
      options: wordOptions(w, pool, "hanzi"),
      answerId: w.id,
      reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
    });
  }
  const toneWord = picks.find((w) => syllablesOf(w.pinyin).some((s) => toneOf(s) !== 5)) ?? picks[0];
  const { answer: answerPy, options: variants } = toneVariants(toneWord.pinyin);
  qs.push({
    kind: "choice",
    id: qid(),
    instruction: "Chọn pinyin đúng thanh điệu",
    zh: toneWord.hanzi,
    vi: toneWord.meaning,
    audio: toneWord.hanzi,
    options: variants.map((v) => ({ id: v, text: v, pinyin: true })),
    answerId: answerPy,
    reveal: { zh: toneWord.hanzi, pinyin: toneWord.pinyin },
  });
  for (const a of sample(lesson.arrange, 2)) {
    qs.push({ kind: "arrange", id: qid(), instruction: "Sắp xếp thành câu đúng", vi: a.vi, tokens: a.tokens, pinyin: a.pinyin });
  }
  // Xen kẽ: giữ câu sắp xếp ở cuối cho cao trào
  const choice = qs.filter((q) => q.kind === "choice");
  const arrange = qs.filter((q) => q.kind === "arrange");
  return [...shuffle(choice), ...arrange];
}

const TONE_OPTIONS: QuizOption[] = ([1, 2, 3, 4] as Tone[]).map((t) => ({ id: String(t), text: `Thanh ${t}`, tone: t }));

/** Luyện nghe cho bài pinyin */
export function buildPinyinQuiz(lesson: PinyinLesson): QuizQuestion[] {
  return shuffle(lesson.drills).map((d) =>
    d.type === "tone"
      ? {
          kind: "choice" as const,
          id: qid(),
          instruction: "Nghe và chọn thanh điệu",
          audio: d.zh,
          audioOnly: true,
          options: TONE_OPTIONS,
          answerId: String(toneOf(d.pinyin)),
          reveal: { zh: d.zh, pinyin: d.pinyin },
          layout: "tones" as const,
        }
      : {
          kind: "choice" as const,
          id: qid(),
          instruction: "Nghe và chọn pinyin đúng",
          audio: d.zh,
          audioOnly: true,
          options: shuffle(d.options).map((o) => ({ id: o, text: o, pinyin: true })),
          answerId: d.answer,
          reveal: { zh: d.zh, pinyin: d.answer },
        },
  );
}

/* ------------------------------ Kiểm tra cuối chặng ------------------------------ */

export const PASS_SCORE = 80;

function meaningQ(w: Word, pool: Word[]): QuizQuestion {
  return {
    kind: "choice",
    id: qid(),
    instruction: "Từ này nghĩa là gì?",
    zh: w.hanzi,
    pinyin: w.pinyin,
    options: wordOptions(w, pool, "meaning"),
    answerId: w.id,
    reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
    wordId: w.id,
  };
}

function listenWordQ(w: Word, pool: Word[]): QuizQuestion {
  return {
    kind: "choice",
    id: qid(),
    instruction: "Nghe và chọn chữ đúng",
    audio: w.hanzi,
    audioOnly: true,
    options: wordOptions(w, pool, "hanzi"),
    answerId: w.id,
    reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
    wordId: w.id,
  };
}

function reverseQ(w: Word, pool: Word[]): QuizQuestion {
  return {
    kind: "choice",
    id: qid(),
    instruction: "Chọn chữ Hán đúng",
    vi: w.meaning,
    options: wordOptions(w, pool, "hanzi"),
    answerId: w.id,
    reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
    wordId: w.id,
  };
}

function toneQ(w: Word): QuizQuestion {
  const { answer, options } = toneVariants(w.pinyin);
  return {
    kind: "choice",
    id: qid(),
    instruction: "Chọn pinyin đúng thanh điệu",
    zh: w.hanzi,
    vi: w.meaning,
    options: options.map((v) => ({ id: v, text: v, pinyin: true })),
    answerId: answer,
    reveal: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
    wordId: w.id,
  };
}

/** Nghe cả câu hội thoại, chọn nghĩa tiếng Việt */
function listenSentenceQ(line: DialogueLine, all: DialogueLine[]): QuizQuestion {
  const seen = new Set([line.vi]);
  const others: DialogueLine[] = [];
  for (const l of shuffle(all)) {
    if (others.length >= 3) break;
    if (seen.has(l.vi)) continue;
    seen.add(l.vi);
    others.push(l);
  }
  const opts = shuffle([line, ...others]).map((l, i) => ({ id: l === line ? "answer" : `o${i}`, text: l.vi }));
  return {
    kind: "choice",
    id: qid(),
    instruction: "Nghe câu và chọn nghĩa đúng",
    audio: line.zh,
    audioOnly: true,
    options: opts,
    answerId: "answer",
    reveal: { zh: line.zh, pinyin: line.pinyin, vi: line.vi },
    layout: "grid",
  };
}

/**
 * Đề kiểm tra cuối chặng HSK (20 câu): 5 nghĩa · 4 nghe từ · 3 nghe câu · 3 viết chữ · 2 thanh điệu · 3 xếp câu.
 * Từ được rải đều qua các bài trong chặng.
 */
export function buildUnitTest(unit: Unit, extraPool: Word[] = []): QuizQuestion[] {
  const lessons = unit.lessons.filter((l): l is HskLesson => l.kind === "hsk");
  if (lessons.length === 0) return buildPinyinUnitTest(unit);

  const words = lessons.flatMap((l) => l.words);
  const pool = [...words, ...extraPool];
  // Rải đều: xoay vòng qua từng bài, mỗi lần lấy 1 từ chưa dùng
  const queues = lessons.map((l) => shuffle(l.words));
  const picked: Word[] = [];
  for (let k = 0; picked.length < 17 && k < 200; k++) {
    const w = queues[k % queues.length].shift();
    if (w && !picked.some((p) => p.hanzi === w.hanzi)) picked.push(w);
  }
  let i = 0;
  const next = () => picked[i++ % picked.length];

  const qs: QuizQuestion[] = [];
  for (let k = 0; k < 5; k++) qs.push(meaningQ(next(), pool));
  for (let k = 0; k < 4; k++) qs.push(listenWordQ(next(), pool));
  for (let k = 0; k < 3; k++) qs.push(reverseQ(next(), pool));
  const toneWords = shuffle(words.filter((w) => syllablesOf(w.pinyin).some((s) => toneOf(s) !== 5))).slice(0, 2);
  for (const w of toneWords) qs.push(toneQ(w));

  const lines = lessons.flatMap((l) => l.dialogues.flatMap((d) => d.lines));
  const goodLines = lines.filter((l) => [...l.zh].length >= 4 && [...l.zh].length <= 14);
  for (const line of sample(goodLines, 3)) qs.push(listenSentenceQ(line, lines));

  const arrange = sample(
    lessons.flatMap((l) => l.arrange),
    3,
  ).map((a): QuizQuestion => ({ kind: "arrange", id: qid(), instruction: "Sắp xếp thành câu đúng", vi: a.vi, tokens: a.tokens, pinyin: a.pinyin }));

  return [...shuffle(qs), ...arrange];
}

/** Kiểm tra chặng Pinyin: 20 câu nghe ngẫu nhiên từ cả 4 bài */
export function buildPinyinUnitTest(unit: Unit): QuizQuestion[] {
  const all = unit.lessons.filter((l): l is PinyinLesson => l.kind === "pinyin").flatMap((l) => buildPinyinQuiz(l));
  return sample(all, 20);
}

/* ------------------------------ Luyện tập nhanh ------------------------------ */

export const PRACTICE_SIZE = 10;

/**
 * 10 câu trộn từ các từ đã học, ưu tiên từ yếu (thứ tự `focus` đã sắp từ yếu → mạnh).
 * `pool` = mọi từ học viên được xem, dùng làm phương án nhiễu.
 */
export function buildPracticeQuiz(focus: Word[], pool: Word[]): QuizQuestion[] {
  // Lấy nửa số câu từ nhóm yếu nhất, phần còn lại ngẫu nhiên trong các từ đã học
  const weak = focus.slice(0, Math.ceil(PRACTICE_SIZE / 2));
  const rest = shuffle(focus.slice(weak.length));
  const picked: Word[] = [];
  for (const w of [...weak, ...rest]) {
    if (picked.length >= PRACTICE_SIZE) break;
    if (!picked.some((p) => p.hanzi === w.hanzi)) picked.push(w);
  }
  // Ít từ hơn 10: lặp lại nhưng đổi dạng câu
  const words = Array.from({ length: PRACTICE_SIZE }, (_, i) => picked[i % picked.length]);
  const makers = [
    (w: Word) => meaningQ(w, pool),
    (w: Word) => listenWordQ(w, pool),
    (w: Word) => reverseQ(w, pool),
    (w: Word) => (syllablesOf(w.pinyin).some((x) => toneOf(x) !== 5) ? toneQ(w) : meaningQ(w, pool)),
  ];
  const offset = Math.floor(Math.random() * makers.length);
  return shuffle(words.map((w, i) => makers[(i + offset + Math.floor(i / picked.length)) % makers.length](w)));
}
