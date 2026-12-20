import { hsk1Chang1 } from "./hsk1-chang-1";
import { hsk1Chang2 } from "./hsk1-chang-2";
import { hsk1Chang3 } from "./hsk1-chang-3";
import { hsk1Part1 } from "./hsk1-part1";
import { hsk1Part2 } from "./hsk1-part2";
import { hsk2Chang1 } from "./hsk2-chang-1";
import { hsk2Chang2 } from "./hsk2-chang-2";
import { hsk2Part1 } from "./hsk2-part1";
import { hsk2Part2 } from "./hsk2-part2";
import { hsk2Part3 } from "./hsk2-part3";
import { pinyinLessons } from "./pinyin-course";
import { stories } from "./stories";
import type { HskLesson, Lesson, Story, Unit, Word } from "./types";
import { prepareStory, type ReadyStory } from "@/lib/story";

export * from "./types";

/** Số bài HSK miễn phí (khoá Pinyin luôn miễn phí). Đổi ở đây là đổi toàn site. */
export const FREE_HSK_LESSONS = 3;

/*
 * Đang chuyển nội dung sang chuẩn HSK 3.0 (docs/hsk-3.0/lo-trinh.md).
 * Bài mới (hsk1-chang-*.ts, hsk2-chang-*.ts) đứng trước bài cũ cùng cấp. Bài cũ tạm giữ nhưng bỏ những từ
 * đã chuyển sang bài mới; bài cũ còn dưới 4 từ thì bỏ hẳn. Xoá phần "bài cũ" khi đã làm xong HSK 2 theo chuẩn mới.
 */
const hsk1New = [...hsk1Chang1, ...hsk1Chang2, ...hsk1Chang3];
const hsk2New = [...hsk2Chang1, ...hsk2Chang2];
const moved = new Set([...hsk1New, ...hsk2New].flatMap((l) => l.words.map((w) => w.id)));
const trimmed = (lessons: HskLesson[]) =>
  lessons.map((l) => ({ ...l, words: l.words.filter((w) => !moved.has(w.id)) })).filter((l) => l.words.length >= 4);

const oldUnits: Omit<Unit, "lessons">[] = [
  { id: "hsk1-cu-1", level: "HSK 1", title: "Chặng cũ · Làm quen", subtitle: "Bài cũ, đang chuyển sang chuẩn HSK 3.0", color: "gold" },
  { id: "hsk1-cu-2", level: "HSK 1", title: "Chặng cũ · Con số & thời gian", subtitle: "Bài cũ, đang chuyển sang chuẩn HSK 3.0", color: "indigo" },
  { id: "hsk1-cu-3", level: "HSK 1", title: "Chặng cũ · Cuộc sống hằng ngày", subtitle: "Bài cũ, đang chuyển sang chuẩn HSK 3.0", color: "vermilion" },
  { id: "hsk2-cu-1", level: "HSK 2", title: "Chặng cũ · Nhịp sống", subtitle: "Bài cũ, đang chuyển sang chuẩn HSK 3.0", color: "vermilion" },
  { id: "hsk2-cu-2", level: "HSK 2", title: "Chặng cũ · Kết nối", subtitle: "Bài cũ, đang chuyển sang chuẩn HSK 3.0", color: "jade" },
  { id: "hsk2-cu-3", level: "HSK 2", title: "Chặng cũ · Hoà nhập", subtitle: "Bài cũ, đang chuyển sang chuẩn HSK 3.0", color: "gold" },
];
const oldLessons = [...hsk1Part1, ...hsk1Part2, ...hsk2Part1, ...hsk2Part2, ...hsk2Part3];
const legacyUnits: Unit[] = oldUnits
  .map((u, i) => ({ ...u, lessons: trimmed(oldLessons.slice(i * 4, i * 4 + 4)) }))
  .filter((u) => u.lessons.length > 0);

// Đánh số lại bài cũ nối tiếp bài mới
let n = hsk1New.length + hsk2New.length;
for (const u of legacyUnits) u.lessons = (u.lessons as HskLesson[]).map((l) => ({ ...l, number: ++n }));

const legacyHsk1 = legacyUnits.filter((u) => u.id.startsWith("hsk1")).flatMap((u) => u.lessons as HskLesson[]);
const hsk1 = [...hsk1New, ...legacyHsk1];
const legacyHsk2Units = legacyUnits.filter((u) => u.id.startsWith("hsk2"));
const hsk2 = [...hsk2New, ...legacyHsk2Units.flatMap((u) => u.lessons as HskLesson[])];

