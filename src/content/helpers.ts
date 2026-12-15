import type { CharacterNote, DialogueLine, Sentence, Word } from "./types";

/** Tạo từ vựng gọn. id = "w-" + chữ Hán (duy nhất toàn khoá, script kiểm tra sẽ báo trùng). */
export function w(
  hanzi: string,
  pinyin: string,
  hanViet: string,
  meaning: string,
  extra: Partial<Pick<Word, "pos" | "note" | "example">> = {},
): Word {
  return { id: `w-${hanzi}`, hanzi, pinyin, hanViet, meaning, ...extra };
}

export function s(zh: string, pinyin: string, vi: string): Sentence {
  return { zh, pinyin, vi };
}

export function l(speaker: string, zh: string, pinyin: string, vi: string): DialogueLine {
  return { speaker, zh, pinyin, vi };
}

export function c(
  char: string,
  pinyin: string,
  hanViet: string,
  meaning: string,
  mnemonic: string,
  parts?: string,
): CharacterNote {
  return { char, pinyin, hanViet, meaning, mnemonic, parts };
}
