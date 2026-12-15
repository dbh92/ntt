import type { Metadata } from "next";
import { Crown, Infinity as InfinityIcon } from "lucide-react";
import { Suspense } from "react";
import { getCurrentUser, getMyOrders } from "@/server/data";
import { PageHeader } from "@/components/app/guest-prompt";
import { PlanCards } from "@/components/billing/plan-cards";
import { Checkout, type BankInfo, type OrderView } from "@/components/billing/checkout";
import { Card, Skeleton } from "@/components/ui/primitives";
import { formatDateVi } from "@/lib/dates";

export const metadata: Metadata = { title: "Nâng cấp Premium" };

function bankInfo(): BankInfo | null {
  const { BANK_ID, BANK_ACCOUNT_NO, BANK_ACCOUNT_NAME } = process.env;
  if (!BANK_ID || !BANK_ACCOUNT_NO || !BANK_ACCOUNT_NAME) return null;
  return { bankId: BANK_ID, accountNo: BANK_ACCOUNT_NO, accountName: BANK_ACCOUNT_NAME };
}

export default function UpgradePage() {
  return (
    <>
      <PageHeader
        eyebrow="Premium"
        title="Mở khoá toàn bộ khoá học"
        desc="Thanh toán bằng chuyển khoản ngân hàng qua mã QR. Tài khoản được kích hoạt ngay khi chúng tôi xác nhận."
      />
      <Suspense fallback={<Skeleton className="h-[30rem] rounded-[2rem]" />}>
        <UpgradeContent />
      </Suspense>
    </>
  );
}

async function UpgradeContent() {
  const me = await getCurrentUser();
  if (!me) return <PlanCards loggedIn={false} />;

  const rows = await getMyOrders(me.id);
  const orders: OrderView[] = rows.map((o) => ({
    id: o.id,
    code: o.code,
    plan: o.plan,
    amount: o.amount,
    status: o.status,
    createdAt: o.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-8">
      {me.isPremium && (
        <Card className="flex flex-wrap items-center gap-4 border-gold/40 bg-gold-soft/60 p-5">
          <span className="grid size-12 place-items-center rounded-2xl bg-gold text-white">
            {me.plan === "lifetime" ? <InfinityIcon className="size-6" /> : <Crown className="size-6" />}
          </span>
          <div className="flex-1">
            <p className="text-lg font-extrabold">Bạn đang dùng Premium {me.plan === "lifetime" ? "trọn đời" : "tháng"}</p>
            <p className="text-sm text-ink-soft">
              {me.plan === "lifetime"
                ? "Mọi bài học hiện tại và sau này đều mở cho bạn. Cảm ơn bạn đã ủng hộ!"
                : `Hết hạn ngày ${me.premiumUntil ? formatDateVi(me.premiumUntil) : "?"}. Gia hạn trước hạn sẽ được cộng dồn.`}
            </p>
          </div>
        </Card>
      )}
      {me.plan !== "lifetime" && <Checkout orders={orders} bank={bankInfo()} email={me.email} />}
    </div>
  );
}
