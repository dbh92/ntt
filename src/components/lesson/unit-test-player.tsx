"use client";

import { motion } from "motion/react";
import { ArrowRight, Clock, Headphones, Map, RotateCcw, Sparkles, Trophy, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import type { Unit, Word } from "@/content/types";
import { buildUnitTest, PASS_SCORE, type QuizQuestion } from "@/lib/quiz";
import { playFx } from "@/lib/fx";
import { cn } from "@/lib/utils";
import { saveOrQueue } from "@/lib/offline";
import { Button, LinkButton } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/primitives";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { SpeakButton } from "@/components/chinese/speak-button";
import { QuizRunner, type QuizResult } from "./quiz-runner";
import { pathHref, testAnchor } from "@/lib/path-anchor";

type Prev = { bestScore: number; attempts: number; passedAt: string | null } | null;
type NextUnit = { id: string; title: string; firstLesson: string; locked: boolean } | null;

const noop = () => () => {};
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function UnitTestPlayer({ unit, extraWords, loggedIn, prev, next }: { unit: Unit; extraWords: Word[]; loggedIn: boolean; prev: Prev; next: NextUnit }) {
  const [phase, setPhase] = useState<"intro" | "exam" | "result">("intro");
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<(QuizResult & { seconds: number }) | null>(null);
  const [saved, setSaved] = useState<{ xp: number; firstPass: boolean; best: number } | null>(null);
  const [, startTransition] = useTransition();
  const isPinyin = unit.id === "pinyin";

  function finish(r: QuizResult, seconds: number) {
    setResult({ ...r, seconds });
    setPhase("result");
    playFx(r.score >= PASS_SCORE ? "complete" : "wrong");
    window.scrollTo({ top: 0 });
    if (loggedIn)
      startTransition(async () => {
        const res = await saveOrQueue("saveUnitTest", unit.id, r.score);
        if (res.ok) setSaved({ xp: res.xp, firstPass: res.firstPass, best: res.best });
        // Offline: kết quả chờ gửi, hiện trước số XP cơ bản
        else if (res.reason === "queued") setSaved({ xp: Math.round(r.score / 5), firstPass: false, best: Math.max(prev?.bestScore ?? 0, r.score) });
      });
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href={pathHref(testAnchor(unit.id))} className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-paper-2 hover:text-ink" aria-label="Về lộ trình">
            <X className="size-5" />
          </Link>
          <p className="min-w-0 flex-1 truncate text-sm font-bold">
            <span className="text-ink-faint">Kiểm tra cuối chặng · </span>
            {unit.title}
          </p>
          {phase === "exam" && <ExamClock key={attempt} />}
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pt-6 pb-24 sm:px-6 sm:pt-10">
        {phase === "intro" && (
          <div className="mx-auto max-w-xl text-center">
            <div className="mx-auto grid size-28 -rotate-6 place-items-center rounded-[2rem] border-4 border-brand bg-brand-soft">
              <Hanzi className="text-6xl leading-none font-bold text-brand">考</Hanzi>
            </div>
            <p className="mt-6 text-sm font-bold tracking-wide text-brand uppercase">Kiểm tra cuối chặng</p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{unit.title}</h1>
            <p className="mt-2 text-ink-soft">{unit.subtitle}</p>

            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              {[
                ["20", "câu hỏi"],
                ["~10", "phút"],
                [`${PASS_SCORE}%`, "để đạt"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-3xl border border-line bg-card p-4">
                  <p className="text-2xl font-extrabold">{v}</p>
                  <p className="text-xs font-semibold text-ink-faint uppercase">{l}</p>
                </div>
              ))}
            </div>

            <ul className="mt-6 space-y-2 rounded-3xl border border-line bg-card p-5 text-left text-sm">
              {(isPinyin
                ? ["Nghe và nhận ra thanh điệu", "Nghe và chọn pinyin đúng"]
                : ["Đọc hiểu: nghĩa của từ, chọn chữ Hán đúng", "Nghe từ và nghe cả câu hội thoại", "Thanh điệu và sắp xếp câu"]
              ).map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" /> {t}
                </li>
              ))}
              <li className="flex gap-2 text-ink-soft">
                <Headphones className="mt-0.5 size-4 shrink-0 text-indigo" /> Nên dùng tai nghe. Có thể bấm loa để nghe lại bao nhiêu lần tuỳ thích.
              </li>
              <li className="flex gap-2 text-ink-soft">
                <Clock className="mt-0.5 size-4 shrink-0 text-indigo" /> Không báo đúng sai từng câu. Đáp án hiện khi nộp bài.
              </li>
            </ul>

            {prev && prev.attempts > 0 && (
              <p className="mt-5 text-sm text-ink-soft">
                Điểm cao nhất của bạn: <b className={prev.passedAt ? "text-jade" : "text-ink"}>{prev.bestScore}%</b>
                {prev.passedAt ? " · Đã đạt" : ""} · {prev.attempts} lần làm
              </p>
            )}
            {!loggedIn && (
              <p className="mt-5 rounded-2xl bg-gold-soft px-4 py-3 text-sm font-semibold">
                Bạn đang làm thử. <Link href={`/dang-ky?next=/hoc/kiem-tra/${unit.id}`} className="text-brand underline">Đăng ký miễn phí</Link> để lưu kết quả và nhận huy hiệu.
              </p>
            )}
            <Button size="xl" className="mt-8 w-full sm:w-auto" onClick={() => setPhase("exam")}>
              Bắt đầu làm bài <ArrowRight />
            </Button>
          </div>
        )}

        {phase === "exam" && (
          <div className="rounded-[2rem] border border-line bg-card px-4 pt-5 shadow-card sm:px-6 sm:pt-7">
            <Exam key={attempt} unit={unit} extraWords={extraWords} onFinish={finish} />
          </div>
        )}

        {phase === "result" && result && (
          <Result
            unit={unit}
            result={result}
            saved={saved}
            loggedIn={loggedIn}
            next={next}
            onRetry={() => {
              setAttempt((a) => a + 1);
              setResult(null);
              setSaved(null);
              setPhase("exam");
            }}
          />
        )}
      </main>
    </div>
  );
}

