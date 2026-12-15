import type { Metadata } from "next";
import { ArrowLeft, BookOpenCheck, Check, Crown, Flame, Layers, Lock, Shield, Sparkles, Trophy } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { isFreeLesson, lessonLabel, units, allLessons } from "@/content";
import { getLearnerDetail, requireAdmin } from "@/server/data";
import { stepsFor } from "@/lib/lesson-steps";
import { formatDateTimeVi, formatDateVi, formatVnd, vnDay } from "@/lib/dates";
import { pricing } from "@/config/site";
import { cn } from "@/lib/utils";
import { AdminNav, STATUS_CLS, STATUS_VI, Tile } from "@/components/admin/admin-ui";
import { UserPlanSelect } from "@/components/admin/admin-actions";
import { Heatmap } from "@/components/progress/heatmap";
import { Card, Skeleton } from "@/components/ui/primitives";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";

export const metadata: Metadata = { title: "Chi tiết học viên", robots: { index: false } };

export default function LearnerPage({ params }: PageProps<"/admin/hoc-vien/[id]">) {
  return (
    <>
      <Link href="/admin" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-ink">
        <ArrowLeft className="size-4" /> Danh sách học viên
      </Link>
      <Suspense fallback={<Skeleton className="h-[40rem] rounded-3xl" />}>
        <LearnerContent params={params} />
      </Suspense>
    </>
  );
}

