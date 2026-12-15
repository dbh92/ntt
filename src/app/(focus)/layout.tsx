import { VoiceCheck } from "@/components/chinese/voice-check";

/** Khung "tập trung" cho màn học bài: không thanh bên, không menu – chỉ có bài học. */
export default function FocusLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="paper-texture min-h-dvh">
      {/* Thông báo thiếu giọng đọc tiếng Trung; không có gì thì khung này ẩn */}
      <div className="mx-auto max-w-4xl px-4 pt-4 empty:hidden sm:px-6 [&>*]:mb-0">
        <VoiceCheck />
      </div>
      {children}
    </div>
  );
}
