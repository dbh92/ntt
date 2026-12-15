import type { Tone } from "./pinyin";

export type MainTone = 1 | 2 | 3 | 4;
export const MAIN_TONES: MainTone[] = [1, 2, 3, 4];

/** Một âm tiết có đủ 4 thanh, mỗi thanh một chữ Hán thông dụng (để máy đọc đúng thanh) */
export type ToneSyllable = { syllable: string; tones: Record<MainTone, { char: string; pinyin: string }> };

/** Từ hai âm tiết dùng cho cấp 2 */
export type TonePairWord = { id: string; hanzi: string; pinyin: string; meaning: string; bases: [string, string]; tones: [MainTone, MainTone] };

export type ToneQuestion =
  | { kind: "single"; id: string; syllable: ToneSyllable; answer: MainTone }
  | { kind: "pair"; id: string; word: TonePairWord; options: [MainTone, MainTone][]; answer: number };

export const DRILL_SIZE = 15;

/* ------------------------ Thống kê nhầm lẫn (lưu trên máy) ------------------------ */

/** confusion[đúng][đã chọn] = số lần. Lưu ở localStorage để khách cũng dùng được. */
export type ToneStats = { confusion: Record<string, Record<string, number>>; answered: number; correct: number };

export const STATS_KEY = "ntt-tone-stats-v1";

export function emptyStats(): ToneStats {
  return { confusion: {}, answered: 0, correct: 0 };
}

export function recordAnswer(stats: ToneStats, expected: MainTone[], chosen: MainTone[]): ToneStats {
  const next: ToneStats = { confusion: structuredClone(stats.confusion), answered: stats.answered + 1, correct: stats.correct };
  let allOk = true;
  expected.forEach((e, i) => {
    const c = chosen[i];
    const row = (next.confusion[e] ??= {});
    row[c] = (row[c] ?? 0) + 1;
    if (c !== e) allOk = false;
  });
  if (allOk) next.correct++;
  return next;
}

/** Tỷ lệ nghe sai của từng thanh (0–1), có làm mượt để thanh ít dữ liệu không bị phóng đại */
export function errorRates(stats: ToneStats): Record<MainTone, number> {
  const out = {} as Record<MainTone, number>;
  for (const t of MAIN_TONES) {
    const row = stats.confusion[t] ?? {};
    const total = Object.values(row).reduce((a, b) => a + b, 0);
    const wrong = total - (row[t] ?? 0);
    out[t] = (wrong + 0.5) / (total + 4);
  }
  return out;
}

/** Các cặp hay nhầm nhất: "nghe thanh a mà chọn thanh b" */
export function topConfusions(stats: ToneStats, limit = 2): { heard: MainTone; chose: MainTone; count: number }[] {
  const list: { heard: MainTone; chose: MainTone; count: number }[] = [];
  for (const [e, row] of Object.entries(stats.confusion)) {
    for (const [c, n] of Object.entries(row)) if (e !== c && n > 0) list.push({ heard: Number(e) as MainTone, chose: Number(c) as MainTone, count: n });
  }
  return list.sort((a, b) => b.count - a.count).slice(0, limit);
}

/* --------------------------------- Mẹo phân biệt --------------------------------- */

const PAIR_TIPS: Record<string, string> = {
  "2-3": "Thanh 2 đi lên một mạch như khi hỏi lại “hả?”. Thanh 3 trầm xuống thấp trước. Khi nói nhanh, thanh 3 thường chỉ còn phần trầm thấp, nghe như bị nén lại.",
  "1-4": "Thanh 1 giữ cao và đều như đang hát một nốt. Thanh 4 rơi mạnh, dứt khoát từ cao xuống như khi ra lệnh “đi!”, giống dấu huyền nhưng bắt đầu cao hơn nhiều.",
  "1-2": "Thanh 1 bằng phẳng từ đầu đến cuối. Thanh 2 bắt đầu ở giữa rồi vút lên, gần với dấu sắc tiếng Việt.",
  "3-4": "Cả hai đều có đoạn đi xuống, nhưng thanh 4 bắt đầu từ rất cao và ngắn gọn. Thanh 3 bắt đầu thấp và kéo dài, gần với dấu hỏi.",
  "2-4": "Thanh 2 đi lên, thanh 4 đi xuống. Thử vẽ hướng giọng bằng tay khi nghe: tay đi lên hay đi xuống?",
  "1-3": "Thanh 1 cao suốt, thanh 3 xuống rất thấp. Chú ý độ cao: thanh 1 là âm cao nhất trong giọng của bạn.",
};

