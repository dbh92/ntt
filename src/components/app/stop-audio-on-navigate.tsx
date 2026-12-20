"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { stopSpeaking } from "@/lib/audio";

/**
 * Chuyển trang thì tắt âm thanh đang phát: giọng đọc của trình duyệt không tự dừng khi đổi trang trong app.
 * Đặt trong <Suspense> vì usePathname ở trang có địa chỉ động chỉ có lúc chạy.
 */
export function StopAudioOnNavigate() {
  const pathname = usePathname();
  useEffect(() => () => stopSpeaking(), [pathname]);
  return null;
}
