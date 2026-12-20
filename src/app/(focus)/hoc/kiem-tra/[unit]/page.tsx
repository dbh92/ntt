import type { Metadata } from "next";
import { Crown, Lock } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getUnit, nextUnit, units, type Unit, type Word } from "@/content";
import { canAccess, canAccessUnit, getCurrentUser, getUnitTestMap } from "@/server/data";
import { UnitTestPlayer } from "@/components/lesson/unit-test-player";
import { pathHref, testAnchor } from "@/lib/path-anchor";
import { LinkButton } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/primitives";
import { Hanzi } from "@/components/chinese/pinyin";

export function generateStaticParams() {
  return units.map((u) => ({ unit: u.id }));
}

export async function generateMetadata({ params }: PageProps<"/hoc/kiem-tra/[unit]">): Promise<Metadata> {
  const unit = getUnit((await params).unit);
  return { title: unit ? `Kiểm tra: ${unit.title}` : "Không tìm thấy" };
}

export default function UnitTestPage({ params }: PageProps<"/hoc/kiem-tra/[unit]">) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-xl space-y-4 px-4 pt-24">
          <Skeleton className="mx-auto size-28 rounded-[2rem]" />
          <Skeleton className="mx-auto h-10 w-2/3" />
          <Skeleton className="h-40 rounded-3xl" />
        </div>
      }
    >
      <UnitTestGate params={params} />
    </Suspense>
  );
}

/** Từ của các chặng trước làm phương án nhiễu */
function distractors(unit: Unit): Word[] {
  const idx = units.findIndex((u) => u.id === unit.id);
  return units
    .slice(0, idx)
    .flatMap((u) => u.lessons)
    .flatMap((l) => (l.kind === "hsk" ? l.words : []));
}

async function UnitTestGate({ params }: { params: Promise<{ unit: string }> }) {
  const unit = getUnit((await params).unit);
  if (!unit) notFound();
  const user = await getCurrentUser();

  if (!canAccessUnit(unit, user)) {
    return (
      <main className="mx-auto grid min-h-dvh max-w-lg place-items-center px-4 text-center">
        <div>
          <div className="relative mx-auto grid size-24 -rotate-6 place-items-center rounded-[2rem] bg-paper-2">
            <Hanzi className="text-5xl text-ink-faint">考</Hanzi>
            <span className="absolute -right-2 -bottom-2 grid size-9 place-items-center rounded-full border-4 border-paper bg-gold text-white">
              <Lock className="size-4" />
            </span>
          </div>
          <h1 className="mt-6 text-2xl font-extrabold">Kiểm tra: {unit.title}</h1>
          <p className="mt-2 text-ink-soft">Chặng này có bài Premium. Nâng cấp để học đủ các bài và làm bài kiểm tra lấy huy hiệu.</p>
          <div className="mt-6 flex justify-center gap-3">
            <LinkButton href={user ? "/nang-cap" : "/dang-ky?next=/nang-cap"} variant="gold" size="lg">
              <Crown /> Nâng cấp Premium
            </LinkButton>
            <LinkButton href={pathHref(testAnchor(unit.id))} variant="secondary" size="lg">
              Lộ trình
            </LinkButton>
          </div>
        </div>
      </main>
    );
  }

  const prev = user ? ((await getUnitTestMap(user.id))[unit.id] ?? null) : null;
  const nu = nextUnit(unit.id);
  return (
    <UnitTestPlayer
      unit={unit}
      extraWords={distractors(unit)}
      loggedIn={!!user}
      prev={prev}
      next={nu ? { id: nu.id, title: nu.title, firstLesson: nu.lessons[0].slug, locked: !canAccess(nu.lessons[0], user) } : null}
    />
  );
}
