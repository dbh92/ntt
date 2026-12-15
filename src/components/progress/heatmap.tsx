import { Snowflake } from "lucide-react";
import { addDays, formatDateVi } from "@/lib/dates";
import { cn } from "@/lib/utils";

/** Nhãn tháng phía trên cột tuần: tuần đầu tiên và tuần chứa ngày mùng 1 */
function monthLabel(week: string[], index: number) {
  const first = week.find((d) => d.endsWith("-01"));
  if (first) return `Th${Number(first.slice(5, 7))}`;
  return index === 0 ? `Th${Number(week[0].slice(5, 7))}` : "";
}

/** Lịch học 16 tuần (dùng ở trang Tiến độ và trang chi tiết học viên của admin) */
export function Heatmap({ activity, today, goal }: { activity: { day: string; xp: number; frozen: boolean }[]; today: string; goal: number }) {
  const map = new Map(activity.map((a) => [a.day, a]));
  // Lưới 16 tuần, cột = tuần, hàng = thứ (T2 → CN), kết thúc ở tuần hiện tại
  const dow = (new Date(today + "T00:00:00Z").getUTCDay() + 6) % 7; // 0 = T2
  const start = addDays(today, -(15 * 7 + dow));
  const weeks: string[][] = [];
  for (let w = 0; w < 16; w++) weeks.push(Array.from({ length: 7 }, (_, d) => addDays(start, w * 7 + d)));

  const level = (xp: number) => (xp <= 0 ? 0 : xp < goal / 2 ? 1 : xp < goal ? 2 : xp < goal * 2 ? 3 : 4);
  const LEVEL_CLS = ["bg-paper-2", "bg-jade/25", "bg-jade/50", "bg-jade/75", "bg-jade"];

  return (
    <div className="flex gap-3">
      <div className="grid grid-rows-7 gap-1 pt-5 text-[10px] font-semibold text-ink-faint">
        {["T2", "", "T4", "", "T6", "", "CN"].map((d, i) => (
          <span key={i} className="flex h-3.5 items-center sm:h-4">
            {d}
          </span>
        ))}
      </div>
      <div className="scrollbar-none flex-1 overflow-x-auto">
        <div className="flex gap-1">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              <span className="h-4 text-[10px] font-semibold whitespace-nowrap text-ink-faint">
                {monthLabel(week, wi)}
              </span>
              {week.map((d) => {
                const a = map.get(d);
                const future = d > today;
                return (
                  <span
                    key={d}
                    title={future ? "" : `${formatDateVi(d)}: ${a?.frozen ? "đóng băng chuỗi" : `${a?.xp ?? 0} XP`}`}
                    className={cn(
                      "grid size-3.5 place-items-center rounded-[4px] sm:size-4",
                      future ? "bg-transparent" : a?.frozen ? "bg-indigo-soft" : LEVEL_CLS[level(a?.xp ?? 0)],
                      d === today && "ring-2 ring-brand ring-offset-1 ring-offset-card",
                    )}
                  >
                    {a?.frozen && <Snowflake className="size-2.5 text-indigo" />}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
