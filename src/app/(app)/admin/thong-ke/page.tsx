import type { Metadata } from "next";
import { Activity, AlertTriangle, Percent, Repeat, Users } from "lucide-react";
import { Suspense } from "react";
import { getAdminStats, requireAdmin, type LessonStat } from "@/server/data";
import { units } from "@/content";
import { formatVnd } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/app/guest-prompt";
import { AdminNav, Tile } from "@/components/admin/admin-ui";
import { Card, Skeleton } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Thống kê", robots: { index: false } };

export default function AdminStatsPage() {
  return (
    <>
      <PageHeader eyebrow="Quản trị" title="Thống kê học viên" desc="Ai đang học, học đến đâu, bỏ dở ở bài nào và bao nhiêu người chuyển sang trả phí." />
      <AdminNav active="/admin/thong-ke" />
      <Suspense fallback={<Skeleton className="h-[40rem] rounded-3xl" />}>
        <StatsContent />
      </Suspense>
    </>
  );
}

type Stats = Awaited<ReturnType<typeof getAdminStats>>;

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);
const dm = (day: string) => `${day.slice(8)}/${day.slice(5, 7)}`;

async function StatsContent() {
  await requireAdmin();
  const s = await getAdminStats();
  const paid = s.funnel.at(-1)?.value ?? 0;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile icon={<Users className="size-5" />} cls="bg-indigo-soft text-indigo" value={s.totalUsers} label="học viên" sub={`+${s.newUsers7} trong 7 ngày qua`} />
        <Tile
          icon={<Activity className="size-5" />}
          cls="bg-jade-soft text-jade"
          value={s.active7}
          label="học trong 7 ngày"
          sub={`Hôm nay ${s.activeToday} · 30 ngày ${s.active30}`}
        />
        <Tile
          icon={<Repeat className="size-5" />}
          cls="bg-gold-soft text-gold"
          value={`${pct(s.returning, s.learners)}%`}
          label="quay lại học"
          sub={`${s.returning}/${s.learners} người học từ 2 ngày trở lên`}
        />
        <Tile
          icon={<Percent className="size-5" />}
          cls="bg-brand-soft text-brand"
          value={`${pct(paid, s.totalUsers)}%`}
          label="chuyển sang trả phí"
          sub={`Doanh thu 30 ngày: ${formatVnd(s.revenue30)}`}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <DailyChart title="Người học mỗi ngày" unit="người học" totalLabel="tổng {n} lượt-ngày học" data={s.days.map((d) => ({ day: d.day, value: d.active }))} />
        <DailyChart title="Đăng ký mới mỗi ngày" unit="đăng ký" totalLabel="tổng {n} tài khoản mới" data={s.days.map((d) => ({ day: d.day, value: d.signups }))} />
      </div>

      <Funnel funnel={s.funnel} />
      <LessonTable lessons={s.lessons} />

      <div className="grid gap-4 lg:grid-cols-2">
        <TestTable tests={s.tests} />
        <HardWords words={s.hardWords} />
      </div>
    </div>
  );
}

function Section({ title, desc, children, className }: { title: string; desc?: string; children: React.ReactNode; className?: string }) {
  return (
    <Card className={cn("p-5 sm:p-6", className)}>
      <h2 className="text-lg font-extrabold">{title}</h2>
      {desc && <p className="mt-0.5 text-sm text-ink-soft">{desc}</p>}
      <div className="mt-4">{children}</div>
    </Card>
  );
}

