import type { Metadata } from "next";
import { Crown, Lock } from "lucide-react";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { levelLessons, levelWordPool } from "@/content";
import { buildMockExam, EXAM_LEVELS, EXAM_NUMERAL, EXAMS, isExamLevel } from "@/lib/mock-exam";
import { canAccessExam, getCurrentUser, getMockExams } from "@/server/data";
import { MockExamPlayer } from "@/components/exam/mock-exam-player";
import { LinkButton } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/primitives";
import { Hanzi } from "@/components/chinese/pinyin";

export function generateStaticParams() {
  return EXAM_LEVELS.map((level) => ({ level }));
}

export async function generateMetadata({ params }: PageProps<"/thi-thu/[level]">): Promise<Metadata> {
  const { level } = await params;
  return { title: isExamLevel(level) ? EXAMS[level].title : "Không tìm thấy" };
}

export default function MockExamPage({ params }: PageProps<"/thi-thu/[level]">) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-xl space-y-4 px-4 pt-24">
          <Skeleton className="mx-auto size-28 rounded-[2rem]" />
          <Skeleton className="mx-auto h-10 w-2/3" />
          <Skeleton className="h-40 rounded-3xl" />
        </div>
      }
    >
      <MockExamGate params={params} />
    </Suspense>
  );
}

async function MockExamGate({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  if (!isExamLevel(level)) notFound();
  const user = await getCurrentUser();
  const spec = EXAMS[level];

  if (!canAccessExam(level, user)) {
    return (
      <main className="mx-auto grid min-h-dvh max-w-lg place-items-center px-4 text-center">
        <div>
          <div className="relative mx-auto grid size-24 -rotate-6 place-items-center rounded-[2rem] bg-paper-2">
            <Hanzi className="text-4xl text-ink-faint">{EXAM_NUMERAL[level]}级</Hanzi>
            <span className="absolute -right-2 -bottom-2 grid size-9 place-items-center rounded-full border-4 border-paper bg-gold text-white">
              <Lock className="size-4" />
            </span>
          </div>
          <h1 className="mt-6 text-2xl font-extrabold">{spec.title}</h1>
          <p className="mt-2 text-ink-soft">Đề thi thử hỏi toàn bộ từ vựng và hội thoại của cấp này, nên dành cho tài khoản Premium.</p>
          <div className="mt-6 flex justify-center gap-3">
            <LinkButton href={user ? "/nang-cap" : "/dang-ky?next=/nang-cap"} variant="gold" size="lg">
              <Crown /> Nâng cấp Premium
            </LinkButton>
            <LinkButton href="/thi-thu" variant="secondary" size="lg">
              Quay lại
            </LinkButton>
          </div>
        </div>
      </main>
    );
  }

  // Đề ngẫu nhiên: sinh khi có yêu cầu, không lưu vào khung tĩnh
  await io();
  const items = buildMockExam(level, levelLessons(level), levelWordPool(level));
  const history = user ? (await getMockExams(user.id)).filter((e) => e.level === level) : [];
  const best = history.length ? Math.max(...history.map((e) => e.total)) : null;
  return <MockExamPlayer level={level} initialItems={items} prev={{ best, attempts: history.length }} />;
}
