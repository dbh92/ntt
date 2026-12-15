import syllableList from "@/content/generated/syllables.json";

export type Tone = 1 | 2 | 3 | 4 | 5;

const MARKS: Record<string, [string, Tone]> = {
  ā: ["a", 1], á: ["a", 2], ǎ: ["a", 3], à: ["a", 4],
  ē: ["e", 1], é: ["e", 2], ě: ["e", 3], è: ["e", 4],
  ī: ["i", 1], í: ["i", 2], ǐ: ["i", 3], ì: ["i", 4],
  ō: ["o", 1], ó: ["o", 2], ǒ: ["o", 3], ò: ["o", 4],
  ū: ["u", 1], ú: ["u", 2], ǔ: ["u", 3], ù: ["u", 4],
  ǖ: ["ü", 1], ǘ: ["ü", 2], ǚ: ["ü", 3], ǜ: ["ü", 4],
  Ā: ["a", 1], Á: ["a", 2], Ǎ: ["a", 3], À: ["a", 4],
  Ē: ["e", 1], É: ["e", 2], Ě: ["e", 3], È: ["e", 4],
  Ī: ["i", 1], Í: ["i", 2], Ǐ: ["i", 3], Ì: ["i", 4],
  Ō: ["o", 1], Ó: ["o", 2], Ǒ: ["o", 3], Ò: ["o", 4],
  Ū: ["u", 1], Ú: ["u", 2], Ǔ: ["u", 3], Ù: ["u", 4],
};

const VALID = new Set<string>([...(syllableList as string[]), "r"]);
const MAX_LEN = 6;

/** Bỏ dấu thanh, trả về chữ thường (giữ ü). Độ dài giữ nguyên từng ký tự. */
export function stripTones(s: string): string {
  let out = "";
  for (const ch of s.normalize("NFC")) {
    out += MARKS[ch]?.[0] ?? (ch === "v" || ch === "V" ? "ü" : ch.toLowerCase());
  }
  return out;
}

/** Thanh của một âm tiết có dấu. Không dấu = thanh nhẹ (5). */
export function toneOf(syllable: string): Tone {
  for (const ch of syllable.normalize("NFC")) {
    const m = MARKS[ch];
    if (m) return m[1];
  }
  return 5;
}

/**
 * Tách một "từ" pinyin viết liền thành âm tiết: "lǎoshī" → ["lǎo","shī"].
 * Ưu tiên ít âm tiết nhất (giống quy tắc viết pinyin: cần dấu ' khi có thể đọc nhầm).
 * Trả về null nếu không tách được.
 */
export function splitWord(word: string): string[] | null {
  const chars = [...word.normalize("NFC")];
  const base = chars.map((c) => stripTones(c));
  const n = chars.length;
  const best: (number[] | null)[] = Array(n + 1).fill(null);
  best[0] = [];
  for (let i = 0; i < n; i++) {
    const cur = best[i];
    if (!cur) continue;
    for (let len = 1; len <= MAX_LEN && i + len <= n; len++) {
      const piece = base.slice(i, i + len).join("");
      if (!VALID.has(piece)) continue;
      const next = [...cur, i + len];
      const existing = best[i + len];
      if (!existing || next.length < existing.length) best[i + len] = next;
    }
  }
  const cuts = best[n];
  if (!cuts) return null;
  const parts: string[] = [];
  let start = 0;
  for (const end of cuts) {
    parts.push(chars.slice(start, end).join(""));
    start = end;
  }
  return parts;
}

export type PinyinToken =
  | { kind: "syllable"; text: string; tone: Tone }
  | { kind: "other"; text: string };

/** Tách cả câu pinyin thành token để tô màu theo thanh. */
export function tokenize(text: string): PinyinToken[] {
  const tokens: PinyinToken[] = [];
  const re = /([A-Za-zÀ-ɏüÜǖǘǚǜ]+)|([^A-Za-zÀ-ɏüÜǖǘǚǜ]+)/gu;
  for (const m of text.normalize("NFC").matchAll(re)) {
    if (m[2] !== undefined) {
      tokens.push({ kind: "other", text: m[2] });
      continue;
    }
    const word = m[1];
    const parts = splitWord(word);
    if (!parts) {
      tokens.push({ kind: "other", text: word });
      continue;
    }
    for (const p of parts) tokens.push({ kind: "syllable", text: p, tone: toneOf(p) });
  }
  return tokens;
}

/** Danh sách âm tiết (có dấu) trong một chuỗi pinyin. */
export function syllablesOf(text: string): string[] {
  return tokenize(text)
    .filter((t): t is Extract<PinyinToken, { kind: "syllable" }> => t.kind === "syllable")
    .map((t) => t.text);
}

const VOWEL_MARKS: Record<string, string[]> = {
  a: ["ā", "á", "ǎ", "à"],
  e: ["ē", "é", "ě", "è"],
  i: ["ī", "í", "ǐ", "ì"],
  o: ["ō", "ó", "ǒ", "ò"],
  u: ["ū", "ú", "ǔ", "ù"],
  ü: ["ǖ", "ǘ", "ǚ", "ǜ"],
};

/** Đặt dấu thanh cho âm tiết không dấu: ("hao", 3) → "hǎo". Theo quy tắc a/e > ou > nguyên âm cuối. */
export function markTone(base: string, tone: Tone): string {
  const s = base.replace(/v/g, "ü");
  if (tone === 5) return s;
  let idx = s.search(/[ae]/);
  if (idx < 0) idx = s.indexOf("ou");
  if (idx < 0) {
    for (let i = s.length - 1; i >= 0; i--) {
      if ("iouü".includes(s[i])) {
        idx = i;
        break;
      }
    }
  }
  if (idx < 0) return s;
  const v = s[idx];
  return s.slice(0, idx) + VOWEL_MARKS[v][tone - 1] + s.slice(idx + 1);
}

export const TONE_NAMES: Record<Tone, string> = {
  1: "Thanh 1",
  2: "Thanh 2",
  3: "Thanh 3",
  4: "Thanh 4",
  5: "Thanh nhẹ",
};
