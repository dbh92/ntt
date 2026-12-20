import type { Metadata } from "next";
import { allLessons, allStories, lessonLabel, storyLabel, units } from "@/content";
import { EXAM_LEVELS, EXAM_NUMERAL, EXAMS } from "@/lib/mock-exam";
import { OfflineLibrary } from "@/components/offline/offline-library";

export const metadata: Metadata = { title: "Đang offline", robots: { index: false } };

/** Trang dự phòng khi mất mạng mà trang cần mở chưa được lưu. Service worker lưu sẵn trang này. */
export default function OfflinePage() {
  const titles: Record<string, string> = {
    "/hoc": "Lộ trình",
    "/on-tap": "Ôn tập flashcard",
    "/luyen-tap": "Luyện tập nhanh",
    "/nghe-chep": "Nghe chép",
    "/luyen-thanh": "Luyện tai thanh điệu",
    "/pinyin": "Bảng pinyin",
    "/tu-vung": "Sổ từ vựng",
    "/luyen-viet": "Luyện viết",
    "/tien-do": "Tiến độ",
    "/thi-thu": "Thi thử HSK",
    "/truyen": "Truyện đọc",
  };
  const lessons = allLessons.map((l) => ({ path: `/hoc/${l.slug}`, label: lessonLabel(l), title: l.title, icon: l.icon }));
  const tests = units.map((u) => ({ path: `/hoc/kiem-tra/${u.id}`, label: "Kiểm tra", title: u.title, icon: "考" }));
  const exams = EXAM_LEVELS.map((level) => ({ path: `/thi-thu/${level}`, label: "Thi thử", title: EXAMS[level].title, icon: EXAM_NUMERAL[level] }));
  const stories = allStories.map((s) => ({ path: `/truyen/${s.slug}`, label: storyLabel(s), title: s.title, icon: s.icon }));
  return <OfflineLibrary tools={titles} lessons={[...lessons, ...stories, ...tests, ...exams]} />;
}
