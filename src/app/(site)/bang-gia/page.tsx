import type { Metadata } from "next";
import { QrCode, ShieldCheck, Zap } from "lucide-react";
import { Suspense } from "react";
import { getCurrentUser } from "@/server/data";
import { PlanCards } from "@/components/billing/plan-cards";

export const metadata: Metadata = {
  title: "Bảng giá",
  description: "Học miễn phí khoá Pinyin và 3 bài HSK 1. Premium 99.000đ/tháng hoặc 599.000đ trọn đời.",
};

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold tracking-wide text-brand uppercase">Bảng giá</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Đơn giản, minh bạch</h1>
        <p className="mt-4 text-lg text-ink-soft">Học thử thoải mái với gói miễn phí. Chỉ trả tiền khi bạn thấy hiệu quả.</p>
      </div>
      <div className="mt-12">
        <Suspense fallback={<PlanCards loggedIn={false} />}>
          <Plans />
        </Suspense>
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          { icon: QrCode, title: "Chuyển khoản QR", body: "Quét mã bằng app ngân hàng bất kỳ. Không cần thẻ quốc tế." },
          { icon: Zap, title: "Kích hoạt nhanh", body: "Premium được mở ngay khi chúng tôi xác nhận giao dịch." },
          { icon: ShieldCheck, title: "Không tự gia hạn", body: "Gói tháng không tự trừ tiền. Hết hạn thì bạn quyết định có gia hạn hay không." },
        ].map((x) => (
          <div key={x.title} className="rounded-3xl border border-line bg-card p-5">
            <x.icon className="size-6 text-brand" />
            <p className="mt-3 font-extrabold">{x.title}</p>
            <p className="mt-1 text-sm text-ink-soft">{x.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

async function Plans() {
  const me = await getCurrentUser();
  return <PlanCards loggedIn={!!me} />;
}