function ExamClock() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setS((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="flex items-center gap-1.5 rounded-xl bg-paper-2 px-2.5 py-1 text-sm font-bold tabular-nums">
      <Clock className="size-4 text-ink-faint" /> {fmt(s)}
    </span>
  );
}

/** Đề xáo ngẫu nhiên → chỉ tạo trên trình duyệt, cố định trong lượt làm */
function Exam({ unit, extraWords, onFinish }: { unit: Unit; extraWords: Word[]; onFinish: (r: QuizResult, seconds: number) => void }) {
  const isClient = useSyncExternalStore(noop, () => true, () => false);
  if (!isClient) return <div className="h-96" />;
  return <ExamInner unit={unit} extraWords={extraWords} onFinish={onFinish} />;
}

function ExamInner({ unit, extraWords, onFinish }: { unit: Unit; extraWords: Word[]; onFinish: (r: QuizResult, seconds: number) => void }) {
  const [questions] = useState(() => buildUnitTest(unit, extraWords));
  const startRef = useRef(0);
  useEffect(() => {
    startRef.current = Date.now();
  }, []);
  return <QuizRunner exam questions={questions} onFinish={(r) => onFinish(r, Math.round((Date.now() - startRef.current) / 1000))} />;
}

export function MistakeRow({ q }: { q: QuizQuestion }) {
  const zh = q.kind === "choice" ? q.reveal?.zh : q.tokens.join("");
  const py = q.kind === "choice" ? q.reveal?.pinyin : q.pinyin;
  const vi = q.kind === "choice" ? q.reveal?.vi : q.vi;
  return (
    <li className="flex items-start gap-3 border-b border-line py-3 last:border-b-0">
      {zh ? <SpeakButton text={zh} size="sm" /> : <span className="size-8" />}
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-ink-faint">{q.instruction}</p>
        {zh && <Hanzi className="text-xl">{zh}</Hanzi>}
        <p className="text-sm">
          {py && <Pinyin text={py} />} {vi && <span className="text-ink-soft">· {vi}</span>}
        </p>
      </div>
    </li>
  );
}

