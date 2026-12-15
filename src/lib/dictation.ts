import { markTone, splitWord, stripTones, syllablesOf, toneOf, type Tone } from "./pinyin";

/** Một âm tiết người học gõ. tone = null khi không gõ dấu / số thanh. */
export type InputSyllable = { base: string; tone: Tone | null };

const LETTERS = "a-zà-ɏüǖǘǚǜ";

/**
 * Đọc pinyin người học gõ. Nhận cả ba kiểu:
 * - số thanh: "ni3 hao3", "ni3hao3" (0 hoặc 5 = thanh nhẹ)
 * - dấu thanh: "nǐ hǎo"
 * - không dấu: "nihao" (tone = null)
 * "v" và "u:" được hiểu là "ü".
 */
export function parsePinyinInput(input: string): InputSyllable[] {
  const s = input
    .normalize("NFC")
    .toLowerCase()
    .replace(/u:/g, "ü")
    .replace(/v/g, "ü")
    // Sau j q x y, pinyin chuẩn viết "u" (ju, qu, xu, yu) dù đọc là ü
    .replace(/([jqxy])([üǖǘǚǜ])/g, (_, c: string, u: string) => c + ({ ü: "u", ǖ: "ū", ǘ: "ú", ǚ: "ǔ", ǜ: "ù" } as Record<string, string>)[u]);
  const out: InputSyllable[] = [];
  const re = new RegExp(`([${LETTERS}]+)([0-5]?)`, "gu");
  for (const m of s.matchAll(re)) {
    const letters = m[1];
    const digit = m[2];
    const parts = splitWord(letters) ?? [letters];
    parts.forEach((p, i) => {
      const marked = toneOf(p);
      let tone: Tone | null = marked === 5 ? null : marked;
      if (digit && i === parts.length - 1) tone = digit === "0" ? 5 : (Number(digit) as Tone);
      out.push({ base: stripTones(p), tone });
    });
  }
  return out;
}

/** Hiện trước khi chấm: "ni3hao3" → "nǐ hǎo" */
export function previewPinyin(input: string): string {
  return parsePinyinInput(input)
    .map((s) => (s.tone ? markTone(s.base, s.tone) : s.base))
    .join(" ");
}

export type SyllableResult = {
  /** Âm tiết đúng (có dấu) */
  expected: string;
  /** Người học gõ (đã đặt dấu), null nếu thiếu */
  got: string | null;
  status: "ok" | "tone" | "wrong";
};

export type DictationGrade = {
  verdict: "correct" | "tone" | "wrong";
  syllables: SyllableResult[];
  /** Số âm tiết gõ thừa */
  extra: number;
  /** Không gõ số / dấu thanh nào */
  noTones: boolean;
};

/** Thanh được chấp nhận cho âm tiết i của đáp án (tính cả biến điệu khi nói) */
function acceptedTones(target: { base: string; tone: Tone }[], i: number): Tone[] | "any" {
  const { base, tone } = target[i];
  // Thanh nhẹ: người mới khó nghe, từ điển cũng ghi khác nhau → không tính lỗi
  if (tone === 5) return "any";
  // 不 / 一: sách ghi theo biến điệu, chấp nhận cả thanh gốc
  if (base === "bu" && (tone === 2 || tone === 4)) return [2, 4];
  if (base === "yi" && (tone === 1 || tone === 2 || tone === 4)) return [1, 2, 4];
  // Hai thanh 3 liền nhau: thanh 3 đầu đọc thành thanh 2
  if (tone === 3 && target[i + 1]?.tone === 3) return [3, 2];
  return [tone];
}

/** So pinyin người học gõ với đáp án, chỉ ra âm tiết sai thanh / sai âm */
export function gradeDictation(input: string, answerPinyin: string): DictationGrade {
  const target = syllablesOf(answerPinyin).map((s) => ({ text: s.toLowerCase(), base: stripTones(s), tone: toneOf(s) }));
  const got = parsePinyinInput(input);

  // Căn hai dãy âm tiết theo khoảng cách sửa (để gõ thiếu / thừa một âm vẫn chấm đúng phần còn lại)
  const n = target.length;
  const m = got.length;
  const dp = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const sub = dp[i - 1][j - 1] + (target[i - 1].base === got[j - 1].base ? 0 : 1);
      dp[i][j] = Math.min(sub, dp[i - 1][j] + 1, dp[i][j - 1] + 1);
    }
  }
  const pair: (InputSyllable | null)[] = Array(n).fill(null);
  let extra = 0;
  for (let i = n, j = m; i > 0 || j > 0; ) {
    if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + (target[i - 1].base === got[j - 1].base ? 0 : 1)) {
      pair[i - 1] = got[j - 1];
      i--;
      j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      i--;
    } else {
      extra++;
      j--;
    }
  }

  const syllables: SyllableResult[] = target.map((t, i) => {
    const g = pair[i];
    if (!g) return { expected: t.text, got: null, status: "wrong" };
    const shown = g.tone ? markTone(g.base, g.tone) : g.base;
    if (g.base !== t.base) return { expected: t.text, got: shown, status: "wrong" };
    const ok = acceptedTones(target, i);
    const toneOk = ok === "any" || (g.tone !== null && ok.includes(g.tone));
    return { expected: t.text, got: shown, status: toneOk ? "ok" : "tone" };
  });

  const allBase = extra === 0 && syllables.every((s) => s.status !== "wrong");
  const verdict = allBase && syllables.every((s) => s.status === "ok") ? "correct" : allBase ? "tone" : "wrong";
  return { verdict, syllables, extra, noTones: got.length > 0 && got.every((g) => g.tone === null) };
}

/* ------------------------------- Đề nghe chép ------------------------------- */

export type DictationItem = {
  id: string;
  zh: string;
  pinyin: string;
  vi: string;
  kind: "word" | "sentence";
  /** Có với từ vựng: từ sai được đưa lại vào hàng ôn tập */
  wordId?: string;
  hanViet?: string;
};

export const DICTATION_SIZE = 10;

/**
 * 10 câu: phần lớn là từ đã học (ưu tiên từ hay quên – `words` đã xếp từ yếu đến mạnh),
 * cộng khoảng 3 câu hội thoại ngắn nếu có.
 */
export function buildDictationSet(words: DictationItem[], sentences: DictationItem[], size = DICTATION_SIZE): DictationItem[] {
  const pick = <T,>(arr: T[], n: number) => {
    const copy = [...arr];
    const out: T[] = [];
    while (out.length < n && copy.length) out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
    return out;
  };
  const nSent = Math.min(sentences.length, 3);
  // Lấy ngẫu nhiên trong nhóm từ yếu nhất để mỗi lượt một khác
  const weakPool = words.slice(0, Math.max(size * 2, 12));
  const chosen = [...pick(weakPool, size - nSent), ...pick(sentences, nSent)];
  if (chosen.length < size) chosen.push(...pick(words.filter((w) => !chosen.includes(w)), size - chosen.length));
  return pick(chosen, chosen.length);
}
