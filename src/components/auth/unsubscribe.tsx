"use client";

import { BellOff, CheckCircle2, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { unsubscribeReminders } from "@/server/actions";
import { Button, LinkButton } from "@/components/ui/button";

/**
 * Trang mở từ link cuối email nhắc học. Cần bấm nút mới tắt,
 * vì một số hộp thư tự mở link để quét virus – không được tắt thay người dùng.
 */
export function UnsubscribeForm() {
  const params = useSearchParams();
  const userId = params.get("u") ?? "";
  const token = params.get("t") ?? "";
  const [state, setState] = useState<"idle" | "done" | "invalid">(userId && token ? "idle" : "invalid");
  const [pending, startTransition] = useTransition();

  if (state === "invalid") {
    return (
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Link không hợp lệ</h1>
        <p className="mt-2 text-ink-soft">Link có thể đã bị cắt mất một phần. Bạn có thể tắt email nhắc học trong trang Tài khoản.</p>
        <LinkButton href="/tai-khoan" size="lg" className="mt-8 w-full">
          Mở trang Tài khoản
        </LinkButton>
      </div>
    );
  }

  if (state === "done") {
    return (
      <div>
        <div className="grid size-14 place-items-center rounded-2xl bg-jade-soft text-jade">
          <CheckCircle2 className="size-7" />
        </div>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight">Đã tắt email nhắc học</h1>
        <p className="mt-2 text-ink-soft">Bạn sẽ không nhận email nhắc học nữa. Muốn bật lại thì vào Tài khoản → Email nhắc học.</p>
        <LinkButton href="/hoc" size="lg" className="mt-8 w-full">
          Vào học
        </LinkButton>
      </div>
    );
  }

  return (
    <div>
      <div className="grid size-14 place-items-center rounded-2xl bg-gold-soft text-gold">
        <BellOff className="size-7" />
      </div>
      <h1 className="mt-5 text-3xl font-extrabold tracking-tight">Tắt email nhắc học?</h1>
      <p className="mt-2 text-ink-soft">
        Email này chỉ gửi vào buổi tối những hôm bạn sắp mất chuỗi ngày học, tối đa 1 lần mỗi ngày. Người giữ được chuỗi thường học đều và tiến bộ nhanh hơn.
      </p>
      <Button
        size="lg"
        variant="secondary"
        className="mt-8 w-full"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            const res = await unsubscribeReminders(userId, token);
            setState(res.ok ? "done" : "invalid");
          })
        }
      >
        {pending && <Loader2 className="animate-spin" />} Tắt email nhắc học
      </Button>
      <LinkButton href="/hoc" size="lg" className="mt-3 w-full">
        Giữ lại, vào học thôi!
      </LinkButton>
    </div>
  );
}
