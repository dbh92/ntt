import type { Metadata } from "next";
import { Suspense } from "react";
import { hskLessons, lessonLabel } from "@/content";
import { canAccess, getCurrentUser } from "@/server/data";
import { PageHeader } from "@/components/app/guest-prompt";
import { WritingPractice, type WritingGroup } from "@/components/writing/writing-practice";
import { Skeleton } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Luyện viết chữ Hán" };

export default function WritingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Thứ tự nét · Bộ thủ · Câu chuyện ghi nhớ"
        title="Luyện viết chữ Hán"
        desc="Xem hoạt hình từng nét, rồi tự viết bằng chuột hoặc ngón tay. Viết sai thứ tự nét sẽ được nhắc ngay."
      />
      <Suspense fallback={<WritingSkeleton />}>
        <WritingGate />
      </Suspense>
    </>
  );
}

async function WritingGate() {
  const me = await getCurrentUser();
  const groups: WritingGroup[] = hskLessons.map((l) => {
    const open = canAccess(l, me);
    return {
      slug: l.slug,
      label: lessonLabel(l),
      title: l.title,
      locked: !open,
      // Bài khoá: chỉ gửi mặt chữ để hiển thị mờ, không gửi nội dung học
      chars: l.characters.map((c) => c.char),
      characters: open ? l.characters : [],
    };
  });
  return <WritingPractice groups={groups} />;
}

function WritingSkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-10 w-28 rounded-full" />
        ))}
      </div>
      <Skeleton className="h-[22rem] rounded-[2rem]" />
    </div>
  );
}
