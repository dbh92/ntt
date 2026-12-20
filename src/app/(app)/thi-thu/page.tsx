import type { Metadata } from "next";
import { ArrowRight, BookOpen, Crown, Headphones, Lock } from "lucide-react";
import { Suspense } from "react";
import { EXAM_LEVELS, EXAM_NUMERAL, EXAMS, MAX_SCORE, PASS_TOTAL, sectionSize, type ExamLevel } from "@/lib/mock-exam";
import { formatDateVi } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { canAccessExam, getCurrentUser, getMockExams, type MockExamEntry } from "@/server/data";
import { PageHeader } from "@/components/app/guest-prompt";
import { LinkButton } from "@/components/ui/button";
import { Badge, Card, Skeleton } from "@/components/ui/primitives";
import { Hanzi } from "@/components/chinese/pinyin";

export const metadata: Metadata = {
  title: "Thi thử HSK",
  description: "Đề thi thử HSK 1, HSK 2 và HSK 3 theo cấu trúc đề thật: phần Nghe và Đọc, chấm trên thang 200 điểm, có phân tích phần còn yếu.",
};

const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function MockExamsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kiểm tra trình độ"
        title="Thi thử HSK"
        desc={`Đề theo cấu trúc HSK thật: phần Nghe và phần Đọc, mỗi phần 100 điểm, đạt từ ${PASS_TOTAL}/${MAX_SCORE}. Mỗi lần thi là một đề mới.`}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {EXAM_LEVELS.map((level) => (
          <Suspense key={level} fallback={<ExamCardView level={level} state={{ kind: "loading" }} />}>
            <ExamCard level={level} />
          </Suspense>
        ))}
      </div>
      <Suspense>
        <History />
      </Suspense>
      <p className="mt-8 text-sm text-ink-faint">
        Đề được tạo tự động từ từ vựng, hội thoại và câu ví dụ trong các bài của cấp đó. Đề HSK thật có câu hỏi bằng tranh; ở đây các câu đó được thay bằng dạng chọn
        nghĩa tương đương. Đề HSK 3 thật còn 10 câu Viết; bản thi thử chưa có phần này.
      </p>
    </>
  );
}

type CardState = { kind: "loading" } | { kind: "locked"; loggedIn: boolean } | { kind: "open"; best: number | null; attempts: number };

async function ExamCard({ level }: { level: ExamLevel }) {
  const me = await getCurrentUser();
  if (!canAccessExam(level, me)) return <ExamCardView level={level} state={{ kind: "locked", loggedIn: !!me }} />;
  const history = me ? (await getMockExams(me.id)).filter((e) => e.level === level) : [];
  const best = history.length ? Math.max(...history.map((e) => e.total)) : null;
  return <ExamCardView level={level} state={{ kind: "open", best, attempts: history.length }} />;
}

function ExamCardView({ level, state }: { level: ExamLevel; state: CardState }) {
  const spec = EXAMS[level];
  const nL = sectionSize(level, "listening");
  const nR = sectionSize(level, "reading");
  return (
    <Card className="relative overflow-hidden p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold">{spec.title.replace("Thi thử ", "")}</h2>
          <p className="mt-1 text-sm text-ink-soft">
            {nL + nR} câu · {spec.minutes} phút
          </p>
        </div>
        {state.kind === "open" && state.best !== null && (
          <Badge tone={state.best >= PASS_TOTAL ? "jade" : "gold"}>
            Cao nhất {state.best}/{MAX_SCORE}
          </Badge>
        )}
        {state.kind === "locked" && (
          <Badge tone="gold">
            <Lock className="size-3" /> Premium
          </Badge>
        )}
      </div>
      <ul className="mt-4 space-y-1.5 text-sm">
        <li className="flex items-center gap-2">
          <Headphones className="size-4 text-indigo" /> Nghe: {nL} câu
        </li>
        <li className="flex items-center gap-2">
          <BookOpen className="size-4 text-indigo" /> Đọc: {nR} câu
        </li>
      </ul>
      <div className="mt-6">
        {state.kind === "loading" ? (
          <Skeleton className="h-13 w-40 rounded-2xl" />
        ) : state.kind === "locked" ? (
          <LinkButton href={state.loggedIn ? "/nang-cap" : "/dang-ky?next=/thi-thu"} variant="gold" size="lg">
            <Crown /> {state.loggedIn ? "Nâng cấp để thi thử" : "Đăng ký để bắt đầu"}
          </LinkButton>
        ) : (
          <LinkButton href={`/thi-thu/${level}`} size="lg">
            {state.attempts > 0 ? "Thi đề mới" : "Vào thi"} <ArrowRight />
          </LinkButton>
        )}
      </div>
      {state.kind === "open" && state.attempts > 0 && <p className="mt-3 text-xs text-ink-faint">Đã thi {state.attempts} lần</p>}
      <Hanzi className="pointer-events-none absolute -right-3 -bottom-8 text-[8rem] leading-none text-indigo opacity-[0.07]">{EXAM_NUMERAL[level]}</Hanzi>
    </Card>
  );
}

async function History() {
  const me = await getCurrentUser();
  if (!me) return null;
  const rows = (await getMockExams(me.id)).slice(0, 15);
  if (rows.length === 0) return null;
  return (
    <Card className="mt-6 overflow-x-auto p-5">
      <h2 className="font-extrabold">Lịch sử thi thử</h2>
      <table className="mt-3 w-full min-w-[28rem] text-sm">
        <thead>
          <tr className="text-left text-xs text-ink-faint uppercase">
            <th className="py-2 font-semibold">Ngày</th>
            <th className="py-2 font-semibold">Đề</th>
            <th className="py-2 text-right font-semibold">Nghe</th>
            <th className="py-2 text-right font-semibold">Đọc</th>
            <th className="py-2 text-right font-semibold">Tổng</th>
            <th className="py-2 text-right font-semibold">Thời gian</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r: MockExamEntry) => (
            <tr key={r.id} className="border-t border-line">
              <td className="py-2">{formatDateVi(r.takenAt)}</td>
              <td className="py-2">{EXAMS[r.level]?.title.replace("Thi thử ", "") ?? r.level}</td>
              <td className="py-2 text-right tabular-nums">{r.listening}</td>
              <td className="py-2 text-right tabular-nums">{r.reading}</td>
              <td className={cn("py-2 text-right font-bold tabular-nums", r.total >= PASS_TOTAL ? "text-jade" : "text-ink")}>{r.total}</td>
              <td className="py-2 text-right text-ink-soft tabular-nums">{fmtTime(r.seconds)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
