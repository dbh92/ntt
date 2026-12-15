"use client";

import { ChevronDown, Lock, Search, X } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import type { Sentence } from "@/content/types";
import { stripTones } from "@/lib/pinyin";
import { cn } from "@/lib/utils";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { SpeakButton } from "@/components/chinese/speak-button";

export type WordStatus = "new" | "learning" | "known";

export type BookWord = {
  id: string;
  hanzi: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
  pos?: string;
  example?: Sentence;
  note?: string;
  status: WordStatus;
};

export type WordBookGroup = {
  slug: string;
  label: string;
  title: string;
  locked: boolean;
  count: number;
  words: BookWord[];
};

const STATUS: Record<WordStatus, { label: string; dot: string; chip: string }> = {
  new: { label: "Chưa học", dot: "bg-line-strong", chip: "bg-paper-2 text-ink-soft" },
  learning: { label: "Đang học", dot: "bg-gold", chip: "bg-gold-soft text-gold" },
  known: { label: "Đã thuộc", dot: "bg-jade", chip: "bg-jade-soft text-jade" },
};

type Filter = "all" | WordStatus;

/** Bỏ dấu tiếng Việt và dấu thanh pinyin, bỏ khoảng trắng: "Nhĩ Hảo" → "nhihao", "nǐ hǎo" → "nihao" */
function fold(s: string): string {
  return stripTones(s)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .replace(/ü/g, "u")
    .toLowerCase()
    .replace(/[\s'’·.,;:!?()“”"-]/g, "");
}

function matches(w: BookWord, q: string, qFolded: string): boolean {
  if (!q) return true;
  if (w.hanzi.includes(q)) return true;
  if (!qFolded) return false;
  return [w.pinyin, w.hanViet, w.meaning].some((field) => fold(field).includes(qFolded));
}

export function WordBook({ groups, signedIn }: { groups: WordBookGroup[]; signedIn: boolean }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [lesson, setLesson] = useState<string>("all");
  const [open, setOpen] = useState<string | null>(null);
  const q = useDeferredValue(query.trim());

  const all = useMemo(() => groups.flatMap((g) => g.words), [groups]);
  const counts = useMemo(() => {
    const c = { all: all.length, new: 0, learning: 0, known: 0 };
    for (const w of all) c[w.status]++;
    return c;
  }, [all]);
  const lockedCount = groups.filter((g) => g.locked).reduce((n, g) => n + g.count, 0);

  const visible = useMemo(() => {
    const qf = fold(q);
    return groups
      .filter((g) => lesson === "all" || g.slug === lesson)
      .map((g) => ({ ...g, words: g.words.filter((w) => (filter === "all" || w.status === filter) && matches(w, q, qf)) }));
  }, [groups, lesson, filter, q]);
  const shown = visible.reduce((n, g) => n + g.words.length, 0);
  const searching = q !== "" || filter !== "all";

  return (
    <div>
      {/* Thanh tiến độ thuộc từ */}
      {signedIn && all.length > 0 && (
        <div className="mb-6 rounded-3xl border border-line bg-card p-5 shadow-card">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-bold">
              Đã thuộc <span className="text-jade">{counts.known}</span> / {all.length} từ
            </p>
            <p className="text-sm text-ink-soft">
              {counts.learning} từ đang học · {counts.new} từ chưa học
            </p>
          </div>
          <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-paper-2" aria-hidden>
            <div className="bg-jade transition-all" style={{ width: `${(counts.known / all.length) * 100}%` }} />
            <div className="bg-gold transition-all" style={{ width: `${(counts.learning / all.length) * 100}%` }} />
          </div>
        </div>
      )}

      {/* Tìm kiếm + lọc */}
      <label className="sticky top-[4.5rem] z-10 block rounded-2xl lg:top-3">
        <span className="sr-only">Tra từ</span>
        <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-faint" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tra 你好, nihao, xin chào…"
          className="h-14 w-full rounded-2xl border border-line bg-card pr-12 pl-12 text-lg shadow-card outline-none placeholder:text-ink-faint focus:border-brand-muted focus:ring-4 focus:ring-brand-soft [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Xoá ô tìm kiếm"
            className="absolute top-1/2 right-3 grid size-8 -translate-y-1/2 place-items-center rounded-full text-ink-faint hover:bg-paper-2 hover:text-ink"
          >
            <X className="size-4" />
          </button>
        )}
      </label>
      <div className="mt-3 mb-5">
        <div className="flex flex-wrap items-center gap-2">
          {signedIn &&
            (["all", "new", "learning", "known"] as const).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                  filter === f ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink-soft hover:border-line-strong",
                )}
              >
                {f !== "all" && <span className={cn("size-2 rounded-full", STATUS[f].dot)} />}
                {f === "all" ? "Tất cả" : STATUS[f].label}
                <span className="opacity-60">{counts[f]}</span>
              </button>
            ))}
          <select
            value={lesson}
            onChange={(e) => setLesson(e.target.value)}
            aria-label="Lọc theo bài"
            className="h-9 w-full rounded-full border sm:ml-auto sm:w-auto border-line bg-card px-3 text-sm font-semibold text-ink-soft outline-none focus:border-brand-muted"
          >
            <option value="all">Mọi bài</option>
            {groups.map((g) => (
              <option key={g.slug} value={g.slug} disabled={g.locked}>
                {g.label}: {g.title}
                {g.locked ? " (khoá)" : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      {searching && (
        <p className="mb-4 text-sm text-ink-soft" aria-live="polite">
          {shown > 0 ? `Tìm thấy ${shown} từ` : "Không có từ nào khớp."}
          {shown === 0 && lockedCount > 0 && " Có thể từ bạn cần nằm trong bài Premium."}
        </p>
      )}

      <div className="space-y-8">
        {visible.map((g) => {
          if (g.locked) {
            if (searching) return null;
            return <LockedGroup key={g.slug} group={g} />;
          }
          if (g.words.length === 0) return null;
          return (
            <section key={g.slug} aria-labelledby={`g-${g.slug}`}>
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h2 id={`g-${g.slug}`} className="text-lg font-extrabold">
                  <span className="text-brand">{g.label}</span> · {g.title}
                </h2>
                <Link href={`/hoc/${g.slug}`} className="shrink-0 text-sm font-semibold text-ink-faint hover:text-brand">
                  Mở bài →
                </Link>
              </div>
              <ul className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-card shadow-card">
                {g.words.map((w) => (
                  <WordRow key={w.id} word={w} signedIn={signedIn} open={open === w.id} onToggle={() => setOpen(open === w.id ? null : w.id)} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function WordRow({ word: w, signedIn, open, onToggle }: { word: BookWord; signedIn: boolean; open: boolean; onToggle: () => void }) {
  const hasMore = !!(w.example || w.note);
  return (
    <li>
      <div className="flex items-center gap-3 px-4 py-3 sm:gap-4 sm:px-5">
        <SpeakButton text={w.hanzi} size="sm" />
        <button
          type="button"
          onClick={onToggle}
          disabled={!hasMore}
          aria-expanded={hasMore ? open : undefined}
          className="flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-5"
        >
          <Hanzi className="w-16 shrink-0 text-3xl leading-none sm:w-24 sm:text-4xl">{w.hanzi}</Hanzi>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-baseline gap-x-2">
              <Pinyin text={w.pinyin} className="text-base" />
              <span className="text-xs font-bold tracking-wide text-brand uppercase">{w.hanViet}</span>
            </span>
            <span className="mt-0.5 block truncate text-sm text-ink-soft">
              {w.pos && <span className="mr-1 text-ink-faint italic">{w.pos}.</span>}
              {w.meaning}
            </span>
          </span>
          {signedIn && (
            <span className={cn("hidden shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold sm:inline-flex", STATUS[w.status].chip)}>
              <span className={cn("size-1.5 rounded-full", STATUS[w.status].dot)} />
              {STATUS[w.status].label}
            </span>
          )}
          {signedIn && <span className={cn("size-2.5 shrink-0 rounded-full sm:hidden", STATUS[w.status].dot)} title={STATUS[w.status].label} />}
          {hasMore && <ChevronDown className={cn("size-4 shrink-0 text-ink-faint transition-transform", open && "rotate-180")} />}
        </button>
      </div>
      {open && hasMore && (
        <div className="border-t border-dashed border-line bg-paper-2/40 px-4 py-3 sm:pl-[4.75rem]">
          {w.example && (
            <div className="flex items-start gap-3">
              <SpeakButton text={w.example.zh} size="sm" />
              <div>
                <Hanzi className="text-xl">{w.example.zh}</Hanzi>
                <Pinyin text={w.example.pinyin} className="block text-sm" />
                <p className="text-sm text-ink-soft">{w.example.vi}</p>
              </div>
            </div>
          )}
          {w.note && <p className={cn("text-sm text-ink-soft", w.example && "mt-3")}>💡 {w.note}</p>}
        </div>
      )}
    </li>
  );
}

function LockedGroup({ group: g }: { group: WordBookGroup }) {
  return (
    <section className="flex items-center gap-4 rounded-3xl border border-dashed border-line-strong bg-card/60 px-5 py-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-gold-soft text-gold">
        <Lock className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-bold">
          {g.label} · {g.title}
        </p>
        <p className="text-sm text-ink-soft">{g.count} từ mới trong bài Premium</p>
      </div>
      <Link href="/nang-cap" className="shrink-0 text-sm font-bold text-brand hover:underline">
        Mở khoá
      </Link>
    </section>
  );
}