function Result({
  unit,
  result,
  saved,
  loggedIn,
  next,
  onRetry,
}: {
  unit: Unit;
  result: QuizResult & { seconds: number };
  saved: { xp: number; firstPass: boolean; best: number } | null;
  loggedIn: boolean;
  next: NextUnit;
  onRetry: () => void;
}) {
  const passed = result.score >= PASS_SCORE;
  return (
    <div className="mx-auto max-w-xl">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.3, rotate: -25, opacity: 0 }}
          animate={{ scale: 1, rotate: -8, opacity: 1 }}
          transition={{ type: "spring", stiffness: 240, damping: 13 }}
          className={cn(
            "mx-auto grid size-36 place-items-center rounded-[2rem] border-4",
            passed ? "border-jade bg-jade-soft text-jade" : "border-gold bg-gold-soft text-gold",
          )}
        >
          <Hanzi className="text-6xl leading-none font-bold">{passed ? "合格" : "加油"}</Hanzi>
        </motion.div>
        <p className="mt-3 text-sm text-ink-faint">{passed ? "hégé · hợp cách · đạt yêu cầu" : "jiāyóu · gia du · cố lên!"}</p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">{passed ? "Bạn đã vượt qua chặng này!" : "Gần được rồi, thử lại nhé!"}</h1>
        <p className="mt-2 text-ink-soft">
          {passed
            ? saved?.firstPass
              ? "Huy hiệu chặng đã được gắn lên lộ trình của bạn."
              : unit.title
            : `Cần ${PASS_SCORE}% để đạt. Xem lại các câu sai bên dưới rồi làm lại.`}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-3">
        <div className="grid place-items-center rounded-3xl border border-line bg-card p-3">
          <ProgressRing value={result.score} size={68} stroke={7} color={passed ? "var(--jade)" : "var(--gold)"}>
            <span className="text-sm font-extrabold">{result.score}%</span>
          </ProgressRing>
          <p className="mt-1 text-xs font-semibold text-ink-faint uppercase">
            {result.correct}/{result.total} câu
          </p>
        </div>
        <div className="rounded-3xl border border-line bg-card p-4 text-center">
          <Clock className="mx-auto size-5 text-indigo" />
          <p className="mt-1 text-2xl font-extrabold tabular-nums">{fmt(result.seconds)}</p>
          <p className="text-xs font-semibold text-ink-faint uppercase">thời gian</p>
        </div>
        <div className="rounded-3xl border border-line bg-card p-4 text-center">
          {saved?.firstPass ? <Trophy className="mx-auto size-5 text-gold" /> : <Sparkles className="mx-auto size-5 text-gold" />}
          <p className="mt-1 text-2xl font-extrabold tabular-nums">{loggedIn ? (saved ? `+${saved.xp}` : "…") : "–"}</p>
          <p className="text-xs font-semibold text-ink-faint uppercase">XP</p>
        </div>
      </div>

      {result.mistakes.length > 0 && (
        <div className="mt-8 rounded-3xl border border-line bg-card px-5 py-2">
          <p className="pt-3 text-sm font-extrabold">Đáp án các câu sai ({result.mistakes.length})</p>
          <ul>
            {result.mistakes.map((q) => (
              <MistakeRow key={q.id} q={q} />
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 grid gap-3">
        {passed && next ? (
          next.locked ? (
            <LinkButton href="/nang-cap" size="xl" variant="gold">
              Mở khoá {next.title}
            </LinkButton>
          ) : (
            <LinkButton href={`/hoc/${next.firstLesson}`} size="xl">
              Sang {next.title} <ArrowRight />
            </LinkButton>
          )
        ) : !passed ? (
          <Button size="xl" onClick={onRetry}>
            <RotateCcw /> Làm lại với đề mới
          </Button>
        ) : null}
        <div className="grid grid-cols-2 gap-3">
          {passed ? (
            <Button variant="secondary" size="lg" onClick={onRetry}>
              <RotateCcw /> Làm lại
            </Button>
          ) : (
            <LinkButton href="/on-tap" variant="secondary" size="lg">
              Ôn flashcard
            </LinkButton>
          )}
          <LinkButton href={pathHref(testAnchor(unit.id))} variant="secondary" size="lg">
            <Map /> Lộ trình
          </LinkButton>
        </div>
        {!loggedIn && (
          <LinkButton href={`/dang-ky?next=/hoc/kiem-tra/${unit.id}`} variant="gold" size="lg">
            Đăng ký để lưu kết quả
          </LinkButton>
        )}
      </div>
    </div>
  );
}
