/**
 * Truyện đọc ngắn: tách câu thành từ để hiện pinyin trên từng từ và bấm vào xem nghĩa.
 * Tách theo kiểu "khớp dài nhất" với từ điển gồm các từ đã học đến bài của truyện + từ mới của truyện.
 * Không phụ thuộc server, dùng được trong kiểm thử và script kiểm tra nội dung.
 */
import type { HskLesson, Sentence, Story, StoryGloss } from "@/content/types";
import { syllablesOf } from "./pinyin";

/** Một mục tra từ: từ đã học (có `wordId`, `lesson`) hoặc từ mới chỉ có trong truyện */
export type GlossEntry = StoryGloss & { wordId?: string; lesson?: number; isNew: boolean };

/** Một mảnh của câu: từ (chữ Hán, kèm âm tiết pinyin) hoặc dấu câu/số */
export type StoryToken = { text: string; py?: string[]; gloss?: number };

export type ReadySentence = Sentence & { tokens: StoryToken[] };

/** Truyện đã tách từ, sẵn để gửi xuống trình duyệt */
export type ReadyStory = Omit<Story, "paragraphs" | "glossary"> & {
  paragraphs: ReadySentence[][];
  /** Các từ xuất hiện trong truyện, theo thứ tự gặp lần đầu */
  glossary: GlossEntry[];
};

const HAN = /\p{Script=Han}/u;
const MAX_WORD = 6;
/** Ký tự ép ranh giới từ, không hiện ra */
const BREAK = "|";

export const isHan = (ch: string) => HAN.test(ch);

/** Từ điển tra cứu cho một truyện. Từ đã học được ưu tiên hơn từ mới cùng chữ. */
export function storyDictionary(glossary: StoryGloss[], lessons: HskLesson[]): Map<string, GlossEntry> {
  const dict = new Map<string, GlossEntry>();
  for (const g of glossary) dict.set(g.hanzi, { ...g, isNew: true });
  for (const lesson of lessons)
    for (const w of lesson.words)
      dict.set(w.hanzi, { hanzi: w.hanzi, pinyin: w.pinyin, hanViet: w.hanViet, meaning: w.meaning, wordId: w.id, lesson: lesson.number, isNew: false });
  return dict;
}

/** Bỏ dấu ép ranh giới từ */
export const cleanZh = (zh: string) => zh.split(BREAK).join("");

/**
 * Tách câu thành từ (khớp dài nhất), gắn âm tiết pinyin cho từng từ theo thứ tự chữ Hán.
 * Chữ Hán không có trong từ điển thành từ một chữ không có `word`.
 */
export function segment(zh: string, pinyin: string, dict: ReadonlyMap<string, unknown>): { text: string; py?: string[]; word?: string }[] {
  const chars = [...zh];
  const syl = syllablesOf(pinyin);
  const hanCount = chars.filter(isHan).length;
  const aligned = syl.length === hanCount;
  const out: { text: string; py?: string[]; word?: string }[] = [];
  let si = 0;
  let i = 0;
  while (i < chars.length) {
    if (chars[i] === BREAK) {
      i++;
      continue;
    }
    if (!isHan(chars[i])) {
      let j = i;
      while (j < chars.length && chars[j] !== BREAK && !isHan(chars[j])) j++;
      out.push({ text: chars.slice(i, j).join("") });
      i = j;
      continue;
    }
    let len = 1;
    for (let n = MAX_WORD; n > 1; n--) {
      const piece = chars.slice(i, i + n);
      if (piece.length < n || !piece.every(isHan)) continue;
      if (dict.has(piece.join(""))) {
        len = n;
        break;
      }
    }
    const text = chars.slice(i, i + len).join("");
    out.push({ text, py: aligned ? syl.slice(si, si + len) : undefined, word: dict.has(text) ? text : undefined });
    si += len;
    i += len;
  }
  return out;
}

/** Tách từ cả truyện. `lessons` = các bài HSK đến bài của truyện. */
export function prepareStory(story: Story, lessons: HskLesson[]): ReadyStory {
  const dict = storyDictionary(story.glossary, lessons);
  const glossary: GlossEntry[] = [];
  const index = new Map<string, number>();
  const paragraphs = story.paragraphs.map((para) =>
    para.map((s) => ({
      zh: cleanZh(s.zh),
      pinyin: s.pinyin,
      vi: s.vi,
      tokens: segment(s.zh, s.pinyin, dict).map(({ text, py, word }) => {
        if (!word) return { text, py };
        if (!index.has(word)) {
          index.set(word, glossary.length);
          glossary.push(dict.get(word)!);
        }
        return { text, py, gloss: index.get(word) };
      }),
    })),
  );
  return { ...story, paragraphs, glossary };
}

/** Chữ Hán trong truyện không tra được (không thuộc từ đã học, không có trong từ mới) */
export function unknownChars(ready: ReadyStory): string[] {
  const out = new Set<string>();
  for (const para of ready.paragraphs)
    for (const s of para) for (const t of s.tokens) if (t.gloss === undefined && [...t.text].some(isHan)) out.add(t.text);
  return [...out];
}

/** XP khi đọc xong truyện: lần đầu 15, đọc lại 5, cộng 2 cho mỗi câu đọc hiểu đúng */
export function storyXp(correct: number, firstTime: boolean): number {
  return (firstTime ? 15 : 5) + correct * 2;
}
