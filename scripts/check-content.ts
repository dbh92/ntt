/**
 * Kiểm tra nội dung bài học:
 *  - id từ vựng trùng lặp
 *  - số âm tiết pinyin ≠ số chữ Hán
 *  - pinyin khác với gợi ý của pinyin-pro (bỏ qua khác biệt thanh nhẹ / biến điệu 一 不)
 *  - số âm Hán Việt ≠ số chữ Hán
 *  - mảnh bài sắp xếp câu không khớp câu gốc
 *  - truyện đọc: chữ chưa học đến bài của truyện, từ mới khai báo thừa, đáp án câu hỏi sai vị trí
 *  - bài theo chuẩn HSK 3.0 (trường `hsk3`): thiếu thẻ từ chuẩn, dạy từ sớm, câu dùng chữ chưa học
 * Chạy: npm run content:check
 */
import { pinyin as toPinyin } from "pinyin-pro";
import { allLessons, allStories, getLesson, readyStory } from "../src/content";
import { HSK3 } from "./data/hsk3";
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

// Âm đọc phụ của chữ nhiều âm mà chuẩn HSK liệt kê riêng (长 zhǎng, 还 huán, 得 děi…): pinyin-pro hay đoán âm chính
const ALT_READINGS = new Map<string, Set<string>>();
for (const lv of [1, 2, 3] as const)
  for (const x of HSK3[lv].words)
    if (x.sense && x.hanzi.length === 1) ALT_READINGS.set(x.hanzi, (ALT_READINGS.get(x.hanzi) ?? new Set()).add(stripTones(x.sense)));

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
    if (ch === "一" && mine === "yao") return; // đọc số điện thoại, số phòng: 一 là yāo
    if (ch === "地" && mine === "de") return; // trợ từ kết cấu 地 (高兴地说), pinyin-pro hay gợi ý "dì"
    if (ch === "谁" && mine === "shei") return; // shéi / shuí đều đúng, giáo trình dùng shéi
    if (ALT_READINGS.get(ch)?.has(mine)) return;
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
    if (!word.pinyin.split(/[\s'’]+/).every((p) => splitWord(p))) err(`từ ${word.hanzi}: không tách được pinyin "${word.pinyin}"`);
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

/* ------------------------------ Chuẩn HSK 3.0 ------------------------------ */
// Bài có trường `hsk3`: đủ thẻ cho từ chuẩn của bài, không dạy sớm từ bài sau, câu chỉ dùng chữ đã học.
const CAST = ["阮兰", "王明", "李老师"]; // nhân vật xuyên suốt khoá học
const EXTRA_WORDS = new Set(["越南"]); // từ ngoài chuẩn nhưng cần cho người Việt
const learned = new Set(CAST.flatMap(hanChars));
const levelsBelow = (level: 1 | 2 | 3) => ([1, 2, 3] as const).filter((x) => x < level);
for (const lesson of allLessons) {
  if (lesson.kind !== "hsk") continue;
  for (const w of lesson.words) hanChars(w.hanzi).forEach((ch) => learned.add(ch));
  const tag = lesson.hsk3;
  if (!tag) continue;
  console.log(`• ${lesson.slug} ↔ chuẩn HSK ${tag.level} bài ${tag.lesson}`);
  const std = HSK3[tag.level];
  const earlier = new Set(levelsBelow(tag.level).flatMap((lv) => HSK3[lv].words.map((x) => x.hanzi)));
  // Một chữ có thể có nhiều mục chuẩn (过 guo ở bài 4, 过 guò ở bài 6), mỗi mục một bài gặp đầu
  const firstLessons = new Map<string, number[]>();
  for (const x of std.words) firstLessons.set(x.hanzi, [...(firstLessons.get(x.hanzi) ?? []), x.lessons[0]]);
  const cards = new Set(lesson.words.map((w) => w.hanzi));
  for (const sw of std.words)
    if (!sw.beyond && sw.lessons[0] === tag.lesson && !earlier.has(sw.hanzi) && !cards.has(sw.hanzi)) err(`thiếu thẻ cho từ chuẩn ${sw.hanzi}`);
  const names = [...levelsBelow(tag.level).flatMap((lv) => HSK3[lv].names), ...std.names.filter((n) => n.lesson <= tag.lesson)];
  for (const n of names) hanChars(n.hanzi).forEach((ch) => learned.add(ch));
  for (const w of lesson.words) {
    const firsts = firstLessons.get(w.hanzi);
    if (firsts === undefined) {
      if (!earlier.has(w.hanzi) && !EXTRA_WORDS.has(w.hanzi) && !names.some((n) => n.hanzi === w.hanzi))
        warn(`từ ${w.hanzi} không có trong chuẩn HSK ${tag.level}`);
    } else if (Math.min(...firsts) > tag.lesson) warn(`từ ${w.hanzi} thuộc bài ${Math.min(...firsts)} của chuẩn, đang dạy sớm`);
  }
  const texts: [string, string][] = [
    ...lesson.dialogues.flatMap((d) => d.lines.map((ln, i): [string, string] => [`hội thoại "${d.title}" câu ${i + 1}`, ln.zh])),
    ...lesson.words.flatMap((w): [string, string][] => (w.example ? [[`ví dụ ${w.hanzi}`, w.example.zh]] : [])),
    ...lesson.grammar.flatMap((g) => g.examples.map((e, i): [string, string] => [`ngữ pháp "${g.title}" ví dụ ${i + 1}`, e.zh])),
    ...lesson.arrange.map((a): [string, string] => [`sắp xếp "${a.vi}"`, a.tokens.join("")]),
  ];
  for (const [where, zh] of texts) {
    const unknown = [...new Set(hanChars(zh).filter((ch) => !learned.has(ch)))];
    if (unknown.length) err(`${where}: chữ chưa học ${unknown.join(" ")} – "${zh}"`);
  }
}
for (const level of [1, 2, 3] as const) {
  const placed = new Set(
    allLessons.flatMap((l) => {
      const tag = l.kind === "hsk" ? l.hsk3 : undefined;
      return l.kind === "hsk" && tag?.level === level ? l.words.map((w) => `${w.hanzi}@${tag.lesson}`) : [];
    }),
  );
  // Từ đã có thẻ ở cấp dưới (给, 药…) không tính lại
  const below = new Set(levelsBelow(level).flatMap((lv) => HSK3[lv].words.map((x) => x.hanzi)));
  const std = HSK3[level].words.filter((x) => !x.beyond && !below.has(x.hanzi));
  const done = std.filter((x) => placed.has(`${x.hanzi}@${x.lessons[0]}`)).length;
  if (placed.size) console.log(`\nChuẩn HSK ${level} (3.0): ${done}/${std.length} từ đã có thẻ đúng bài`);
}

console.log(`\n${errors} lỗi, ${warnings} cảnh báo`);
process.exit(errors ? 1 : 0);
