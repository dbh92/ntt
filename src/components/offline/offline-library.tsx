"use client";

import { CloudOff, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { cachedPaths } from "@/lib/offline";
import { Seal } from "@/components/logo";
import { Hanzi } from "@/components/chinese/pinyin";

type Item = { path: string; label: string; title: string; icon: string };

/** Nội dung trang /offline: danh sách bài và công cụ đã lưu trên máy. */
export function OfflineLibrary({ tools, lessons }: { tools: Record<string, string>; lessons: Item[] }) {
  const [paths, setPaths] = useState<Set<string> | null>(null);

  useEffect(() => {
    cachedPaths()
      .then((p) => setPaths(new Set(p)))
      .catch(() => setPaths(new Set()));
  }, []);

  const savedLessons = paths ? lessons.filter((l) => paths.has(l.path)) : [];
  const savedTools = paths ? Object.entries(tools).filter(([p]) => paths.has(p)) : [];

  return (
    <main className="mx-auto min-h-dvh max-w-2xl px-4 py-10 sm:py-16">
      <div className="flex items-center gap-3">
        <Seal size={40} />
        <span className="text-lg font-extrabold tracking-tight">Nghiện Tiếng Trung</span>
      </div>

      <div className="mt-8 rounded-3xl border border-line bg-card p-6 sm:p-8">
        <span className="grid size-12 place-items-center rounded-2xl bg-gold-soft text-gold">
          <CloudOff className="size-6" />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">Bạn đang offline</h1>
        <p className="mt-2 text-ink-soft">
          Trang này chưa được lưu trên máy. Bạn vẫn học được các bài đã tải về bên dưới; kết quả học sẽ tự lưu vào tài khoản khi có mạng lại.
        </p>
        <button
          type="button"
          onClick={() => location.reload()}
          className="mt-5 inline-flex h-11 items-center gap-2 rounded-2xl bg-brand px-5 text-sm font-bold text-white hover:bg-brand/90"
        >
          <RotateCw className="size-4" /> Thử lại
        </button>
      </div>

      {paths && (
        <section className="mt-8">
          <h2 className="text-lg font-extrabold">Đã lưu trên máy</h2>
          {savedLessons.length + savedTools.length === 0 ? (
            <p className="mt-2 text-sm text-ink-soft">
              Chưa có bài nào. Lần tới khi có mạng, vào <b>Lộ trình</b> và bấm <b>Tải về máy</b> để học được cả khi không có mạng.
            </p>
          ) : (
            <>
              {savedLessons.length > 0 && (
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {savedLessons.map((l) => (
                    <li key={l.path}>
                      {/* Thẻ <a> thường: tải cả trang để service worker trả bản đã lưu */}
                      <a href={l.path} className="flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3 hover:border-brand/40 hover:bg-paper-2">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                          <Hanzi className="text-xl leading-none">{l.icon}</Hanzi>
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-ink-faint">{l.label}</span>
                          <span className="block truncate font-bold">{l.title}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              {savedTools.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {savedTools.map(([p, t]) => (
                    <a key={p} href={p} className="rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold hover:bg-paper-2">
                      {t}
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      )}
    </main>
  );
}
