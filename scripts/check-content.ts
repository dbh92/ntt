/**
 * Kiểm tra nội dung bài học:
 *  - id từ vựng trùng lặp
 *  - số âm tiết pinyin ≠ số chữ Hán
 *  - pinyin khác với gợi ý của pinyin-pro (bỏ qua khác biệt thanh nhẹ / biến điệu 一 不)
 *  - số âm Hán Việt ≠ số chữ Hán
 *  - mảnh bài sắp xếp câu không khớp câu gốc
 *  - truyện đọc: chữ chưa học đến bài của truyện, từ mới khai báo thừa, đáp án câu hỏi sai vị trí
 * Chạy: npm run content:check
 */
import { pinyin as toPinyin } from "pinyin-pro";
import { allLessons, allStories, getLesson, readyStory } from "../src/content";
import { splitWord, stripTones, syllablesOf } from "../src/lib/pinyin";
import { unknownChars } from "../src/lib/story";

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

/* ------------------------------- Truyện đọc ------------------------------- */
const storySlugs = new Set<string>();
for (const story of allStories) {
  console.log(`• ${story.slug}`);
  if (storySlugs.has(story.slug) || getLesson(story.slug)) err(`trùng slug truyện ${story.slug}`);
  storySlugs.add(story.slug);
  let ready;
  try {
    ready = readyStory(story);
  } catch (e) {
    err((e as Error).message);
    continue;
  }
  checkLine("tên truyện", story.titleZh, story.titlePinyin);
  for (const gl of story.glossary) {
    checkLine(`từ mới ${gl.hanzi}`, gl.hanzi, gl.pinyin);
    if (gl.hanViet.trim().split(/\s+/).length !== hanChars(gl.hanzi).length) err(`từ mới ${gl.hanzi}: Hán Việt "${gl.hanViet}" không khớp số chữ`);
    const learned = ready.glossary.find((x) => x.hanzi === gl.hanzi && !x.isNew);
    if (learned) warn(`từ mới ${gl.hanzi} đã có ở Bài ${learned.lesson}, không cần khai báo`);
  }
  story.paragraphs.forEach((para, p) => para.forEach((sen, i) => checkLine(`đoạn ${p + 1} câu ${i + 1}`, sen.zh.replaceAll("|", ""), sen.pinyin)));
  const unknown = unknownChars(ready);
  if (unknown.length) err(`chữ chưa học đến ${story.afterLesson} (thêm vào glossary hoặc đổi câu): ${unknown.join(" ")}`);
  const used = new Set(ready.glossary.map((x) => x.hanzi));
  for (const gl of story.glossary) if (!used.has(gl.hanzi)) warn(`từ mới ${gl.hanzi} không xuất hiện trong truyện`);
  story.questions.forEach((q, i) => {
    if (!Number.isInteger(q.answer) || !q.options[q.answer]) err(`câu hỏi ${i + 1}: đáp án ${q.answer} không nằm trong lựa chọn`);
    if (new Set(q.options).size !== q.options.length) err(`câu hỏi ${i + 1}: có lựa chọn trùng nhau`);
  });
  if (story.questions.length < 2) warn(`chỉ có ${story.questions.length} câu hỏi đọc hiểu`);
}

console.log(`\n${errors} lỗi, ${warnings} cảnh báo`);
process.exit(errors ? 1 : 0);
