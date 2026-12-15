"use client";

import { Check, CloudDownload, Loader2, WifiOff } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { formatDateTimeVi } from "@/lib/dates";
import { downloadForOffline, offlineReady, offlineSupported, readDownloadInfo, subscribeOffline } from "@/lib/offline";
import { Button } from "@/components/ui/button";
import { Card, ProgressBar } from "@/components/ui/primitives";

const noop = () => () => {};
const isClient = () => true;
const isServer = () => false;

function subscribeController(cb: () => void) {
  navigator.serviceWorker?.addEventListener("controllerchange", cb);
  return () => navigator.serviceWorker?.removeEventListener("controllerchange", cb);
}

let infoCache: { raw: string | null; value: ReturnType<typeof readDownloadInfo> } = { raw: null, value: null };
/** Trả về cùng một object khi dữ liệu không đổi (yêu cầu của useSyncExternalStore). */
function downloadSnapshot() {
  const raw = localStorage.getItem("ntt-offline-download-v1");
  if (raw !== infoCache.raw) infoCache = { raw, value: readDownloadInfo() };
  return infoCache.value;
}

/**
 * Thẻ "Học offline" trên trang Lộ trình: lưu trước các bài đã mở khoá cùng các trang ôn luyện.
 * Chỉ hiện khi trình duyệt hỗ trợ và service worker đã chạy (bản build thật).
 */
export function OfflineDownload({ pages, extras, fontText, lessonCount }: { pages: string[]; extras: string[]; fontText: string; lessonCount: number }) {
  const mounted = useSyncExternalStore(noop, isClient, isServer);
  const info = useSyncExternalStore(subscribeOffline, downloadSnapshot, () => null);
  const ready = useSyncExternalStore(subscribeController, offlineReady, isServer);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [result, setResult] = useState<{ saved: number; failed: number } | null>(null);

  if (!mounted || !offlineSupported()) return null;
  const busy = progress !== null && progress.done < progress.total;
  // Đã tải trước đó nhưng nay mở khoá thêm bài (ví dụ vừa lên Premium)
  const outdated = info && pages.some((p) => !info.urls.includes(p));

  async function start() {
    setResult(null);
    setProgress({ done: 0, total: pages.length + 1 });
    const r = await downloadForOffline(pages, extras, fontText, (done, total) => setProgress({ done, total }));
    setResult(r);
    setProgress(null);
  }

  return (
    <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-indigo-soft text-indigo">
        <WifiOff className="size-6" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-extrabold">Học offline</p>
        {busy ? (
          <div className="mt-2 space-y-1.5" aria-live="polite">
            <ProgressBar value={(progress.done / progress.total) * 100} />
            <p className="text-xs text-ink-soft">
              Đang tải {Math.min(progress.done + 1, progress.total)}/{progress.total}…
            </p>
          </div>
        ) : !ready ? (
          <p className="mt-0.5 text-sm text-ink-soft">Đang chuẩn bị bộ nhớ offline… tải lại trang sau ít giây để dùng.</p>
        ) : info && !outdated ? (
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-soft" aria-live="polite">
            <Check className="size-4 shrink-0 text-jade" />
            Đã lưu {lessonCount} bài trên máy · {formatDateTimeVi(info.at)}
            {result && result.failed > 0 && <span className="text-brand"> · {result.failed} trang lỗi, thử tải lại</span>}
          </p>
        ) : (
          <p className="mt-0.5 text-sm text-ink-soft">
            {outdated ? "Bạn vừa mở khoá thêm bài. Tải lại để học cả bài mới khi không có mạng." : `Tải ${lessonCount} bài đã mở khoá về máy để học cả khi mất mạng, trên xe buýt hay máy bay.`}{" "}
            Kết quả học tự lưu khi có mạng lại.
          </p>
        )}
      </div>
      {ready && !busy && (
        <Button variant={info && !outdated ? "secondary" : "primary"} onClick={start} className="shrink-0">
          {progress ? <Loader2 className="animate-spin" /> : <CloudDownload />}
          {info && !outdated ? "Cập nhật" : "Tải về máy"}
        </Button>
      )}
    </Card>
  );
}
