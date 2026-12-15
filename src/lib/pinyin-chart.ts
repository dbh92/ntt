import syllableList from "@/content/generated/syllables.json";

/** Cột: thanh mẫu (phụ âm đầu). "" = không có phụ âm đầu. */
export const INITIALS = ["", "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x", "zh", "ch", "sh", "r", "z", "c", "s"] as const;

/** Hàng: vận mẫu (vần), chia nhóm theo âm đầu vần như bảng chuẩn. */
export const FINAL_GROUPS: { id: string; label: string; finals: string[] }[] = [
  { id: "a", label: "Vần đơn & vần ghép", finals: ["a", "o", "e", "er", "ai", "ei", "ao", "ou", "an", "en", "ang", "eng", "ong"] },
  { id: "i", label: "Nhóm i", finals: ["i", "ia", "ie", "iao", "iu", "ian", "in", "iang", "ing", "iong"] },
  { id: "u", label: "Nhóm u", finals: ["u", "ua", "uo", "uai", "ui", "uan", "un", "uang", "ueng"] },
  { id: "ü", label: "Nhóm ü", finals: ["ü", "üe", "üan", "ün"] },
];

const ZERO: Record<string, string> = {
  yi: "i", ya: "ia", ye: "ie", yao: "iao", you: "iu", yan: "ian", yin: "in", yang: "iang", ying: "ing", yong: "iong",
  wu: "u", wa: "ua", wo: "uo", wai: "uai", wei: "ui", wan: "uan", wen: "un", wang: "uang", weng: "ueng",
  yu: "ü", yue: "üe", yuan: "üan", yun: "ün",
};

const INITIALS_BY_LEN = [...INITIALS].filter(Boolean).sort((a, b) => b.length - a.length);

/** "zhuang" → { initial: "zh", final: "uang" }; "yue" → { "", "üe" }; "ju" → { "j", "ü" } */
export function decompose(syllable: string): { initial: string; final: string } | null {
  if (ZERO[syllable]) return { initial: "", final: ZERO[syllable] };
  const ini = INITIALS_BY_LEN.find((i) => syllable.startsWith(i) && syllable.length > i.length);
  if (!ini) return { initial: "", final: syllable };
  let fin = syllable.slice(ini.length);
  if ("jqx".includes(ini) && fin.startsWith("u")) fin = "ü" + fin.slice(1);
  return { initial: ini, final: fin };
}

export type ChartGrid = {
  /** final → initial → syllable */
  cells: Record<string, Record<string, string>>;
  /** Âm không nằm trong bảng chuẩn (m, n, ng, hm, ê…) */
  others: string[];
};

export function buildGrid(): ChartGrid {
  const known = new Set(FINAL_GROUPS.flatMap((g) => g.finals));
  const cells: ChartGrid["cells"] = {};
  const others: string[] = [];
  for (const s of syllableList as string[]) {
    const d = decompose(s);
    if (!d || !known.has(d.final) || !(INITIALS as readonly string[]).includes(d.initial)) {
      others.push(s);
      continue;
    }
    (cells[d.final] ??= {})[d.initial] = s;
  }
  return { cells, others };
}
