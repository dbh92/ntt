import { hsk1Part1 } from "./hsk1-part1";
import { hsk1Part2 } from "./hsk1-part2";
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

const hsk1 = [...hsk1Part1, ...hsk1Part2];
const hsk2 = [...hsk2Part1, ...hsk2Part2, ...hsk2Part3];

export const units: Unit[] = [
  { id: "pinyin", level: "Khởi động", title: "Nhập môn Pinyin", subtitle: "Phát âm chuẩn ngay từ đầu", color: "vermilion", lessons: pinyinLessons },
  { id: "hsk1-1", level: "HSK 1", title: "Chặng 1 · Làm quen", subtitle: "Chào hỏi, giới thiệu bản thân", color: "jade", lessons: hsk1.slice(0, 4) },
  { id: "hsk1-2", level: "HSK 1", title: "Chặng 2 · Con số & thời gian", subtitle: "Tuổi, gia đình, ngày giờ", color: "gold", lessons: hsk1.slice(4, 8) },
  { id: "hsk1-3", level: "HSK 1", title: "Chặng 3 · Cuộc sống hằng ngày", subtitle: "Ăn uống, mua sắm, đi lại", color: "indigo", lessons: hsk1.slice(8, 12) },
  { id: "hsk2-1", level: "HSK 2", title: "Chặng 4 · Nhịp sống", subtitle: "Thói quen, thể thao, hỏi đường, mua sắm", color: "vermilion", lessons: hsk2.slice(0, 4) },
  { id: "hsk2-2", level: "HSK 2", title: "Chặng 5 · Kết nối", subtitle: "Sức khoẻ, hẹn gặp, du lịch, quà tặng", color: "jade", lessons: hsk2.slice(4, 8) },
  { id: "hsk2-3", level: "HSK 2", title: "Chặng 6 · Hoà nhập", subtitle: "Nhà hàng, trường lớp, nhà mới, công sở", color: "gold", lessons: hsk2.slice(8, 12) },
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
