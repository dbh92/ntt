/**
 * Kiểm tra nội dung bài học:
 *  - id từ vựng trùng lặp
 *  - số âm tiết pinyin ≠ số chữ Hán
 *  - pinyin khác với gợi ý của pinyin-pro (bỏ qua khác biệt thanh nhẹ / biến điệu 一 不)
 *  - số âm Hán Việt ≠ số chữ Hán
 *  - mảnh bài sắp xếp câu không khớp câu gốc
 * Chạy: npm run content:check
 */
import { pinyin as toPinyin } from "pinyin-pro";
import { allLessons } from "../src/content";
import { splitWord, stripTones, syllablesOf } from "../src/lib/pinyin";

let errors = 0;
let warnings = 0;
const err = (m: string) => {
  errors++;
  console.log("  ✖ " + m);
};
const warn = (m: string) => {
  warnings++;
  console.log("  ⚠ " + m);
};

const HAN = /\p{Script=Han}|〇/gu;
const hanChars = (s: string) => s.match(HAN) ?? [];

function checkLine(where: string, zh: string, py: string) {
  const chars = hanChars(zh);
  const syl = syllablesOf(py);
  if (chars.length !== syl.length) {
    err(`${where}: ${chars.length} chữ nhưng ${syl.length} âm tiết – "${zh}" / "${py}"`);
    return;
  }
  const ref = toPinyin(chars.join(""), { type: "array", toneType: "none" }) as string[];
  chars.forEach((ch, i) => {
    const mine = stripTones(syl[i]);
    const theirs = ref[i]?.replace("v", "ü");
    if (ch === "儿" && mine === "r") return;
    if (ch === "〇") return;
    if (ch === "了" && mine === "le") return; // trợ từ 了 đọc nhẹ "le", pinyin-pro đôi khi gợi ý "liǎo"
    if (ch === "谁" && mine === "shei") return; // shéi / shuí đều đúng, giáo trình dùng shéi
    if (theirs && mine !== theirs) warn(`${where}: ${ch} viết "${syl[i]}", pinyin-pro gợi ý "${ref[i]}"`);
  });
}

const ids = new Set<string>();
for (const lesson of allLessons) {
  console.log(`• ${lesson.slug}`);
  if (lesson.kind === "pinyin") {
    for (const d of lesson.drills) {
      if (d.type === "choose" && !d.options.includes(d.answer)) err(`drill ${d.zh}: đáp án không nằm trong lựa chọn`);
      if (d.type === "tone") checkLine(`drill ${d.zh}`, d.zh, d.pinyin);
    }
    continue;
  }
  for (const word of lesson.words) {
    if (ids.has(word.id)) err(`trùng id từ vựng ${word.id}`);
    ids.add(word.id);
    checkLine(`từ ${word.hanzi}`, word.hanzi, word.pinyin);
    const hv = word.hanViet.trim().split(/\s+/);
    if (hv.length !== hanChars(word.hanzi).length) err(`từ ${word.hanzi}: Hán Việt "${word.hanViet}" không khớp số chữ`);
    if (word.example) checkLine(`ví dụ ${word.hanzi}`, word.example.zh, word.example.pinyin);
    if (!splitWord(word.pinyin.replace(/\s+/g, ""))) err(`từ ${word.hanzi}: không tách được pinyin "${word.pinyin}"`);
  }
  lesson.dialogues.forEach((d) => d.lines.forEach((ln, i) => checkLine(`hội thoại "${d.title}" câu ${i + 1}`, ln.zh, ln.pinyin)));
  lesson.grammar.forEach((g) => g.examples.forEach((e, i) => checkLine(`ngữ pháp "${g.title}" ví dụ ${i + 1}`, e.zh, e.pinyin)));
  for (const ch of lesson.characters) checkLine(`chữ ${ch.char}`, ch.char, ch.pinyin);
  for (const a of lesson.arrange) {
    checkLine(`sắp xếp "${a.vi}"`, a.tokens.join(""), a.pinyin);
    if (a.tokens.length < 3) warn(`sắp xếp "${a.vi}": chỉ có ${a.tokens.length} mảnh`);
  }
}

console.log(`\n${errors} lỗi, ${warnings} cảnh báo`);
process.exit(errors ? 1 : 0);
