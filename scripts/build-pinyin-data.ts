/**
 * Sinh dữ liệu cho bảng pinyin: với mỗi âm tiết + thanh, chọn 1 chữ Hán THÔNG DỤNG
 * và CHỈ CÓ MỘT cách đọc, để máy đọc (TTS) phát âm đúng thanh.
 *
 * Nguồn chữ: bảng GB2312 cấp 1 (3.755 chữ thông dụng nhất) rồi cấp 2.
 * Chạy: npx tsx scripts/build-pinyin-data.ts
 */
import fs from "node:fs";
import path from "node:path";
import { pinyin } from "pinyin-pro";
import { hskLessons } from "../src/content";

const decoder = new TextDecoder("gb18030");

function gb2312Range(rowStart: number, rowEnd: number): string[] {
  const chars: string[] = [];
  for (let hi = rowStart; hi <= rowEnd; hi++) {
    for (let lo = 0xa1; lo <= 0xfe; lo++) {
      const ch = decoder.decode(new Uint8Array([hi, lo]));
      if (ch.length === 1 && /\p{Script=Han}/u.test(ch)) chars.push(ch);
    }
  }
  return chars;
}

const level1 = gb2312Range(0xb0, 0xd7);
const level2 = gb2312Range(0xd8, 0xf7);

type Entry = { char: string; pinyin: string; common: boolean };
const map: Record<string, Partial<Record<1 | 2 | 3 | 4, Entry>>> = {};

/** Mọi âm tiết (không dấu) xuất hiện ở bất kỳ cách đọc nào – dùng để tách pinyin */
const allSyllables = new Set<string>();

function consider(ch: string, common: boolean) {
  const readings = pinyin(ch, { multiple: true, type: "array" }) as string[];
  for (const r of pinyin(ch, { multiple: true, type: "array", toneType: "none" }) as string[]) {
    if (/^[a-zü]+$/.test(r)) allSyllables.add(r);
  }
  if (readings.length !== 1) return; // bỏ chữ đa âm
  const marked = readings[0];
  const num = (pinyin(ch, { toneType: "num", type: "array" }) as string[])[0];
  const m = /^([a-zü]+)([0-4])$/.exec(num);
  if (!m) return;
  const base = m[1];
  const tone = Number(m[2]);
  if (tone < 1 || tone > 4) return;
  map[base] ??= {};
  const slot = map[base] as Record<number, Entry>;
  if (!slot[tone]) slot[tone] = { char: ch, pinyin: marked, common };
}

// Ưu tiên chữ đã xuất hiện trong bài học → người học nghe chữ quen thuộc
for (const lesson of hskLessons) for (const word of lesson.words) for (const ch of word.hanzi) consider(ch, true);
for (const ch of level1) consider(ch, true);
for (const ch of level2) consider(ch, false);

const sorted = Object.fromEntries(Object.keys(map).sort().map((k) => [k, map[k]]));
const dir = path.join(process.cwd(), "src", "content", "generated");
fs.mkdirSync(dir, { recursive: true });
const out = path.join(dir, "pinyin-chart.json");
fs.writeFileSync(out, JSON.stringify(sorted) + "\n");
fs.writeFileSync(
  path.join(dir, "syllables.json"),
  JSON.stringify([...allSyllables].sort()) + "\n",
);
console.log(`Tổng số âm tiết hợp lệ: ${allSyllables.size}`);

const combos = Object.values(map).reduce((n, v) => n + Object.keys(v).length, 0);
console.log(`Cấp 1: ${level1.length} chữ, cấp 2: ${level2.length} chữ`);
console.log(`${Object.keys(map).length} âm tiết, ${combos} tổ hợp âm tiết + thanh → ${out}`);
console.log("Ví dụ ma:", map["ma"], " lü:", map["lü"], " jue:", map["jue"]);
