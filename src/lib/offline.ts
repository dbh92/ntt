/**
 * Học offline – phía trình duyệt.
 *
 * - Hàng đợi: khi mất mạng, kết quả học (bước bài học, ôn thẻ, luyện tập, kiểm tra, đọc truyện) được giữ trong
 *   localStorage kèm thời điểm học, rồi tự gửi lại theo đúng thứ tự khi có mạng.
 * - Bộ nhớ trang: service worker (public/sw.js) lưu các trang đã mở; nút "Tải về" lưu trước các bài
 *   đã mở khoá. Tên cache phải khớp với public/sw.js.
 */
import type { Grade } from "ts-fsrs";
import { reviewWord, saveLessonStep, saveMockExam, savePractice, saveStory, saveToneDrill, saveUnitTest } from "@/server/actions";
import type { ExamLevel } from "./mock-exam";

export const PAGES_CACHE = "ntt-pages-v1";
const QUEUE_KEY = "ntt-offline-queue-v1";
const DOWNLOAD_KEY = "ntt-offline-download-v1";
const CHANGE_EVENT = "ntt-offline-change";
const MAX_TRIES = 5;

const ACTIONS = { saveLessonStep, saveUnitTest, savePractice, saveToneDrill, reviewWord, saveMockExam, saveStory };
type Name = keyof typeof ACTIONS;

/** Tham số của từng action, không gồm tham số cuối `at` (thời điểm học) do hàng đợi tự thêm. */
type Args = {
  saveLessonStep: [slug: string, step: string, score?: number];
  saveUnitTest: [unitId: string, score: number];
  savePractice: [correct: number, wrongWordIds: string[], kind?: "quiz" | "dictation"];
  saveToneDrill: [correct: number, mode?: "single" | "pair"];
  reviewWord: [wordId: string, grade: Grade];
  saveMockExam: [level: ExamLevel, listeningCorrect: number, readingCorrect: number, writingCorrect: number, seconds: number, wrongWordIds: string[]];
  saveStory: [slug: string, correct: number];
};
const ARITY: Record<Name, number> = { saveLessonStep: 3, saveUnitTest: 2, savePractice: 3, saveToneDrill: 2, reviewWord: 2, saveMockExam: 6, saveStory: 2 };

export type Queued = { ok: false; reason: "queued" };
type Job = { id: string; name: Name; args: unknown[]; at: string; tries?: number };

/* --------------------------------- Hàng đợi --------------------------------- */

