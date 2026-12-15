/**
 * Chép dữ liệu nét chữ (hanzi-writer-data) của mọi chữ Hán xuất hiện trong nội dung
 * sang public/hanzi/<chữ>.json – để tập viết chạy offline, không phụ thuộc CDN.
 * Chạy tự động trước `npm run dev` / `npm run build`.
 */
import fs from "node:fs";
import path from "node:path";
import { allLessons } from "../src/content";

const chars = new Set<string>("中学生你好我是汉字");
const collect = (s?: string) => {
  for (const ch of s ?? "") if (/\p{Script=Han}/u.test(ch)) chars.add(ch);
};

collect(JSON.stringify(allLessons));

const src = path.join(process.cwd(), "node_modules", "hanzi-writer-data");
const out = path.join(process.cwd(), "public", "hanzi");
fs.mkdirSync(out, { recursive: true });

let copied = 0;
const missing: string[] = [];
for (const ch of chars) {
  const from = path.join(src, `${ch}.json`);
  if (!fs.existsSync(from)) {
    missing.push(ch);
    continue;
  }
  fs.copyFileSync(from, path.join(out, `${ch}.json`));
  copied++;
}

fs.copyFileSync(path.join(src, "ARPHICPL.TXT"), path.join(out, "LICENSE-ARPHICPL.txt"));
// Chữ có ô tập viết (phần Chữ Hán của bài, trang Luyện viết) hoặc nằm trong từ vựng: thiếu dữ liệu là lỗi thật.
// Chữ khác (bộ thủ trong phần giải thích cấu tạo như 𠂇 ⻊, số 〇 trong câu) không cần dữ liệu nét.
const practiced = new Set<string>();
for (const l of allLessons) {
  if (l.kind !== "hsk") continue;
  for (const c of l.characters) practiced.add(c.char);
  for (const w of l.words) for (const ch of w.hanzi) practiced.add(ch);
}
const important = missing.filter((ch) => practiced.has(ch));
console.log(`Đã chép dữ liệu nét của ${copied} chữ → public/hanzi`);
if (important.length) console.warn(`⚠ Thiếu dữ liệu nét cho chữ cần tập viết: ${important.join(" ")}`);
