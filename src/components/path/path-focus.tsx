"use client";

import { useEffect } from "react";

/**
 * Khi mở Lộ trình: cuộn tới nút trong #mốc (bài vừa học) và làm sáng nó vài giây.
 * Không có mốc thì cuộn tới bài cần học tiếp, nếu bài đó đang nằm dưới màn hình.
 */
export function PathFocus({ current }: { current?: string }) {
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const target = hash ? document.getElementById(hash) : null;
    const frame = requestAnimationFrame(() => {
      if (target) {
        target.scrollIntoView({ block: "center" });
        target.classList.remove("path-focus");
        void target.offsetWidth; // chạy lại hiệu ứng nếu quay về cùng một bài
        target.classList.add("path-focus");
        return;
      }
      const next = current ? document.getElementById(current) : null;
      if (next && next.getBoundingClientRect().top > window.innerHeight * 0.8) next.scrollIntoView({ block: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, [current]);
  return null;
}
