import type { Metadata } from "next";
import chart from "@/content/generated/pinyin-chart.json";
import { buildGrid } from "@/lib/pinyin-chart";
import { PageHeader } from "@/components/app/guest-prompt";
import { PinyinChart, type ChartData } from "@/components/pinyin/pinyin-chart";
import { LinkButton } from "@/components/ui/button";
import { AudioLines } from "lucide-react";

export const metadata: Metadata = {
  title: "Bảng pinyin tương tác",
  description: "Bảng phiên âm pinyin đầy đủ 400+ âm tiết, bấm để nghe cả 4 thanh điệu, có chữ Hán ví dụ cho từng thanh.",
};

export default function PinyinChartPage() {
  const grid = buildGrid();
  return (
    <>
      <PageHeader
        eyebrow="Miễn phí cho mọi người"
        title="Bảng pinyin tương tác"
        desc="Bấm vào một ô để nghe âm tiết đó với cả 4 thanh. Hàng là vần, cột là phụ âm đầu."
        aside={
          <div className="flex flex-wrap gap-2">
            <LinkButton href="/luyen-thanh">
              <AudioLines /> Luyện tai thanh điệu
            </LinkButton>
            <LinkButton href="/hoc/pinyin-thanh-dieu" variant="secondary">
              Học lại 4 thanh điệu
            </LinkButton>
          </div>
        }
      />
      <PinyinChart grid={grid} chart={chart as unknown as ChartData} />
    </>
  );
}
