import type { Tone } from "@/lib/pinyin";
import { cn } from "@/lib/utils";

/** Cao độ theo thang 5 bậc (Chao): 1 = thấp nhất, 5 = cao nhất */
const y = (level: number) => 52 - (level - 1) * 10.5;

const PATHS: Record<Tone, string> = {
  1: `M 14 ${y(5)} L 86 ${y(5)}`, // 55
  2: `M 14 ${y(3)} Q 60 ${y(3.4)} 86 ${y(5)}`, // 35
  3: `M 14 ${y(2.2)} Q 46 ${y(0.4)} 62 ${y(1.2)} T 86 ${y(4)}`, // 214
  4: `M 14 ${y(5)} Q 44 ${y(4.6)} 86 ${y(1)}`, // 51
  5: `M 44 ${y(2.6)} L 56 ${y(2.6)}`,
};

/** Đồ thị đường đi của thanh điệu – giúp người học "nhìn thấy" cao độ. */
export function ToneContour({ tone, className, animateKey }: { tone: Tone; className?: string; animateKey?: number }) {
  return (
    <svg viewBox="0 0 100 60" className={cn("overflow-visible", className)} aria-hidden>
      {[1, 2, 3, 4, 5].map((lv) => (
        <line key={lv} x1="8" x2="92" y1={y(lv)} y2={y(lv)} stroke="var(--line)" strokeWidth="0.8" strokeDasharray={lv === 3 ? "0" : "2 3"} />
      ))}
      <path
        key={animateKey}
        d={PATHS[tone]}
        fill="none"
        stroke={`var(--tone-${tone})`}
        strokeWidth={tone === 5 ? 7 : 5}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        className="[animation:draw_0.7s_ease-out_both]"
      />
      <style>{`@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}`}</style>
    </svg>
  );
}
