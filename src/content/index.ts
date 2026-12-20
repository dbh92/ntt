import { hsk1Chang1 } from "./hsk1-chang-1";
import { hsk1Chang2 } from "./hsk1-chang-2";
import { hsk1Chang3 } from "./hsk1-chang-3";
import { hsk2Chang1 } from "./hsk2-chang-1";
import { hsk2Chang2 } from "./hsk2-chang-2";
import { hsk2Chang3 } from "./hsk2-chang-3";
import { hsk3Chang1 } from "./hsk3-chang-1";
import { hsk3Chang2 } from "./hsk3-chang-2";
import { hsk3Chang3 } from "./hsk3-chang-3";
import { pinyinLessons } from "./pinyin-course";
import { stories } from "./stories";
import type { HskLesson, Lesson, Story, Unit, Word } from "./types";
import { prepareStory, type ReadyStory } from "@/lib/story";

export * from "./types";

/** Số bài HSK miễn phí (khoá Pinyin luôn miễn phí). Đổi ở đây là đổi toàn site. */
export const FREE_HSK_LESSONS = 3;

/*
 * Nội dung HSK theo chuẩn HSK 3.0 (giáo trình 《新HSK教程》, xem docs/hsk-3.0/).
 * HSK 1, HSK 2: mỗi cấp 15 bài, 3 chặng × 5 bài; HSK 3: 18 bài, 3 chặng × 6 bài.
 * Bài có hsk3: { level, lesson } khớp bài cùng số của giáo trình cùng cấp.
 */
const hsk1 = [...hsk1Chang1, ...hsk1Chang2, ...hsk1Chang3];
const hsk2 = [...hsk2Chang1, ...hsk2Chang2, ...hsk2Chang3];
const hsk3 = [...hsk3Chang1, ...hsk3Chang2, ...hsk3Chang3];

export const units: Unit[] = [
  { id: "pinyin", level: "Khởi động", title: "Nhập môn Pinyin", subtitle: "Phát âm chuẩn ngay từ đầu", color: "vermilion", lessons: pinyinLessons },
  { id: "hsk1-1", level: "HSK 1", title: "Chặng 1 · Làm quen", subtitle: "Chào hỏi, tên tuổi, quốc tịch, gia đình, ngày nghỉ", color: "jade", lessons: hsk1Chang1 },
  { id: "hsk1-2", level: "HSK 1", title: "Chặng 2 · Cuộc sống hằng ngày", subtitle: "Điện thoại, giờ giấc, nơi làm việc, lịch học, mua sắm", color: "indigo", lessons: hsk1Chang2 },
  { id: "hsk1-3", level: "HSK 1", title: "Chặng 3 · Bạn bè & đi lại", subtitle: "Đại học, thời tiết, gọi món, cuối tuần, đón người thân", color: "vermilion", lessons: hsk1Chang3 },
  { id: "hsk2-1", level: "HSK 2", title: "Chặng 4 · Đi chơi & thăm nhà", subtitle: "Mời ăn, đi lại, kỳ nghỉ, mua quần áo, thăm nhà bạn", color: "jade", lessons: hsk2Chang1 },
  { id: "hsk2-2", level: "HSK 2", title: "Chặng 5 · Sở thích & so sánh", subtitle: "Sinh nhật, thể thao, quán ăn, trà sữa, ôn thi", color: "indigo", lessons: hsk2Chang2 },
  { id: "hsk2-3", level: "HSK 2", title: "Chặng 6 · Cuộc sống ở Bắc Kinh", subtitle: "Ốm đau, thời tiết, lớp học, ăn Tết, Di Hoà Viên", color: "gold", lessons: hsk2Chang3 },
  { id: "hsk3-1", level: "HSK 3", title: "Chặng 7 · Trở lại Bắc Kinh", subtitle: "Sân bay, chuyển nhà, thảo nguyên, leo núi, tàu cao tốc", color: "jade", lessons: hsk3Chang1 },
  { id: "hsk3-2", level: "HSK 3", title: "Chặng 8 · Sống khoẻ, chơi vui", subtitle: "Quà cưới, nằm viện, hội thao, ôn thi, đi làm, bốn mùa", color: "indigo", lessons: hsk3Chang2 },
  { id: "hsk3-3", level: "HSK 3", title: "Chặng 9 · Bạn bè khắp nơi", subtitle: "Hàng xóm, tiệc năm mới, Nam Kinh, gấu trúc, du học, ăn Tết", color: "vermilion", lessons: hsk3Chang3 },
];

export const allLessons: Lesson[] = units.flatMap((u) => u.lessons);
/** Mọi bài HSK (mọi cấp), theo thứ tự lộ trình */
export const hskLessons: HskLesson[] = [...hsk1, ...hsk2, ...hsk3];
export const hsk1Lessons: HskLesson[] = hsk1;
export const hsk2Lessons: HskLesson[] = hsk2;
export const hsk3Lessons: HskLesson[] = hsk3;

type HskLevel = "hsk1" | "hsk2" | "hsk3";
const byLevel: Record<HskLevel, HskLesson[]> = { hsk1, hsk2, hsk3 };

/** Bài của một cấp HSK (nguồn câu hỏi thi thử) */
export function levelLessons(level: HskLevel): HskLesson[] {
  return byLevel[level];
}

/** Từ làm phương án nhiễu khi thi thử: mỗi cấp gồm cả từ của các cấp dưới */
export function levelWordPool(level: HskLevel): Word[] {
  const upTo = { hsk1: [hsk1], hsk2: [hsk1, hsk2], hsk3: [hsk1, hsk2, hsk3] }[level];
  return upTo.flat().flatMap((l) => l.words);
}

const bySlug = new Map(allLessons.map((l) => [l.slug, l]));

/** Bài đầu tiên của từng phần trong bài kiểm tra đầu vào (Pinyin, HSK 1–3) */
export function firstLessonOf(stage: "pinyin" | HskLevel): Lesson {
  return stage === "pinyin" ? pinyinLessons[0] : byLevel[stage][0];
}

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