export function tipFor(a: MainTone, b: MainTone): string {
  return PAIR_TIPS[[a, b].sort().join("-")] ?? "";
}

export const TONE_HINT: Record<MainTone, string> = {
  1: "cao, đều",
  2: "đi lên",
  3: "xuống thấp rồi lên",
  4: "rơi mạnh",
};

/* ---------------------------------- Tạo đề ---------------------------------- */

const rand = (n: number) => Math.floor(Math.random() * n);

function weightedTone(rates: Record<MainTone, number>): MainTone {
  // Thanh hay nghe sai được hỏi nhiều hơn (tối thiểu vẫn có đủ 4 thanh)
  const w = MAIN_TONES.map((t) => 1 + rates[t] * 6);
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < 4; i++) if ((r -= w[i]) <= 0) return MAIN_TONES[i];
  return 4;
}

export function buildSingleDrill(syllables: ToneSyllable[], stats: ToneStats, size = DRILL_SIZE): ToneQuestion[] {
  const rates = errorRates(stats);
  const used = new Set<string>();
  const out: ToneQuestion[] = [];
  for (let k = 0; out.length < size && k < size * 10; k++) {
    const s = syllables[rand(syllables.length)];
    if (used.has(s.syllable) && used.size < syllables.length) continue;
    used.add(s.syllable);
    out.push({ kind: "single", id: `${s.syllable}-${out.length}`, syllable: s, answer: weightedTone(rates) });
  }
  return out;
}

const pairKey = (p: [MainTone, MainTone]) => p.join("");

/** Phương án nhiễu: đổi một âm sang thanh hay nhầm (2↔3, 1↔4), rồi tới các cặp ngẫu nhiên */
function pairOptions(answer: [MainTone, MainTone]): [MainTone, MainTone][] {
  const swap: Record<MainTone, MainTone[]> = { 1: [4, 2], 2: [3, 1], 3: [2, 4], 4: [1, 3] };
  const cands: [MainTone, MainTone][] = [
    [swap[answer[0]][0], answer[1]],
    [answer[0], swap[answer[1]][0]],
    [swap[answer[0]][1], answer[1]],
    [answer[0], swap[answer[1]][1]],
    [swap[answer[0]][0], swap[answer[1]][0]],
  ];
  const seen = new Set([pairKey(answer)]);
  const opts: [MainTone, MainTone][] = [answer];
  for (const c of cands.sort(() => Math.random() - 0.5)) {
    // Bỏ "3+3": khi nói thành 2+3, dễ gây tranh cãi
    if (opts.length >= 4 || seen.has(pairKey(c)) || (c[0] === 3 && c[1] === 3)) continue;
    seen.add(pairKey(c));
    opts.push(c);
  }
  return opts.sort(() => Math.random() - 0.5);
}

export function buildPairDrill(words: TonePairWord[], size = DRILL_SIZE): ToneQuestion[] {
  const pool = [...words].sort(() => Math.random() - 0.5).slice(0, size);
  return pool.map((w, i) => {
    const options = pairOptions(w.tones);
    return { kind: "pair", id: `${w.id}-${i}`, word: w, options, answer: options.findIndex((o) => pairKey(o) === pairKey(w.tones)) };
  });
}

/** Từ nào dùng được cho cấp 2: đúng 2 âm tiết, không thanh nhẹ, không biến điệu (3+3, 不, 一) */
export function isPairCandidate(syllables: { base: string; tone: Tone }[]): boolean {
  if (syllables.length !== 2) return false;
  if (syllables.some((s) => s.tone === 5 || s.base === "bu" || s.base === "yi")) return false;
  return !(syllables[0].tone === 3 && syllables[1].tone === 3);
}
