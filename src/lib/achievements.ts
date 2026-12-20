/** Thành tích: tính từ dữ liệu sẵn có, không cần lưu riêng. */

export type AchievementInput = {
  bestStreak: number;
  xp: number;
  mastered: number;
  lessonsCompleted: number;
  /** Số bài HSK đã hoàn thành / tổng số bài HSK */
  hskCompleted: number;
  hskTotal: number;
  hsk2Completed: number;
  hsk2Total: number;
  hsk3Completed: number;
  hsk3Total: number;
  testsPassed: number;
  testsTotal: number;
  perfectTest: boolean;
  practiced: boolean;
  toneCorrect: number;
  tonePerfectPair: boolean;
  dictationCorrect: number;
  /** Số truyện đọc ngắn đã đọc xong */
  storiesRead: number;
};

export type Achievement = {
  id: string;
  /** Chữ Hán làm biểu tượng huy hiệu */
  char: string;
  /** Âm Hán Việt của chữ biểu tượng */
  hv: string;
  title: string;
  desc: string;
  current: number;
  target: number;
  done: boolean;
  tone: "brand" | "jade" | "gold" | "indigo";
};

type Def = Omit<Achievement, "current" | "done"> & { value: (i: AchievementInput) => number };

const DEFS: Def[] = [
  { id: "first-lesson", char: "始", hv: "thuỷ", title: "Khởi đầu", desc: "Hoàn thành bài học đầu tiên", target: 1, tone: "brand", value: (i) => i.lessonsCompleted },
  { id: "streak-3", char: "勤", hv: "cần", title: "Chăm chỉ", desc: "Học 3 ngày liên tiếp", target: 3, tone: "gold", value: (i) => i.bestStreak },
  { id: "streak-7", char: "恒", hv: "hằng", title: "Kiên trì", desc: "Học 7 ngày liên tiếp", target: 7, tone: "gold", value: (i) => i.bestStreak },
  { id: "streak-30", char: "毅", hv: "nghị", title: "Bền bỉ", desc: "Học 30 ngày liên tiếp", target: 30, tone: "gold", value: (i) => i.bestStreak },
  { id: "words-25", char: "词", hv: "từ", title: "Vốn từ đầu tiên", desc: "Nhớ chắc 25 từ", target: 25, tone: "indigo", value: (i) => i.mastered },
  { id: "words-100", char: "博", hv: "bác", title: "Uyên bác", desc: "Nhớ chắc 100 từ", target: 100, tone: "indigo", value: (i) => i.mastered },
  { id: "practice", char: "练", hv: "luyện", title: "Luyện công", desc: "Hoàn thành một lượt luyện tập nhanh", target: 1, tone: "jade", value: (i) => (i.practiced ? 1 : 0) },
  { id: "tone-100", char: "聪", hv: "thông", title: "Thính tai", desc: "Nghe đúng 100 câu luyện tai thanh điệu", target: 100, tone: "jade", value: (i) => i.toneCorrect },
  { id: "tone-perfect", char: "准", hv: "chuẩn", title: "Tai chuẩn", desc: "Đúng 15/15 một lượt luyện thanh cấp 2 (từ hai âm tiết)", target: 1, tone: "jade", value: (i) => (i.tonePerfectPair ? 1 : 0) },
  { id: "dictation-50", char: "写", hv: "tả", title: "Chép chuẩn", desc: "Nghe chép đúng 50 câu", target: 50, tone: "indigo", value: (i) => i.dictationCorrect },
  { id: "stories-3", char: "读", hv: "độc", title: "Ham đọc", desc: "Đọc xong 3 truyện ngắn", target: 3, tone: "indigo", value: (i) => i.storiesRead },
  { id: "xp-500", char: "进", hv: "tiến", title: "Tiến bộ", desc: "Đạt 500 XP", target: 500, tone: "brand", value: (i) => i.xp },
  { id: "test-1", char: "考", hv: "khảo", title: "Qua cửa", desc: "Đạt một bài kiểm tra chặng", target: 1, tone: "jade", value: (i) => i.testsPassed },
  { id: "test-perfect", char: "满", hv: "mãn", title: "Điểm tuyệt đối", desc: "Đạt 100% một bài kiểm tra chặng", target: 1, tone: "jade", value: (i) => (i.perfectTest ? 1 : 0) },
  { id: "all-tests", char: "冠", hv: "quán", title: "Toàn thắng", desc: "Đạt mọi bài kiểm tra chặng", target: 0, tone: "gold", value: (i) => i.testsPassed },
  { id: "hsk1", char: "成", hv: "thành", title: "Tốt nghiệp HSK 1", desc: "Hoàn thành mọi bài HSK 1", target: 0, tone: "brand", value: (i) => i.hskCompleted },
  { id: "hsk2", char: "登", hv: "đăng", title: "Tốt nghiệp HSK 2", desc: "Hoàn thành mọi bài HSK 2", target: 0, tone: "indigo", value: (i) => i.hsk2Completed },
  { id: "hsk3", char: "达", hv: "đạt", title: "Tốt nghiệp HSK 3", desc: "Hoàn thành mọi bài HSK 3", target: 0, tone: "gold", value: (i) => i.hsk3Completed },
];

export function computeAchievements(input: AchievementInput): Achievement[] {
  return DEFS.map(({ value, ...d }) => {
    // target 0 = phụ thuộc số lượng nội dung khoá học
    const totals: Record<string, number> = { "all-tests": input.testsTotal, hsk2: input.hsk2Total, hsk3: input.hsk3Total };
    const target = d.target || (totals[d.id] ?? input.hskTotal);
    const current = Math.min(value(input), target);
    return { ...d, target, current, done: current >= target };
  });
}
