/** Câu ví dụ / câu song ngữ */
export type Sentence = {
  zh: string;
  pinyin: string;
  vi: string;
};

export type Word = {
  /** id duy nhất toàn khoá, dùng cho thẻ ôn tập. Ví dụ "hsk1-ni-hao" */
  id: string;
  hanzi: string;
  /** Pinyin có dấu, viết liền theo từ: "nǐ hǎo", "lǎoshī" */
  pinyin: string;
  /** Âm Hán Việt, mỗi chữ một âm, cách nhau dấu cách: "nhĩ hảo" */
  hanViet: string;
  /** Nghĩa tiếng Việt */
  meaning: string;
  /** Từ loại viết tắt: đt, dt, tt, đại từ, lượng từ, phó từ, trợ từ, số từ... */
  pos?: string;
  example?: Sentence;
  /** Ghi chú ngắn: mẹo nhớ, lưu ý phát âm, so sánh Hán Việt */
  note?: string;
};

export type DialogueLine = {
  speaker: string;
  zh: string;
  pinyin: string;
  vi: string;
};

export type Dialogue = {
  title: string;
  /** Bối cảnh ngắn */
  scene?: string;
  lines: DialogueLine[];
};

export type GrammarPoint = {
  title: string;
  /** Công thức, các phần cách nhau bằng " + " */
  pattern: string;
  explanation: string;
  /** So sánh với tiếng Việt – điểm khác biệt của khoá học */
  compareVi?: string;
  examples: Sentence[];
};

export type CharacterNote = {
  char: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
  /** Cấu tạo chữ: bộ thủ / thành phần */
  parts?: string;
  /** Câu chuyện ghi nhớ */
  mnemonic: string;
};

/** Bài tập sắp xếp câu */
export type ArrangeItem = {
  vi: string;
  /** Các mảnh theo đúng thứ tự */
  tokens: string[];
  pinyin: string;
};

export type HskLesson = {
  kind: "hsk";
  slug: string;
  number: number;
  title: string;
  titleZh: string;
  titlePinyin: string;
  description: string;
  goals: string[];
  /** Chữ Hán đại diện hiển thị trên bản đồ lộ trình */
  icon: string;
  words: Word[];
  dialogues: Dialogue[];
  grammar: GrammarPoint[];
  characters: CharacterNote[];
  arrange: ArrangeItem[];
  /** Mẹo văn hoá / giao tiếp */
  culture?: { title: string; body: string };
  /**
   * Bài này khớp bài `lesson` của cấp `level` theo chuẩn HSK 3.0 (giáo trình 《新HSK教程》).
   * content:check sẽ đòi đủ thẻ từ chuẩn của bài đó và báo chữ chưa học trong câu.
   */
  hsk3?: { level: 1 | 2 | 3; lesson: number };
};

/* -------------------------- Khoá Pinyin -------------------------- */

export type PinyinBlock =
  | { type: "text"; title?: string; body: string }
  | { type: "tones"; title?: string; syllable: string }
  | { type: "tip"; tone?: "info" | "warn"; title: string; body: string }
  | {
      type: "sounds";
      title: string;
      intro?: string;
      items: { label: string; example: string; exampleZh: string; hint: string; warn?: string }[];
    }
  | {
      type: "pairs";
      title: string;
      intro?: string;
      pairs: { a: { pinyin: string; zh: string }; b: { pinyin: string; zh: string }; hint: string }[];
    }
  | { type: "rules"; title: string; rules: { rule: string; examples: string[] }[] };

/** Câu hỏi luyện nghe trong khoá pinyin */
export type PinyinDrill =
  | { type: "tone"; zh: string; pinyin: string }
  | { type: "choose"; zh: string; answer: string; options: string[] };

export type PinyinLesson = {
  kind: "pinyin";
  slug: string;
  number: number;
  title: string;
  description: string;
  goals: string[];
  icon: string;
  blocks: PinyinBlock[];
  drills: PinyinDrill[];
};

export type Lesson = HskLesson | PinyinLesson;

/* --------------------------- Truyện đọc ngắn --------------------------- */

/** Từ chỉ có trong truyện (tên riêng, từ chưa học): hiện ở mục "Từ mới trong truyện" */
export type StoryGloss = {
  hanzi: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
};

/** Câu hỏi đọc hiểu: `answer` là vị trí đáp án đúng trong `options` (máy tự xáo khi hiển thị) */
export type StoryQuestion = {
  q: string;
  options: string[];
  answer: number;
};

export type Story = {
  slug: string;
  number: number;
  title: string;
  titleZh: string;
  titlePinyin: string;
  /** Tóm tắt một câu, hiện ở danh sách truyện */
  summary: string;
  /** Chữ Hán đại diện */
  icon: string;
  /**
   * Truyện đứng sau bài này trên lộ trình và chỉ dùng từ của bài này trở về trước (cộng `glossary`).
   * Truyện miễn phí khi bài này miễn phí.
   */
  afterLesson: string;
  glossary: StoryGloss[];
  /**
   * Các đoạn, mỗi đoạn gồm các câu. Pinyin viết như hội thoại (mỗi chữ Hán một âm tiết).
   * Dấu "|" trong `zh` (không hiện ra) ép ranh giới từ khi máy tách từ sai.
   */
  paragraphs: Sentence[][];
  questions: StoryQuestion[];
};

export type Unit = {
  id: string;
  /** Nhãn cấp độ hiện trên lộ trình: "Khởi động", "HSK 1", "HSK 2", "HSK 3" */
  level: string;
  title: string;
  subtitle: string;
  color: "vermilion" | "jade" | "gold" | "indigo";
  lessons: Lesson[];
};
