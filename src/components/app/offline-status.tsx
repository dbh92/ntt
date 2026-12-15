"use client";

import { CloudOff, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { flushQueue, pendingCount, subscribeOffline } from "@/lib/offline";

const online = () => navigator.onLine;
const serverTrue = () => true;
const serverZero = () => 0;

/**
 * Đăng ký service worker (chỉ ở bản build chạy thật), tự gửi kết quả học đang chờ khi có mạng lại
 * và hiện một nhãn nhỏ khi đang offline / còn kết quả chưa gửi.
 */
export function OfflineStatus() {
  const router = useRouter();
  const isOnline = useSyncExternalStore(subscribeOffline, online, serverTrue);
  const pending = useSyncExternalStore(subscribeOffline, pendingCount, serverZero);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => undefined);
    } else {
      // Khi chạy dev, service worker cũ (từ bản build) sẽ giữ file cũ → gỡ đi
      void navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => void r.unregister()));
    }
  }, []);

  useEffect(() => {
    if (!isOnline) return;
    let cancelled = false;
    void flushQueue().then((sent) => {
      if (sent > 0 && !cancelled) router.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, [isOnline, router]);

  if (isOnline && pending === 0) return null;

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+5.25rem)] z-50 flex justify-center px-4 lg:bottom-5"
    >
      <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-line bg-ink px-4 py-2 text-xs font-semibold text-paper shadow-lg">
        {isOnline ? (
          <>
            <RefreshCw className="size-3.5 animate-spin" aria-hidden />
            Đang lưu {pending} kết quả học…
          </>
        ) : (
          <>
            <CloudOff className="size-3.5" aria-hidden />
            Đang offline{pending > 0 ? ` · ${pending} kết quả sẽ lưu khi có mạng` : " · bài đã tải vẫn học được"}
          </>
        )}
      </div>
    </div>
  );
}