function readQueue(): Job[] {
  try {
    const v = JSON.parse(localStorage.getItem(QUEUE_KEY) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function writeQueue(jobs: Job[]) {
  if (jobs.length) localStorage.setItem(QUEUE_KEY, JSON.stringify(jobs));
  else localStorage.removeItem(QUEUE_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function invoke(job: Job) {
  const args = Array.from({ length: ARITY[job.name] }, (_, i) => job.args[i]);
  return (ACTIONS[job.name] as (...a: unknown[]) => Promise<unknown>)(...args, job.at);
}

/**
 * Gọi action lưu kết quả học. Mất mạng (hoặc máy chủ không trả lời) → xếp vào hàng đợi
 * và trả về `{ ok: false, reason: "queued" }` thay vì báo lỗi.
 */
export async function saveOrQueue<N extends Name>(name: N, ...args: Args[N]): Promise<Awaited<ReturnType<(typeof ACTIONS)[N]>> | Queued> {
  const job: Job = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, name, args, at: new Date().toISOString() };
  const queue = () => {
    writeQueue([...readQueue(), job]);
    return { ok: false, reason: "queued" } as const;
  };
  // Đang có kết quả chờ gửi → xếp sau để giữ đúng thứ tự
  if (!navigator.onLine || readQueue().length > 0) {
    const r = queue();
    void flushQueue();
    return r;
  }
  try {
    return (await invoke(job)) as Awaited<ReturnType<(typeof ACTIONS)[N]>>;
  } catch {
    return queue();
  }
}

let flushing: Promise<number> | null = null;

/** Gửi lần lượt các kết quả đang chờ. Trả về số kết quả đã gửi xong. */
export function flushQueue(): Promise<number> {
  if (flushing) return flushing;
  flushing = (async () => {
    let sent = 0;
    try {
      while (navigator.onLine) {
        const [job] = readQueue();
        if (!job) break;
        try {
          await invoke(job);
          // Thành công, hoặc máy chủ từ chối hẳn (hết Premium, đã đăng xuất…): bỏ khỏi hàng đợi
          writeQueue(readQueue().filter((j) => j.id !== job.id));
          sent++;
        } catch {
          if (!navigator.onLine) break;
          const tries = (job.tries ?? 0) + 1;
          writeQueue(tries >= MAX_TRIES ? readQueue().filter((j) => j.id !== job.id) : readQueue().map((j) => (j.id === job.id ? { ...j, tries } : j)));
          break; // máy chủ đang lỗi → thử lại lần sau
        }
      }
    } finally {
      flushing = null;
    }
    return sent;
  })();
  return flushing;
}

export function pendingCount(): number {
  return readQueue().length;
}

export function subscribeOffline(cb: () => void) {
  window.addEventListener(CHANGE_EVENT, cb);
  window.addEventListener("storage", cb);
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener(CHANGE_EVENT, cb);
    window.removeEventListener("storage", cb);
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
}

/* ------------------------------ Tải bài về máy ------------------------------ */

export type DownloadInfo = { at: string; pages: number; urls: string[] };

export function readDownloadInfo(): DownloadInfo | null {
  try {
    const v = JSON.parse(localStorage.getItem(DOWNLOAD_KEY) ?? "null");
    return v && typeof v.at === "string" && Array.isArray(v.urls) ? v : null;
  } catch {
    return null;
  }
}

export function offlineSupported() {
  return typeof window !== "undefined" && "serviceWorker" in navigator && "caches" in window;
}

/** Service worker đã điều khiển trang này chưa (chỉ có ở bản build chạy thật). */
export function offlineReady() {
  return offlineSupported() && !!navigator.serviceWorker.controller;
}

const ASSET_RE = /\/_next\/static\/[^"'\s\\)]+/g;

/**
 * Lưu trước các trang (kèm file JS/CSS chúng cần và dữ liệu nét chữ) vào bộ nhớ máy.
 * File tĩnh đi qua service worker nên tự được lưu khi tải.
 */
export async function downloadForOffline(
  pages: string[],
  extras: string[],
  fontText: string,
  onProgress: (done: number, total: number) => void,
): Promise<{ saved: number; failed: number }> {
  const cache = await caches.open(PAGES_CACHE);
  const assets = new Set<string>(extras);
  const total = pages.length + 1;
  let saved = 0;
  let failed = 0;
  for (const [i, url] of pages.entries()) {
    try {
      const res = await fetch(url, { credentials: "same-origin", headers: { accept: "text/html" } });
      if (!res.ok || res.redirected || !res.headers.get("content-type")?.includes("text/html")) throw new Error(String(res.status));
      const html = await res.clone().text();
      for (const m of html.match(ASSET_RE) ?? []) assets.add(m);
      await cache.put(new URL(url, location.origin).href, res);
      saved++;
    } catch {
      failed++;
    }
    onProgress(i + 1, total);
  }
  // Font chữ Hán chia nhỏ theo nhóm chữ, trình duyệt chỉ tải nhóm đang hiện → nạp trước nhóm chứa chữ của các bài
  if (fontText && "fonts" in document) {
    await Promise.all(["400", "700"].map((w) => document.fonts.load(`${w} 16px "LXGW WenKai"`, fontText).catch(() => undefined)));
  }
  // Thư viện vẽ nét chữ tải khi cần → nạp trước một lần để service worker lưu lại
  await import("hanzi-writer").catch(() => undefined);
  const list = [...assets];
  for (let i = 0; i < list.length; i += 8) {
    await Promise.all(list.slice(i, i + 8).map((u) => fetch(u).catch(() => undefined)));
  }
  onProgress(total, total);
  localStorage.setItem(DOWNLOAD_KEY, JSON.stringify({ at: new Date().toISOString(), pages: saved, urls: pages } satisfies DownloadInfo));
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return { saved, failed };
}

/** Danh sách đường dẫn trang đang có trong bộ nhớ offline. */
export async function cachedPaths(): Promise<string[]> {
  if (!("caches" in window)) return [];
  const cache = await caches.open(PAGES_CACHE);
  return (await cache.keys()).map((r) => new URL(r.url).pathname);
}

/**
 * Xoá trang đã lưu và kết quả chưa gửi – gọi khi đăng xuất hoặc đổi tài khoản,
 * để người dùng sau trên cùng máy không thấy dữ liệu của người trước.
 */
export async function clearOfflineData({ keepQueue = false } = {}) {
  try {
    // Khi đăng nhập lại: giữ kết quả chưa gửi (thường là của chính người đó lúc hết phiên đăng nhập)
    if (!keepQueue) localStorage.removeItem(QUEUE_KEY);
    localStorage.removeItem(DOWNLOAD_KEY);
    if ("caches" in window) await caches.delete(PAGES_CACHE);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Trình duyệt chặn bộ nhớ (chế độ riêng tư) – bỏ qua
  }
}
