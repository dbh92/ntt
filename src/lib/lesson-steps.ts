import type { Lesson } from "@/content/types";

export type StepId = "vocab" | "dialogue" | "grammar" | "hanzi" | "practice" | "learn" | "drill";

export const HSK_STEPS: { id: StepId; label: string; short: string }[] = [
  { id: "vocab", label: "Từ vựng", short: "Từ" },
  { id: "dialogue", label: "Hội thoại", short: "Thoại" },
  { id: "grammar", label: "Ngữ pháp", short: "N.pháp" },
  { id: "hanzi", label: "Chữ Hán", short: "Chữ" },
  { id: "practice", label: "Luyện tập", short: "Luyện" },
];

export const PINYIN_STEPS: { id: StepId; label: string; short: string }[] = [
  { id: "learn", label: "Bài giảng", short: "Học" },
  { id: "drill", label: "Luyện nghe", short: "Luyện" },
];

export function stepsFor(lesson: Pick<Lesson, "kind">) {
  return lesson.kind === "pinyin" ? PINYIN_STEPS : HSK_STEPS;
}

export function isStepValid(lesson: Pick<Lesson, "kind">, step: string): step is StepId {
  return stepsFor(lesson).some((s) => s.id === step);
}