async function LearnerContent({ params }: { params: PageProps<"/admin/hoc-vien/[id]">["params"] }) {
  await requireAdmin();
  const { id } = await params;
  const d = await getLearnerDetail(decodeURIComponent(id));
  if (!d) notFound();
  const { user: u, stats } = d;
  const today = vnDay();
  const hskDone = allLessons.filter((l) => l.kind === "hsk" && d.progress[l.slug]?.completedAt).length;
  const hskTotal = allLessons.filter((l) => l.kind === "hsk").length;

  return (
    <div className="space-y-6">
      {/* Đầu trang */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-bold tracking-wide text-brand uppercase">Học viên</p>
          <h1 className="mt-1 flex flex-wrap items-center gap-2 text-3xl font-extrabold tracking-tight">
            {u.name}
            {u.isPremium && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-soft px-2.5 py-0.5 text-sm font-bold text-gold">
                <Crown className="size-3.5" /> Premium
              </span>
            )}
            {u.isAdmin && (
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-soft px-2.5 py-0.5 text-sm font-bold text-indigo">
                <Shield className="size-3.5" /> Quản trị
              </span>
            )}
          </h1>
          <p className="mt-1 break-all text-ink-soft">{u.email}</p>
        </div>
        <div className="text-sm">
          <p className="mb-1 font-semibold text-ink-soft">Gói học</p>
          <UserPlanSelect userId={u.id} plan={u.plan} />
        </div>
      </div>
      <AdminNav active="/admin" />

      {/* Thông tin tài khoản */}
      <Card className="p-5 sm:p-6">
        <dl className="grid gap-x-6 gap-y-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <Info label="Gói hiện tại">
            {u.plan === "lifetime"
              ? "Premium trọn đời"
              : u.plan === "monthly"
                ? u.isPremium
                  ? `Premium tháng · hết hạn ${u.premiumUntil ? formatDateVi(u.premiumUntil) : "?"}`
                  : `Premium tháng đã hết hạn ${u.premiumUntil ? formatDateVi(u.premiumUntil) : ""}`
                : "Miễn phí"}
          </Info>
          <Info label="Ngày đăng ký">{formatDateTimeVi(u.createdAt)}</Info>
          <Info label="Đăng nhập bằng">{d.loginMethods.join(", ") || "–"}</Info>
          <Info label="Lần cuối vào web">{d.lastSeen ? formatDateTimeVi(d.lastSeen) : "–"}</Info>
          <Info label="Lần cuối học">
            {d.lastStudied ? (d.lastStudied === today ? "Hôm nay" : formatDateVi(d.lastStudied)) : "Chưa học ngày nào"}
          </Info>
          <Info label="Mục tiêu mỗi ngày">{stats.dailyGoal} XP</Info>
          <Info label="Luyện nghe">
            {stats.toneCorrect} câu thanh điệu đúng · {stats.dictationCorrect} câu nghe chép đúng
          </Info>
          <Info label="Email nhắc học">
            {stats.remindEmail ? <span className="font-semibold text-jade">Đang bật</span> : <span className="font-semibold text-ink-faint">Đã tắt</span>}
            {d.lastRemindedOn && <span className="text-ink-faint"> · nhắc gần nhất {formatDateVi(d.lastRemindedOn)}</span>}
          </Info>
          <Info label="Mã học viên">
            <code className="text-xs break-all text-ink-faint">{u.id}</code>
          </Info>
        </dl>
      </Card>

      {/* Số liệu học */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile
          icon={<Flame className="size-5" />}
          cls="bg-gold-soft text-gold"
          value={`${stats.streak} ngày`}
          label="chuỗi hiện tại"
          sub={`Dài nhất ${stats.bestStreak} ngày · ${stats.freezes} lần đóng băng`}
        />
        <Tile icon={<Sparkles className="size-5" />} cls="bg-brand-soft text-brand" value={stats.xp} label="tổng XP" sub={`Hôm nay ${stats.todayXp} XP`} />
        <Tile icon={<Layers className="size-5" />} cls="bg-indigo-soft text-indigo" value={stats.wordsLearned} label="từ đã học" sub={`${stats.dueCount} thẻ đang đến hạn ôn`} />
        <Tile
          icon={<BookOpenCheck className="size-5" />}
          cls="bg-jade-soft text-jade"
          value={`${hskDone}/${hskTotal}`}
          label="bài HSK đã xong"
          sub={`${stats.practiceSessions} lượt luyện tập`}
        />
      </div>

      <Card className="p-5 sm:p-6">
        <h2 className="mb-4 text-lg font-extrabold">Lịch học 16 tuần</h2>
        <Heatmap activity={stats.activity} today={today} goal={stats.dailyGoal} />
      </Card>

      {/* Tiến độ từng bài */}
      <Card className="p-5 sm:p-6">
        <h2 className="text-lg font-extrabold">Tiến độ từng bài</h2>
        <p className="mt-0.5 text-sm text-ink-soft">“Đang dừng ở” là phần đầu tiên chưa làm của bài học dở.</p>
        <div className="mt-4 space-y-5">
          {units.map((unit) => {
            const test = d.tests[unit.id];
            return (
              <section key={unit.id}>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-ink-soft">
                    {unit.level} · {unit.title}
                  </h3>
                  {test ? (
                    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold", test.passedAt ? "bg-jade-soft text-jade" : "bg-gold-soft text-gold")}>
                      <Trophy className="size-3.5" />
                      Kiểm tra chặng: {test.passedAt ? "đạt" : "chưa đạt"} · cao nhất {test.bestScore}% · {test.attempts} lượt
                    </span>
                  ) : (
                    <span className="text-xs text-ink-faint">Chưa làm kiểm tra chặng</span>
                  )}
                </div>
                <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
                  {unit.lessons.map((lesson) => {
                    const p = d.progress[lesson.slug];
                    const steps = stepsFor(lesson);
                    const done = p?.stepsDone.length ?? 0;
                    const complete = !!p?.completedAt;
                    const stuck = !complete && done > 0 ? steps.find((s) => !p!.stepsDone.includes(s.id))?.label : null;
                    const locked = !isFreeLesson(lesson) && !u.isPremium;
                    const status = complete ? (
                      <>Xong {p?.completedAt ? formatDateVi(p.completedAt) : ""}</>
                    ) : done > 0 ? (
                      <>
                        {done}/{steps.length} phần · đang dừng ở <b className="text-ink">{stuck}</b>
                      </>
                    ) : locked ? (
                      <span className="text-ink-faint">Cần Premium</span>
                    ) : (
                      <span className="text-ink-faint">Chưa học</span>
                    );
                    return (
                      <li key={lesson.slug} className="flex items-center gap-x-3 px-4 py-2.5 text-sm sm:gap-x-4">
                        <span
                          className={cn(
                            "grid size-7 shrink-0 place-items-center rounded-lg",
                            complete ? "bg-jade text-white" : done > 0 ? "bg-brand-soft text-brand" : "bg-paper-2 text-ink-faint",
                          )}
                        >
                          {complete ? <Check className="size-4" strokeWidth={3} /> : locked && done === 0 ? <Lock className="size-3.5" /> : <span className="text-xs font-bold">{done}</span>}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold">
                            <span className="mr-1.5 text-xs font-bold text-ink-faint">{lessonLabel(lesson)}</span>
                            {lesson.title}
                          </p>
                          <p className="text-xs text-ink-soft sm:hidden">{status}</p>
                        </div>
                        <span className="hidden text-ink-soft sm:block">{status}</span>
                        {lesson.kind === "hsk" && (d.wordsByLesson[lesson.slug] ?? 0) > 0 && (
                          <span className="text-xs text-ink-faint">
                            {d.wordsByLesson[lesson.slug]}/{lesson.words.length} từ
                          </span>
                        )}
                        {(p?.bestScore ?? 0) > 0 && (
                          <span className={cn("rounded-full px-2 py-0.5 text-xs font-extrabold", p!.bestScore >= 80 ? "bg-jade-soft text-jade" : "bg-gold-soft text-gold")}>
                            {p!.bestScore}%
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Từ hay quên */}
        <Card className="p-5 sm:p-6">
          <h2 className="text-lg font-extrabold">Từ hay quên</h2>
          <p className="mt-0.5 text-sm text-ink-soft">Số lần bấm “Quên” khi ôn flashcard.</p>
          {d.weakWords.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-paper-2 p-5 text-center text-sm text-ink-soft">Chưa quên từ nào.</p>
          ) : (
            <ol className="mt-3 divide-y divide-line">
              {d.weakWords.map((w) => (
                <li key={w.id} className="flex items-center gap-3 py-2">
                  <Hanzi className="text-2xl">{w.hanzi}</Hanzi>
                  <div className="min-w-0 flex-1">
                    <Pinyin text={w.pinyin} className="text-sm font-semibold" />
                    <p className="truncate text-sm text-ink-soft">{w.meaning}</p>
                  </div>
                  <div className="text-right text-xs">
                    <p className="font-bold tabular-nums">{w.lapses} lần quên</p>
                    <p className="text-ink-faint">Bài {w.lesson}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Card>

        {/* Đơn hàng */}
        <Card className="p-5 sm:p-6">
          <h2 className="text-lg font-extrabold">Đơn hàng ({d.orders.length})</h2>
          {d.orders.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-paper-2 p-5 text-center text-sm text-ink-soft">Chưa đặt đơn nào.</p>
          ) : (
            <ul className="mt-3 divide-y divide-line">
              {d.orders.map((o) => (
                <li key={o.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-sm">
                  <span className="font-mono font-bold">{o.code}</span>
                  <span>{pricing[o.plan].name}</span>
                  <span className="font-semibold tabular-nums">{formatVnd(o.amount)}</span>
                  <span className={cn("ml-auto rounded-full px-2.5 py-0.5 text-xs font-bold", STATUS_CLS[o.status])}>{STATUS_VI[o.status]}</span>
                  <span className="w-full text-xs text-ink-faint">
                    Đặt {formatDateTimeVi(o.createdAt)}
                    {o.reviewedAt && ` · xử lý ${formatDateTimeVi(o.reviewedAt)}`}
                    {o.note && ` · ${o.note}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

function Info({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-bold tracking-wide text-ink-faint uppercase">{label}</dt>
      <dd className="mt-0.5 font-medium">{children}</dd>
    </div>
  );
}