/** Cột theo ngày, 30 ngày gần nhất. Di chuột hoặc Tab vào cột để xem số. */
function DailyChart({ title, unit, totalLabel, data }: { title: string; unit: string; totalLabel: string; data: { day: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const total = data.reduce((a, d) => a + d.value, 0);
  return (
    <Section title={title} desc={`30 ngày qua · ${totalLabel.replace("{n}", String(total))}`}>
      <div className="flex gap-2">
        <div className="flex h-40 flex-col justify-between text-right text-xs text-ink-faint tabular-nums" aria-hidden>
          <span>{max}</span>
          <span>0</span>
        </div>
        <div className="relative h-40 flex-1">
          <div className="pointer-events-none absolute inset-x-0 top-[0.4rem] border-t border-dashed border-line" aria-hidden />
          <div className="absolute inset-0 flex items-end gap-0.5 border-b border-line-strong" role="list" aria-label={title}>
            {data.map((d, i) => (
              <div
                key={d.day}
                role="listitem"
                tabIndex={0}
                aria-label={`${dm(d.day)}: ${d.value} ${unit}`}
                className="group relative flex h-full flex-1 items-end rounded-t-[4px] outline-none hover:bg-paper-2 focus-visible:bg-paper-2"
              >
                <div
                  className="w-full rounded-t-[4px] bg-indigo transition-opacity group-hover:opacity-80"
                  style={{ height: d.value ? `${Math.max(3, (d.value / max) * 100)}%` : 0 }}
                />
                <div
                  className={cn(
                    "pointer-events-none absolute bottom-full z-10 mb-1 hidden rounded-lg bg-ink px-2 py-1 text-xs font-semibold whitespace-nowrap text-paper shadow-lg group-hover:block group-focus-visible:block",
                    i < 4 ? "left-0" : i > data.length - 5 ? "right-0" : "left-1/2 -translate-x-1/2",
                  )}
                >
                  {dm(d.day)} · {d.value} {unit}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-1.5 flex justify-between pl-6 text-xs text-ink-faint tabular-nums" aria-hidden>
        <span>{dm(data[0].day)}</span>
        <span>{dm(data[Math.floor(data.length / 2)].day)}</span>
        <span>Hôm nay</span>
      </div>
    </Section>
  );
}

function Funnel({ funnel }: { funnel: Stats["funnel"] }) {
  const top = funnel[0]?.value ?? 0;
  return (
    <Section title="Phễu chuyển đổi" desc="Từ lúc đăng ký đến lúc trả phí. Phần trăm tính trên tổng số người đăng ký.">
      {top === 0 ? (
        <Empty>Chưa có học viên nào đăng ký.</Empty>
      ) : (
        <ol className="space-y-3">
          {funnel.map((f, i) => {
            const prev = f.nested ? funnel[i - 1].value : null;
            return (
              <li key={f.label}>
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                  <span className="font-semibold">
                    <span className="mr-2 text-ink-faint tabular-nums">{i + 1}.</span>
                    {f.label}
                  </span>
                  <span className="tabular-nums">
                    <b className="text-base">{f.value}</b> <span className="text-ink-soft">· {pct(f.value, top)}%</span>
                    {prev !== null && prev > 0 && <span className="ml-2 text-xs text-ink-faint">({pct(f.value, prev)}% so với bước trước)</span>}
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-paper-2">
                  <div className="h-full rounded-full bg-indigo" style={{ width: `${pct(f.value, top)}%` }} />
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </Section>
  );
}

/** Đánh dấu bài có từ 3 người bắt đầu trở lên mà dưới 60% học xong */
const needsReview = (l: LessonStat) => l.started >= 3 && pct(l.completed, l.started) < 60;

function LessonTable({ lessons }: { lessons: LessonStat[] }) {
  const bySlug = new Map(lessons.map((l) => [l.slug, l]));
  const flagged = lessons.filter(needsReview).length;
  return (
    <Section
      title="Từng bài học"
      desc={
        flagged
          ? `${flagged} bài có tỷ lệ học xong dưới 60%. Nên xem lại nội dung các bài này trước.`
          : "Bắt đầu = đã làm ít nhất 1 phần của bài. “Hay dừng ở” là phần mà người học dở dang chưa làm."
      }
    >
      <div className="scrollbar-none -mx-5 overflow-x-auto sm:-mx-6">
        <table className="w-full min-w-[44rem] text-sm">
          <thead className="text-left text-xs tracking-wide text-ink-faint uppercase">
            <tr className="border-b border-line">
              <th className="px-5 py-2 sm:pl-6">Bài</th>
              <th className="px-3 py-2 text-right">Bắt đầu</th>
              <th className="px-3 py-2">Học xong</th>
              <th className="px-3 py-2 text-right">Điểm TB</th>
              <th className="px-5 py-2 sm:pr-6">Hay dừng ở</th>
            </tr>
          </thead>
          {units.map((u) => (
            <tbody key={u.id}>
              <tr>
                <th colSpan={5} scope="colgroup" className="bg-paper-2 px-5 py-1.5 text-left text-xs font-bold text-ink-soft sm:px-6">
                  {u.level} · {u.title}
                </th>
              </tr>
              {u.lessons.map((lesson) => {
                const l = bySlug.get(lesson.slug);
                if (!l) return null;
                const rate = pct(l.completed, l.started);
                const flag = needsReview(l);
                return (
                  <tr key={l.slug} className="border-t border-line">
                    <td className="px-5 py-2.5 sm:pl-6">
                      <span className="mr-1.5 text-xs font-bold text-ink-faint">{l.kind === "pinyin" ? `P${l.number}` : `B${l.number}`}</span>
                      <span className="font-semibold">{l.title}</span>
                      {!l.free && <span className="ml-1.5 rounded-full bg-gold-soft px-1.5 py-0.5 text-[0.65rem] font-bold text-gold">Premium</span>}
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{l.started || <span className="text-ink-faint">–</span>}</td>
                    <td className="px-3 py-2.5">
                      {l.started === 0 ? (
                        <span className="text-ink-faint">–</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-20 overflow-hidden rounded-full bg-paper-2">
                            <div className={cn("h-full rounded-full", flag ? "bg-gold" : "bg-jade")} style={{ width: `${rate}%` }} />
                          </div>
                          <span className="tabular-nums">
                            {l.completed} <span className="text-ink-faint">({rate}%)</span>
                          </span>
                          {flag && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-gold-soft px-2 py-0.5 text-xs font-bold text-gold">
                              <AlertTriangle className="size-3" aria-hidden />
                              Cần xem lại
                            </span>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{l.avgScore ?? <span className="text-ink-faint">–</span>}</td>
                    <td className="px-5 py-2.5 text-ink-soft sm:pr-6">
                      {l.stuckAt ? (
                        <>
                          {l.stuckAt.label} <span className="text-ink-faint">({l.stuckAt.count} người)</span>
                        </>
                      ) : (
                        <span className="text-ink-faint">–</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          ))}
        </table>
      </div>
    </Section>
  );
}

function TestTable({ tests }: { tests: Stats["tests"] }) {
  const any = tests.some((t) => t.takers > 0);
  return (
    <Section title="Bài kiểm tra chặng" desc="Đạt khi được từ 80% trở lên.">
      {!any ? (
        <Empty>Chưa có ai làm bài kiểm tra chặng.</Empty>
      ) : (
        <table className="w-full text-sm">
          <thead className="text-left text-xs tracking-wide text-ink-faint uppercase">
            <tr className="border-b border-line">
              <th className="py-2 pr-2">Chặng</th>
              <th className="px-2 py-2 text-right">Người làm</th>
              <th className="px-2 py-2 text-right">Lượt</th>
              <th className="py-2 pl-2 text-right">Đạt</th>
            </tr>
          </thead>
          <tbody>
            {tests.map((t) => (
              <tr key={t.id} className="border-t border-line">
                <td className="py-2 pr-2 font-semibold">{t.title}</td>
                <td className="px-2 py-2 text-right tabular-nums">{t.takers || "–"}</td>
                <td className="px-2 py-2 text-right tabular-nums">{t.attempts || "–"}</td>
                <td className="py-2 pl-2 text-right tabular-nums">
                  {t.takers ? (
                    <>
                      {t.passed} <span className="text-ink-faint">({pct(t.passed, t.takers)}%)</span>
                    </>
                  ) : (
                    "–"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Section>
  );
}

function HardWords({ words }: { words: Stats["hardWords"] }) {
  return (
    <Section title="Từ hay quên nhất" desc="Đếm số lần học viên bấm “Quên” khi ôn flashcard. Nên thêm mẹo nhớ cho các từ này.">
      {words.length === 0 ? (
        <Empty>Chưa có từ nào bị quên khi ôn tập.</Empty>
      ) : (
        <ol className="divide-y divide-line">
          {words.map((w, i) => (
            <li key={w.wordId} className="flex items-center gap-3 py-2">
              <span className="w-5 text-right text-xs font-bold text-ink-faint tabular-nums">{i + 1}</span>
              <span className="font-kai text-2xl">{w.hanzi}</span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-indigo">{w.pinyin}</p>
                <p className="truncate text-sm text-ink-soft">{w.meaning}</p>
              </div>
              <div className="text-right text-xs">
                <p className="font-bold tabular-nums">{w.lapses} lần quên</p>
                <p className="text-ink-faint">
                  {w.learners} người · Bài {w.lesson}
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </Section>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl bg-paper-2 p-5 text-center text-sm text-ink-soft">{children}</p>;
}