export const units: Unit[] = [
  { id: "pinyin", level: "Khởi động", title: "Nhập môn Pinyin", subtitle: "Phát âm chuẩn ngay từ đầu", color: "vermilion", lessons: pinyinLessons },
  { id: "hsk1-1", level: "HSK 1", title: "Chặng 1 · Làm quen", subtitle: "Chào hỏi, tên tuổi, quốc tịch, gia đình, ngày nghỉ", color: "jade", lessons: hsk1New.slice(0, 5) },
  { id: "hsk1-2", level: "HSK 1", title: "Chặng 2 · Cuộc sống hằng ngày", subtitle: "Điện thoại, giờ giấc, nơi làm việc, lịch học, mua sắm", color: "indigo", lessons: hsk1New.slice(5, 10) },
  { id: "hsk1-3", level: "HSK 1", title: "Chặng 3 · Bạn bè & đi lại", subtitle: "Đại học, thời tiết, gọi món, cuối tuần, đón người thân", color: "vermilion", lessons: hsk1New.slice(10, 15) },
  ...legacyUnits.filter((u) => u.id.startsWith("hsk1")),
  { id: "hsk2-1", level: "HSK 2", title: "Chặng 4 · Đi chơi & thăm nhà", subtitle: "Mời ăn, đi lại, kỳ nghỉ, mua quần áo, thăm nhà bạn", color: "jade", lessons: hsk2New.slice(0, 5) },
  { id: "hsk2-2", level: "HSK 2", title: "Chặng 5 · Sở thích & so sánh", subtitle: "Sinh nhật, thể thao, quán ăn, trà sữa, ôn thi", color: "indigo", lessons: hsk2New.slice(5, 10) },
  ...legacyHsk2Units,
];

export const allLessons: Lesson[] = units.flatMap((u) => u.lessons);
/** Mọi bài HSK (mọi cấp), theo thứ tự lộ trình */
export const hskLessons: HskLesson[] = [...hsk1, ...hsk2];
export const hsk1Lessons: HskLesson[] = hsk1;
export const hsk2Lessons: HskLesson[] = hsk2;

/** Bài của một cấp HSK (nguồn câu hỏi thi thử) */
export function levelLessons(level: "hsk1" | "hsk2"): HskLesson[] {
  return level === "hsk1" ? hsk1 : hsk2;
}

/** Từ làm phương án nhiễu khi thi thử: HSK 2 gồm cả từ HSK 1 */
export function levelWordPool(level: "hsk1" | "hsk2"): Word[] {
  return (level === "hsk1" ? hsk1 : [...hsk1, ...hsk2]).flatMap((l) => l.words);
}

const bySlug = new Map(allLessons.map((l) => [l.slug, l]));

export function getLesson(slug: string): Lesson | undefined {
  return bySlug.get(slug);
}

export function isFreeLesson(lesson: Lesson): boolean {
  return lesson.kind === "pinyin" || lesson.number <= FREE_HSK_LESSONS;
}

export function getUnit(id: string): Unit | undefined {
  return units.find((u) => u.id === id);
}

/** Chặng phía sau (để gợi ý sau khi kiểm tra) */
export function nextUnit(id: string): Unit | undefined {
  const i = units.findIndex((u) => u.id === id);
  return i >= 0 ? units[i + 1] : undefined;
}

export function unitOf(slug: string): Unit | undefined {
  return units.find((u) => u.lessons.some((l) => l.slug === slug));
}

/** Bài kế tiếp trên lộ trình */
export function nextLesson(slug: string): Lesson | undefined {
  const i = allLessons.findIndex((l) => l.slug === slug);
  return i >= 0 ? allLessons[i + 1] : undefined;
}

/** Tra từ theo id (cho thẻ ôn tập) */
const wordIndex = new Map<string, { word: Word; lesson: HskLesson }>();
for (const lesson of hskLessons) for (const word of lesson.words) wordIndex.set(word.id, { word, lesson });

export function getWord(id: string) {
  return wordIndex.get(id);
}

export const totalWords = wordIndex.size;

export function lessonLabel(lesson: Lesson): string {
  return lesson.kind === "pinyin" ? `Pinyin ${lesson.number}` : `Bài ${lesson.number}`;
}

/* ------------------------------- Truyện đọc ------------------------------- */

export const allStories: Story[] = stories;

const storyBySlug = new Map(stories.map((s) => [s.slug, s]));

export function getStory(slug: string): Story | undefined {
  return storyBySlug.get(slug);
}

/** Bài mà truyện đứng sau trên lộ trình */
export function storyLesson(story: Story): HskLesson {
  const lesson = getLesson(story.afterLesson);
  if (lesson?.kind !== "hsk") throw new Error(`Truyện ${story.slug}: afterLesson "${story.afterLesson}" không phải bài HSK`);
  return lesson;
}

/** Truyện miễn phí khi bài nó đứng sau miễn phí */
export function isFreeStory(story: Story): boolean {
  return isFreeLesson(storyLesson(story));
}

/** Các truyện đứng ngay sau một bài */
export function storiesAfter(slug: string): Story[] {
  return stories.filter((s) => s.afterLesson === slug);
}

/** Truyện đã tách từ, tra nghĩa bằng từ của các bài đến bài của truyện */
export function readyStory(story: Story): ReadyStory {
  const upTo = storyLesson(story).number;
  return prepareStory(
    story,
    hskLessons.filter((l) => l.number <= upTo),
  );
}

export function storyLabel(story: Story): string {
  return `Truyện ${story.number}`;
}
