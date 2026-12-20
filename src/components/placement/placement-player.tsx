"use client";

import { motion } from "motion/react";
import { ArrowRight, Check, Crown, RotateCcw, Signpost, Volume2, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";
import type { ExamItem } from "@/lib/mock-exam";
import { levelLabel, PLACEMENT_STAGES, startStage, type PlacementStageId } from "@/lib/placement";
import { speak, stopSpeaking } from "@/lib/audio";
import { playFx } from "@/lib/fx";
import { cn } from "@/lib/utils";
import { placementStage, savePlacement } from "@/server/actions";
import { Button, LinkButton } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/primitives";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";

export type StartLesson = { slug: string; title: string; label: string; locked: boolean };
type StageResult = { id: PlacementStageId; correct: number; total: number; passed: boolean };

/** Đề bài của câu theo dạng */
function prompt(item: ExamItem): string {
  if (item.id.startsWith("pinyin-")) return "Nghe từ, chọn pinyin đúng";
  if (item.section === "listening") return item.question ?? (item.options[0]?.vi ? "Nghe, chọn nghĩa đúng" : "Nghe, chọn câu trả lời phù hợp");
  if (item.zh?.includes("（　）")) return "Chọn từ điền vào chỗ trống";
  return item.options[0]?.vi ? "Đọc, chọn nghĩa đúng" : "Đọc câu hỏi, chọn câu trả lời phù hợp";
}

export function PlacementPlayer({
  initialItems,
  loggedIn,
  starts,
  current,
}: {
  initialItems: ExamItem[];
  loggedIn: boolean;
  starts: Record<PlacementStageId, StartLesson>;
  current: StartLesson | null;
}) {
  const router = useRouter();
  const [phase, setPhase] = useState<"intro" | "quiz" | "passed" | "result">("intro");
  const [stage, setStage] = useState(0);
  const [items, setItems] = useState(initialItems);
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [results, setResults] = useState<StageResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const spec = PLACEMENT_STAGES[stage];
  const item = items[index];

  const play = useCallback((it: ExamItem) => {
    if (it.audio) void speak(it.audio, { rate: 0.85 });
  }, []);
  useEffect(() => {
    if (phase !== "quiz" || item?.section !== "listening") return;
    const t = setTimeout(() => play(item), 350);
    return () => clearTimeout(t);
  }, [phase, item, play]);

  function answer(optionId: string | null) {
    stopSpeaking();
    const ok = optionId === item.answerId;
    const total = correct + (ok ? 1 : 0);
    if (index + 1 < items.length) {
      setCorrect(total);
      setIndex(index + 1);
      return;
    }
    const passed = total >= spec.pass;
    const all = [...results, { id: spec.id, correct: total, total: items.length, passed }];
    setResults(all);
    if (passed && stage + 1 < PLACEMENT_STAGES.length) {
      playFx("complete");
      setPhase("passed");
    } else {
      playFx(passed ? "complete" : "wrong");
      setPhase("result");
    }
  }

  function loadStage(next: number) {
    setError(null);
    startTransition(async () => {
      const res = await placementStage(PLACEMENT_STAGES[next].id).catch(() => null);
      if (!res?.ok) {
        setError("Chưa tải được câu hỏi. Kiểm tra kết nối mạng rồi thử lại.");
        return;
      }
      setItems(res.items);
      setStage(next);
      setIndex(0);
      setCorrect(0);
      setPhase("quiz");
    });
  }

  function restart() {
    setResults([]);
    loadStage(0);
  }

  function save(stageId: PlacementStageId | null) {
    setError(null);
    startTransition(async () => {
      const res = await savePlacement(stageId).catch(() => null);
      if (!res?.ok) {
        setError("Chưa lưu được kết quả. Kiểm tra kết nối mạng rồi thử lại.");
        return;
      }
      router.push("/hoc");
    });
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/hoc" className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-paper-2 hover:text-ink" aria-label="Về Lộ trình">
            <X className="size-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">
              Kiểm tra đầu vào{phase === "quiz" ? ` · ${spec.title} · câu ${index + 1}/${items.length}` : ""}
            </p>
            {phase === "quiz" && <ProgressBar value={((index + 1) / items.length) * 100} tone="jade" className="mt-1 h-1.5" />}
          </div>
        </div>
      </header>

      {phase === "intro" && (
        <main className="mx-auto max-w-xl px-4 pt-8 pb-24 text-center sm:px-6">
          <div className="mx-auto grid size-28 -rotate-6 place-items-center rounded-[2rem] border-4 border-jade bg-card text-jade">
            <Signpost className="size-12" />
          </div>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">Kiểm tra đầu vào</h1>
          <p className="mt-2 text-ink-soft">Khoảng 5 phút. Kết quả cho biết bạn nên bắt đầu học từ bài nào, để bỏ qua những bài đã biết.</p>
          <ol className="mt-6 space-y-2 rounded-3xl border border-line bg-card p-5 text-left text-sm">
            {PLACEMENT_STAGES.map((s, i) => (
              <li key={s.id} className="flex items-center gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-paper-2 text-xs font-bold">{i + 1}</span>
                <span className="flex-1 font-semibold">{s.title}</span>
                <span className="text-ink-faint">
                  {s.count} câu · đạt {s.pass}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-ink-soft">Làm lần lượt từ dễ đến khó, chưa đạt phần nào thì dừng ở phần đó. Không biết thì bấm “Tôi chưa biết”, đừng đoán.</p>
          {current && (
            <p className="mt-4 rounded-2xl bg-paper-2 px-4 py-3 text-sm">
              Theo lần kiểm tra trước, bạn đang bắt đầu từ <b>{current.label}</b>.{" "}
              {loggedIn && (
                <button type="button" onClick={() => save(null)} disabled={pending} className="font-semibold text-brand hover:underline">
                  Học lại từ đầu
                </button>
              )}
            </p>
          )}
          {error && <p className="mt-4 rounded-2xl bg-brand-soft px-4 py-3 text-sm font-semibold text-brand">{error}</p>}
          <Button size="xl" className="mt-8 w-full sm:w-auto" onClick={() => setPhase("quiz")}>
            Bắt đầu <ArrowRight />
          </Button>
          <p className="mt-4 text-sm text-ink-faint">
            Mới học tiếng Trung lần đầu?{" "}
            <Link href="/hoc" className="font-semibold text-brand hover:underline">
              Học từ bài 1
            </Link>
          </p>
        </main>
      )}

      {phase === "quiz" && item && (
        <main className="mx-auto max-w-3xl px-4 pt-6 pb-24 sm:px-6 sm:pt-8">
          <motion.div key={item.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }} className="rounded-[2rem] border border-line bg-card p-5 shadow-card sm:p-7">
            <p className="text-xs font-bold tracking-wide text-ink-faint uppercase">{spec.title}</p>
            <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">{prompt(item)}</h2>

            {item.section === "listening" ? (
              <button
                type="button"
                onClick={() => play(item)}
                className="mt-6 grid size-20 place-items-center rounded-2xl bg-brand text-white shadow-[0_4px_0_var(--brand-strong)] transition active:translate-y-0.5"
                aria-label="Nghe lại"
              >
                <Volume2 className="size-9" />
              </button>
            ) : (
              <div className="mt-6 rounded-2xl bg-paper-2 px-4 py-4">
                <Hanzi className={cn("block leading-snug whitespace-pre-line", (item.zh ?? "").length <= 3 ? "text-5xl" : "text-2xl sm:text-3xl")}>{item.zh}</Hanzi>
                {item.pinyin && <Pinyin text={item.pinyin} className="mt-1 block text-base whitespace-pre-line" />}
              </div>
            )}

            <div className={cn("mt-6 grid gap-3", item.options.some((o) => (o.zh && [...o.zh].length > 4) || (o.vi && o.vi.length > 50)) ? "" : "sm:grid-cols-2")}>
              {item.options.map((o, i) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => answer(o.id)}
                  className="flex items-start gap-3 rounded-2xl border-2 border-line bg-card px-4 py-3 text-left font-semibold shadow-[0_3px_0_var(--line)] transition-all hover:border-line-strong"
                >
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border border-line text-xs font-bold text-ink-faint">{String.fromCharCode(65 + i)}</span>
                  {o.zh ? (
                    <span className="min-w-0">
                      <Hanzi className="block text-2xl leading-snug">{o.zh}</Hanzi>
                      {o.pinyin && <Pinyin text={o.pinyin} className="block text-sm" />}
                    </span>
                  ) : o.pinyin ? (
                    <Pinyin text={o.pinyin} className="pt-0.5 text-xl" />
                  ) : (
                    <span className="pt-0.5">{o.vi}</span>
                  )}
                </button>
              ))}
            </div>
            <div className="mt-5 text-center">
              <button type="button" onClick={() => answer(null)} className="text-sm font-semibold text-ink-soft hover:text-ink hover:underline">
                Tôi chưa biết
              </button>
            </div>
          </motion.div>
        </main>
      )}

      {phase === "passed" && (
        <main className="mx-auto max-w-xl px-4 pt-10 pb-24 text-center sm:px-6">
          <div className="mx-auto grid size-24 place-items-center rounded-full bg-jade-soft text-jade">
            <Check className="size-12" strokeWidth={3} />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold sm:text-3xl">Đạt phần {spec.title}!</h1>
          <p className="mt-2 text-ink-soft">
            Đúng {results.at(-1)?.correct}/{results.at(-1)?.total} câu. Tiếp theo: phần {PLACEMENT_STAGES[stage + 1].title}.
          </p>
          {error && <p className="mt-4 rounded-2xl bg-brand-soft px-4 py-3 text-sm font-semibold text-brand">{error}</p>}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="xl" onClick={() => loadStage(stage + 1)} disabled={pending}>
              {pending ? "Đang tải…" : `Làm phần ${PLACEMENT_STAGES[stage + 1].title}`} <ArrowRight />
            </Button>
            <Button size="xl" variant="secondary" onClick={() => setPhase("result")} disabled={pending}>
              Dừng ở đây
            </Button>
          </div>
        </main>
      )}

      {phase === "result" && <Result results={results} starts={starts} loggedIn={loggedIn} pending={pending} error={error} onSave={save} onRestart={restart} />}
    </div>
  );
}

function Result({
  results,
  starts,
  loggedIn,
  pending,
  error,
  onSave,
  onRestart,
}: {
  results: StageResult[];
  starts: Record<PlacementStageId, StartLesson>;
  loggedIn: boolean;
  pending: boolean;
  error: string | null;
  onSave: (stage: PlacementStageId | null) => void;
  onRestart: () => void;
}) {
  const passedCount = results.filter((r) => r.passed).length;
  const stageId = startStage(passedCount);
  // Đạt hết: đặt điểm bắt đầu ở HSK 3 để ôn lại
  const target = stageId ?? "hsk3";
  const lesson = starts[target];

  return (
    <main className="mx-auto max-w-xl px-4 pt-8 pb-24 sm:px-6">
      <div className="text-center">
        <p className="text-sm font-bold tracking-wide text-jade uppercase">Kết quả</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{levelLabel(passedCount)}</h1>
      </div>

      <ul className="mt-6 space-y-2 rounded-3xl border border-line bg-card p-5 text-sm">
        {PLACEMENT_STAGES.map((s) => {
          const r = results.find((x) => x.id === s.id);
          return (
            <li key={s.id} className="flex items-center gap-3">
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-lg",
                  r?.passed ? "bg-jade text-white" : r ? "bg-gold-soft text-gold" : "bg-paper-2 text-ink-faint",
                )}
              >
                {r?.passed ? <Check className="size-4" strokeWidth={3} /> : r ? <X className="size-4" /> : "–"}
              </span>
              <span className="flex-1 font-semibold">{s.title}</span>
              <span className="text-ink-soft tabular-nums">{r ? `${r.correct}/${r.total}${r.passed ? " · đạt" : " · chưa đạt"}` : "chưa làm"}</span>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 rounded-3xl border-2 border-jade/40 bg-jade-soft/40 p-5">
        <p className="text-sm font-semibold text-ink-soft">{stageId ? "Nên bắt đầu học từ" : "Bạn đã vững HSK 3. Có thể ôn lại từ"}</p>
        <p className="mt-1 text-xl font-extrabold">
          {lesson.label} · {lesson.title}
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          Các bài trước đó được bỏ qua khi chọn bài tiếp theo, nhưng bạn vẫn mở lại được bất cứ lúc nào trên Lộ trình.
          {!stageId && " Hãy thử sức với đề thi thử HSK 3."}
        </p>
        {lesson.locked && (
          <p className="mt-3 flex items-start gap-2 text-sm font-semibold text-gold">
            <Crown className="mt-0.5 size-4 shrink-0" /> Bài này thuộc gói Premium.
          </p>
        )}
      </div>

      {error && <p className="mt-4 rounded-2xl bg-brand-soft px-4 py-3 text-sm font-semibold text-brand">{error}</p>}

      <div className="mt-6 grid gap-3">
        {loggedIn ? (
          <Button size="xl" onClick={() => onSave(target)} disabled={pending}>
            {pending ? "Đang lưu…" : `Bắt đầu từ ${lesson.label}`} <ArrowRight />
          </Button>
        ) : (
          <LinkButton href="/dang-ky?next=/kiem-tra-dau-vao" size="xl">
            Đăng ký để lưu kết quả <ArrowRight />
          </LinkButton>
        )}
        {lesson.locked && loggedIn && (
          <LinkButton href="/nang-cap" size="xl" variant="gold">
            <Crown /> Nâng cấp Premium
          </LinkButton>
        )}
        {!stageId && (
          <LinkButton href="/thi-thu/hsk3" size="xl" variant="secondary">
            Thi thử HSK 3
          </LinkButton>
        )}
        <Button size="xl" variant="secondary" onClick={onRestart} disabled={pending}>
          <RotateCcw /> Làm lại
        </Button>
      </div>
    </main>
  );
}
