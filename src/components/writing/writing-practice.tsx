"use client";

import { Crown, Lock } from "lucide-react";
import { useState } from "react";
import type { CharacterNote } from "@/content/types";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { CharacterStudy } from "@/components/lesson/hanzi-step";

export type WritingGroup = { slug: string; label: string; title: string; locked: boolean; chars: string[]; characters: CharacterNote[] };

export function WritingPractice({ groups }: { groups: WritingGroup[] }) {
  const [slug, setSlug] = useState(groups[0]?.slug);
  const group = groups.find((g) => g.slug === slug) ?? groups[0];
  const totalChars = groups.reduce((n, g) => n + g.chars.length, 0);

  return (
    <div>
      <div className="scrollbar-none -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {groups.map((g) => (
          <button
            key={g.slug}
            type="button"
            onClick={() => setSlug(g.slug)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
              g.slug === group.slug ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink-soft hover:border-line-strong hover:text-ink",
            )}
          >
            {g.locked && <Lock className="size-3.5 opacity-70" />}
            {g.label}
            <span className="font-kai text-base opacity-80">{g.chars.slice(0, 3).join("")}</span>
          </button>
        ))}
      </div>

      {group.locked ? (
        <div className="rounded-[2rem] border border-line bg-card p-6 text-center shadow-card sm:p-10">
          <div className="flex flex-wrap justify-center gap-3">
            {group.chars.map((c) => (
              <span key={c} className="mi-grid grid size-20 place-items-center rounded-2xl border border-line font-kai text-5xl text-ink-faint blur-[1.5px] select-none">
                {c}
              </span>
            ))}
          </div>
          <h2 className="mt-8 text-2xl font-extrabold">
            {group.label}: {group.title}
          </h2>
          <p className="mt-2 text-ink-soft">Luyện viết các chữ của bài này, kèm cấu tạo và câu chuyện ghi nhớ, có trong gói Premium.</p>
          <LinkButton href="/nang-cap" variant="gold" size="lg" className="mt-6">
            <Crown /> Mở khoá {totalChars} chữ Hán
          </LinkButton>
        </div>
      ) : (
        <CharacterStudy key={group.slug} characters={group.characters} />
      )}
    </div>
  );
}
