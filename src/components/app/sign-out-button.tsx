"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { authClient } from "@/lib/auth-client";
import { clearOfflineData } from "@/lib/offline";
import { cn } from "@/lib/utils";

export function SignOutButton({ className, withLabel }: { className?: string; withLabel?: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        start(async () => {
          await clearOfflineData();
          await authClient.signOut();
          router.push("/");
          router.refresh();
        })
      }
      className={cn(
        withLabel
          ? "inline-flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-sm font-semibold text-ink-soft hover:bg-paper-2 hover:text-ink disabled:opacity-50"
          : "inline-grid size-8 place-items-center rounded-lg text-ink-faint hover:bg-paper-2 hover:text-ink disabled:opacity-50",
        className,
      )}
      title="Đăng xuất"
      aria-label={withLabel ? undefined : "Đăng xuất"}
    >
      <LogOut className="size-4" />
      {withLabel && "Đăng xuất"}
    </button>
  );
}
