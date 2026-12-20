"use client";

import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, BookOpen, Clock, Headphones, ListChecks, PenLine, RotateCcw, Sparkles, Undo2, Volume2, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import {
  EXAM_NUMERAL,
  EXAMS,
  isCorrect,
  MAX_PLAYS,
  maxScore,
  partResults,
  passScore,
  scoreExam,
  sectionCorrect,
  sectionsOf,
  sectionSize,
  WRITE_FAILED,
  WRITE_MAX_MISTAKES,
  type ExamItem,
  type ExamLevel,
  type ExamOption,
  type ExamPart,
  type ExamSection,
  type PartResult,
} from "@/lib/mock-exam";
import { speak, stopSpeaking } from "@/lib/audio";
import { playFx } from "@/lib/fx";
import { saveOrQueue } from "@/lib/offline";
import { cn } from "@/lib/utils";
import { newMockExam } from "@/server/actions";
import { Button, LinkButton } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/primitives";
import { Hanzi, Pinyin } from "@/components/chinese/pinyin";
import { SpeakButton } from "@/components/chinese/speak-button";
import { HanziWriterBox } from "@/components/chinese/hanzi-writer";

type Prev = { best: number | null; attempts: number };
type Finished = { items: ExamItem[]; answers: Record<string, string>; seconds: number };

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const SECTION: Record<ExamSection, { name: string; Icon: typeof Headphones }> = {
  listening: { name: "Nghe", Icon: Headphones },
  reading: { name: "Đọc", Icon: BookOpen },
  writing: { name: "Viết", Icon: PenLine },
};

/** Bỏ nhãn người nói A：/B： trước khi đọc to đoạn hội thoại */
const speakable = (zh: string) => zh.replace(/^[AB][：:]/gm, "").replace(/\n/g, " ");

/** Gợi ý ôn theo phần làm yếu */
function practiceLink(part: ExamPart): { href: string; label: string } {
  const listening = part.section === "listening";
  switch (part.kind) {
    case "word-meaning":
      return listening ? { href: "/nghe-chep", label: "Luyện nghe chép" } : { href: "/on-tap", label: "Ôn flashcard" };
    case "sentence-meaning":
    case "mention":
      return listening ? { href: "/nghe-chep", label: "Luyện nghe chép" } : { href: "/hoc", label: "Đọc lại phần Hội thoại trong bài" };
    case "reply":
      return { href: "/hoc", label: listening ? "Nghe lại phần Hội thoại trong bài" : "Đọc lại phần Hội thoại trong bài" };
    case "fill-blank":
      return { href: "/luyen-tap", label: "Luyện tập nhanh" };
    case "passage":
      return { href: "/truyen", label: "Đọc truyện ngắn" };
    case "pick-char":
    case "write-char":
      return { href: "/luyen-viet", label: "Luyện viết chữ" };
    case "arrange":
      return { href: "/hoc", label: "Làm lại phần Sắp xếp câu trong bài" };
  }
}

export function MockExamPlayer({ level, initialItems, prev }: { level: ExamLevel; initialItems: ExamItem[]; prev: Prev }) {
  const spec = EXAMS[level];
  const sections = sectionsOf(level);
  const max = maxScore(level);
  const pass = passScore(level);
  const [phase, setPhase] = useState<"intro" | "exam" | "result">("intro");
  const [items, setItems] = useState(initialItems);
  const [attempt, setAttempt] = useState(0);
  const [finished, setFinished] = useState<Finished | null>(null);
  const [saved, setSaved] = useState<{ xp: number; best: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function finish(f: Finished) {
    stopSpeaking();
    setFinished(f);
    setPhase("result");
    window.scrollTo({ top: 0 });
    const sc = sectionCorrect(level, f.items, f.answers);
    const score = scoreExam(level, sc);
    playFx(score.passed ? "complete" : "wrong");
    const wrongWords = f.items.filter((i) => i.wordId && !isCorrect(i, f.answers)).map((i) => i.wordId!);
    startTransition(async () => {
      const res = await saveOrQueue("saveMockExam", level, sc.listening, sc.reading, sc.writing, f.seconds, wrongWords);
      if (res.ok) setSaved({ xp: res.xp, best: res.best });
      else if (res.reason === "queued") setSaved({ xp: Math.round((score.total / max) * 20), best: Math.max(prev.best ?? 0, score.total) });
    });
  }

  function retry() {
    setError(null);
    startTransition(async () => {
      const res = await newMockExam(level).catch(() => null);
      if (!res?.ok) {
        setError("Chưa tạo được đề mới. Kiểm tra kết nối mạng rồi thử lại.");
        return;
      }
      setItems(res.items);
      setAttempt((a) => a + 1);
      setFinished(null);
      setSaved(null);
      setPhase("exam");
    });
  }

  return (
    <div className="min-h-dvh">
      {phase !== "exam" && (
        <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
            <Link href="/thi-thu" className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-paper-2 hover:text-ink" aria-label="Về trang Thi thử">
              <X className="size-5" />
            </Link>
            <p className="min-w-0 flex-1 truncate text-sm font-bold">{spec.title}</p>
          </div>
        </header>
      )}

      {phase === "intro" && (
        <main className="mx-auto max-w-2xl px-4 pt-6 pb-24 text-center sm:px-6 sm:pt-10">
          <div className="mx-auto grid size-28 -rotate-6 place-items-center rounded-[2rem] border-4 border-indigo bg-card">
            <Hanzi className="text-5xl leading-none font-bold text-indigo">{EXAM_NUMERAL[level]}级</Hanzi>
          </div>
          <p className="mt-6 text-sm font-bold tracking-wide text-indigo uppercase">Thi thử</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{spec.title.replace("Thi thử ", "")}</h1>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              [String(items.length), "câu hỏi"],
              [String(spec.minutes), "phút"],
              [`${pass}/${max}`, "để đạt"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-3xl border border-line bg-card p-4">
                <p className="text-2xl font-extrabold">{v}</p>
                <p className="text-xs font-semibold text-ink-faint uppercase">{l}</p>
              </div>
            ))}
          </div>

          <div className={cn("mt-6 grid gap-3 text-left", sections.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2")}>
            {sections.map((s) => {
              const { name, Icon } = SECTION[s];
              return (
                <SectionCard key={s} icon={<Icon className="size-5" />} title={`${name} · ${sectionSize(level, s)} câu`} parts={spec.parts.filter((p) => p.section === s)} />
              );
            })}
          </div>

          <ul className="mt-4 space-y-2 rounded-3xl border border-line bg-card p-5 text-left text-sm text-ink-soft">
            <li className="flex gap-2">
              <Volume2 className="mt-0.5 size-4 shrink-0 text-indigo" /> Mỗi câu nghe được phát tối đa {MAX_PLAYS} lần, như đề thật. Nên dùng tai nghe.
            </li>
            <li className="flex gap-2">
              <Clock className="mt-0.5 size-4 shrink-0 text-indigo" /> Hết {spec.minutes} phút bài tự nộp. Phần Nghe làm lần lượt; từ phần Đọc trở đi được quay lại sửa đáp án.
            </li>
            {sections.includes("writing") && (
              <li className="flex gap-2">
                <PenLine className="mt-0.5 size-4 shrink-0 text-indigo" /> Câu viết chữ: viết bằng ngón tay hoặc chuột theo đúng thứ tự nét, không có chữ mờ. Sai quá {WRITE_MAX_MISTAKES} nét
                tính là sai.
              </li>
            )}
            <li className="flex gap-2">
              <ListChecks className="mt-0.5 size-4 shrink-0 text-indigo" /> Mỗi phần tính trên 100 điểm, tổng {max}. Đạt từ {pass} điểm (60%).
            </li>
          </ul>

          {prev.attempts > 0 && (
            <p className="mt-5 text-sm text-ink-soft">
              Điểm cao nhất của bạn: <b className={(prev.best ?? 0) >= pass ? "text-jade" : "text-ink"}>{prev.best}/{max}</b> · {prev.attempts} lần thi
            </p>
          )}
          <Button size="xl" className="mt-8 w-full sm:w-auto" onClick={() => setPhase("exam")}>
            Bắt đầu làm bài <ArrowRight />
          </Button>
        </main>
      )}

      {phase === "exam" && <Exam key={attempt} level={level} items={items} onFinish={finish} />}

      {phase === "result" && finished && <Result level={level} finished={finished} saved={saved} saving={pending} error={error} onRetry={retry} />}
    </div>
  );
}

function SectionCard({ icon, title, parts }: { icon: React.ReactNode; title: string; parts: { id: string; instruction: string; count: number }[] }) {
  return (
    <div className="rounded-3xl border border-line bg-card p-5">
      <p className="flex items-center gap-2 font-extrabold">
        <span className="text-indigo">{icon}</span> {title}
      </p>
      <ol className="mt-3 space-y-1.5 text-sm text-ink-soft">
        {parts.map((p) => (
          <li key={p.id} className="flex justify-between gap-3">
            <span>{p.instruction}</span>
            <span className="shrink-0 font-semibold text-ink-faint tabular-nums">{p.count}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------------------------- Làm bài ---------------------------------- */

function Exam({ level, items, onFinish }: { level: ExamLevel; items: ExamItem[]; onFinish: (f: Finished) => void }) {
  const spec = EXAMS[level];
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  // Câu sắp xếp: thứ tự các mảnh đã chọn
  const [orders, setOrders] = useState<Record<string, string[]>>({});
  // Câu viết: đổi khoá để viết lại từ đầu
  const [writeKeys, setWriteKeys] = useState<Record<string, number>>({});
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [left, setLeft] = useState(spec.minutes * 60);
  const [confirming, setConfirming] = useState(false);
  const startRef = useRef(0);
  const doneRef = useRef(false);

  const item = items[index];
  const firstFree = items.findIndex((i) => i.section !== "listening");
  const firstOf = (s: ExamSection) => items.findIndex((i) => i.section === s);
  const free = item.section !== "listening";
  const part = spec.parts.find((p) => p.id === item.part)!;
  const sectionItems = items.filter((i) => i.section === item.section);
  const posInSection = sectionItems.indexOf(item) + 1;

  const setAnswer = useCallback((id: string, value: string | null) => {
    setAnswers((a) => {
      const next = { ...a };
      if (value === null) delete next[id];
      else next[id] = value;
      return next;
    });
  }, []);

  const submit = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onFinish({ items, answers, seconds: Math.round((Date.now() - startRef.current) / 1000) });
  }, [items, answers, onFinish]);

  // Giữ hàm nộp bài mới nhất cho đồng hồ
  const submitRef = useRef(submit);
  useEffect(() => {
    submitRef.current = submit;
  });

  // Đồng hồ đếm ngược: hết giờ thì tự nộp
  useEffect(() => {
    startRef.current = Date.now();
    const total = spec.minutes * 60;
    const t = setInterval(() => {
      const remain = Math.max(0, total - Math.floor((Date.now() - startRef.current) / 1000));
      setLeft(remain);
      if (remain === 0) {
        clearInterval(t);
        submitRef.current();
      }
    }, 1000);
    return () => clearInterval(t);
  }, [spec.minutes]);

  // Câu nghe: đếm lượt nghe trong ref (phát âm là việc phụ, không đặt trong hàm cập nhật state)
  const playsRef = useRef<Record<string, number>>({});
  const play = useCallback((it: ExamItem) => {
    const n = playsRef.current[it.id] ?? 0;
    if (!it.audio || n >= MAX_PLAYS) return;
    playsRef.current = { ...playsRef.current, [it.id]: n + 1 };
    setPlays(playsRef.current);
    void speak(it.audio, { rate: 0.85 });
  }, []);
  // Tự phát lần đầu khi sang câu nghe mới
  useEffect(() => {
    if (item.section !== "listening" || (playsRef.current[item.id] ?? 0) > 0) return;
    const t = setTimeout(() => play(item), 400);
    return () => clearTimeout(t);
  }, [item, play]);

  const answered = Object.keys(answers).length;
  const isLast = index === items.length - 1;
  const chosen = answers[item.id];

  const goNext = useCallback(() => {
    stopSpeaking();
    if (isLast) setConfirming(true);
    else setIndex((i) => i + 1);
  }, [isLast]);

  // Phím tắt: 1–4 chọn, Enter sang câu, ← quay lại (từ phần Đọc)
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (confirming) return;
      if (item.type === "choice" && /^[1-4]$/.test(e.key)) {
        const opt = item.options[Number(e.key) - 1];
        if (opt) setAnswer(item.id, opt.id);
      } else if (e.key === "Enter" && (chosen || free)) {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" && free && index > firstFree) setIndex((i) => i - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, chosen, free, index, firstFree, goNext, confirming, setAnswer]);

  const playsUsed = plays[item.id] ?? 0;
  const unanswered = items.length - answered;

  function arrangeTap(optionId: string) {
    const current = orders[item.id] ?? [];
    const next = current.includes(optionId) ? current.filter((x) => x !== optionId) : [...current, optionId];
    setOrders((o) => ({ ...o, [item.id]: next }));
    const complete = next.length === item.options.length;
    setAnswer(item.id, complete ? next.map((x) => item.options.find((o) => o.id === x)!.zh).join("") : null);
  }

  const banner =
    index === firstOf("reading")
      ? "Hết phần Nghe. Bắt đầu phần Đọc: từ đây bạn có thể quay lại sửa đáp án."
      : index === firstOf("writing")
        ? "Bắt đầu phần Viết. Bạn vẫn có thể quay lại phần Đọc."
        : null;

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/thi-thu" className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft hover:bg-paper-2 hover:text-ink" aria-label="Thoát (không lưu bài)">
            <X className="size-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">
              Phần {SECTION[item.section].name} · câu {posInSection}/{sectionItems.length}
            </p>
            <ProgressBar value={((index + 1) / items.length) * 100} tone="jade" className="mt-1 h-1.5" />
          </div>
          <span
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-sm font-bold tabular-nums",
              left <= 60 ? "bg-brand-soft text-brand" : left <= 300 ? "bg-gold-soft text-gold" : "bg-paper-2",
            )}
            aria-label={`Còn ${fmt(left)}`}
          >
            <Clock className="size-4" /> {fmt(left)}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pt-6 pb-32 sm:px-6 sm:pt-8">
        {banner && <p className="mb-4 rounded-2xl bg-indigo-soft px-4 py-2.5 text-sm font-semibold text-indigo">{banner}</p>}
        <motion.div key={item.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }} className="rounded-[2rem] border border-line bg-card p-5 shadow-card sm:p-7">
          <p className="text-xs font-bold tracking-wide text-ink-faint uppercase">
            Câu {index + 1} · {part.title}
          </p>
          <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">{part.instruction}</h2>

          {item.section === "listening" ? (
            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={() => play(item)}
                disabled={playsUsed >= MAX_PLAYS}
                className="grid size-20 shrink-0 place-items-center rounded-2xl bg-brand text-white shadow-[0_4px_0_var(--brand-strong)] transition active:translate-y-0.5 disabled:bg-paper-2 disabled:text-ink-faint disabled:shadow-none"
                aria-label="Nghe lại"
              >
                <Volume2 className="size-9" />
              </button>
              <p className="text-sm text-ink-soft">
                Đã nghe {playsUsed}/{MAX_PLAYS} lần.
                {playsUsed < MAX_PLAYS ? " Bấm loa để nghe lại." : " Hết lượt nghe."}
              </p>
            </div>
          ) : item.zh ? (
            <div className="mt-6 rounded-2xl bg-paper-2 px-4 py-4">
              <Hanzi className={cn("block leading-snug whitespace-pre-line", item.zh.length <= 3 ? "text-5xl" : "text-2xl sm:text-3xl")}>{item.zh}</Hanzi>
              {item.pinyin && <Pinyin text={item.pinyin} className="mt-1 block text-base whitespace-pre-line" />}
            </div>
          ) : null}

          {item.question && <p className="mt-5 font-bold">★ {item.question}</p>}

          {item.type === "choice" && (
            <div className={cn("mt-6 grid gap-3", item.options.some((o) => (o.zh && [...o.zh].length > 4) || (o.vi && o.vi.length > 60)) ? "" : "sm:grid-cols-2")}>
              {item.options.map((o, i) => (
                <OptionButton key={o.id} option={o} n={i + 1} selected={chosen === o.id} onSelect={() => setAnswer(item.id, o.id)} />
              ))}
            </div>
          )}

          {item.type === "write" && (
            <WriteTask
              key={`${item.id}-${writeKeys[item.id] ?? 0}`}
              item={item}
              answer={chosen}
              onDone={(mistakes) => setAnswer(item.id, mistakes <= WRITE_MAX_MISTAKES ? item.answerId : WRITE_FAILED)}
              onGiveUp={() => setAnswer(item.id, WRITE_FAILED)}
              onRestart={() => {
                setAnswer(item.id, null);
                setWriteKeys((k) => ({ ...k, [item.id]: (k[item.id] ?? 0) + 1 }));
              }}
            />
          )}

          {item.type === "arrange" && <ArrangeTask item={item} order={orders[item.id] ?? []} onTap={arrangeTap} />}
        </motion.div>

        {free && (
          <div className="mt-6 rounded-3xl border border-line bg-card p-4">
            <p className="mb-3 text-xs font-bold tracking-wide text-ink-faint uppercase">Phần Đọc{firstOf("writing") >= 0 ? " và Viết" : ""} · bấm số để chuyển câu</p>
            <div className="flex flex-wrap gap-1.5">
              {items.slice(firstFree).map((it, k) => {
                const idx = firstFree + k;
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => setIndex(idx)}
                    className={cn(
                      "grid size-9 place-items-center rounded-lg border text-sm font-bold tabular-nums",
                      idx === index ? "border-brand bg-brand text-white" : answers[it.id] ? "border-jade/40 bg-jade-soft text-jade" : "border-line text-ink-faint hover:border-line-strong",
                    )}
                    aria-label={`Câu ${idx + 1}${answers[it.id] ? ", đã trả lời" : ""}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
          {free && index > firstFree ? (
            <Button variant="secondary" size="lg" onClick={() => setIndex((i) => i - 1)} aria-label="Câu trước">
              <ArrowLeft />
            </Button>
          ) : null}
          <p className="flex-1 text-sm text-ink-faint">
            Đã làm {answered}/{items.length}
          </p>
          {free && !isLast && (
            <Button variant="secondary" size="lg" onClick={() => setConfirming(true)}>
              Nộp bài
            </Button>
          )}
          <Button size="lg" onClick={goNext} disabled={!chosen && !free} className="min-w-32">
            {isLast ? "Nộp bài" : item.section === "listening" && !chosen ? "Chọn đáp án" : "Câu tiếp"} {!isLast && <ArrowRight />}
          </Button>
        </div>
      </div>

      {confirming && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 px-4" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <div className="w-full max-w-sm rounded-3xl bg-card p-6 text-center shadow-xl">
            <p id="confirm-title" className="text-lg font-extrabold">
              Nộp bài?
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              {unanswered > 0 ? `Còn ${unanswered} câu chưa trả lời, các câu này tính là sai.` : "Bạn đã trả lời tất cả các câu."} Thời gian còn lại: {fmt(left)}.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Button variant="secondary" onClick={() => setConfirming(false)} autoFocus>
                Làm tiếp
              </Button>
              <Button onClick={submit}>Nộp bài</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Câu viết chữ: viết theo thứ tự nét, không chữ mờ, không gợi ý */
function WriteTask({
  item,
  answer,
  onDone,
  onGiveUp,
  onRestart,
}: {
  item: ExamItem;
  answer: string | undefined;
  onDone: (mistakes: number) => void;
  onGiveUp: () => void;
  onRestart: () => void;
}) {
  const gaveUp = answer === WRITE_FAILED;
  return (
    <div className="mt-6 flex flex-col items-center gap-4">
      <p className="text-sm text-ink-soft">
        Viết chữ đọc là <Pinyin text={item.writePinyin ?? ""} className="text-lg" /> vào ô dưới đây.
      </p>
      {answer === undefined ? (
        <HanziWriterBox char={item.answerId} size={220} exam onQuizComplete={onDone} />
      ) : (
        <div className="grid size-[220px] place-items-center rounded-2xl border-2 border-line bg-paper-2 px-6 text-center text-sm font-semibold text-ink-soft">
          {gaveUp ? "Bạn đã bỏ qua câu này." : "Đã viết xong. Bấm Viết lại nếu muốn làm lại."}
        </div>
      )}
      <div className="flex gap-2">
        <Button variant="secondary" size="sm" onClick={onRestart}>
          <RotateCcw /> Viết lại
        </Button>
        {answer === undefined && (
          <Button variant="secondary" size="sm" onClick={onGiveUp}>
            Không nhớ chữ này
          </Button>
        )}
      </div>
    </div>
  );
}

/** Câu sắp xếp: bấm lần lượt các mảnh để ghép thành câu */
function ArrangeTask({ item, order, onTap }: { item: ExamItem; order: string[]; onTap: (id: string) => void }) {
  const byId = new Map(item.options.map((o) => [o.id, o]));
  return (
    <div className="mt-6">
      <div className="flex min-h-16 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-line-strong bg-paper-2 p-3">
        {order.length === 0 && <span className="text-sm text-ink-faint">Bấm các mảnh bên dưới theo đúng thứ tự.</span>}
        {order.map((id) => (
          <button key={id} type="button" onClick={() => onTap(id)} className="rounded-xl border-2 border-brand bg-brand-soft px-3 py-1.5" aria-label={`Bỏ "${byId.get(id)?.zh}"`}>
            <Hanzi className="text-2xl">{byId.get(id)?.zh}</Hanzi>
          </button>
        ))}
        {order.length > 0 && (
          <button type="button" onClick={() => onTap(order[order.length - 1])} className="ml-auto grid size-9 place-items-center rounded-lg text-ink-faint hover:bg-card" aria-label="Bỏ mảnh cuối">
            <Undo2 className="size-4" />
          </button>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {item.options
          .filter((o) => !order.includes(o.id))
          .map((o) => (
            <button key={o.id} type="button" onClick={() => onTap(o.id)} className="rounded-xl border-2 border-line bg-card px-3 py-1.5 shadow-[0_3px_0_var(--line)] hover:border-line-strong">
              <Hanzi className="text-2xl">{o.zh}</Hanzi>
            </button>
          ))}
      </div>
    </div>
  );
}

function OptionButton({ option, n, selected, onSelect, state }: { option: ExamOption; n: number; selected: boolean; onSelect?: () => void; state?: "right" | "wrong" | "dim" }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      disabled={!onSelect}
      className={cn(
        "flex items-start gap-3 rounded-2xl border-2 bg-card px-4 py-3 text-left font-semibold transition-all",
        !state && (selected ? "border-brand bg-brand-soft shadow-[0_3px_0_var(--brand)]" : "border-line shadow-[0_3px_0_var(--line)] hover:border-line-strong"),
        state === "right" && "border-jade bg-jade-soft",
        state === "wrong" && "border-brand bg-brand-soft",
        state === "dim" && "border-line opacity-60",
      )}
    >
      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border border-line text-xs font-bold text-ink-faint">{String.fromCharCode(64 + n)}</span>
      {option.zh ? (
        <span className="min-w-0">
          <Hanzi className="block text-2xl leading-snug">{option.zh}</Hanzi>
          {option.pinyin && <Pinyin text={option.pinyin} className="block text-sm" />}
        </span>
      ) : (
        <span className="pt-0.5">{option.vi}</span>
      )}
    </button>
  );
}

/* ---------------------------------- Kết quả ---------------------------------- */

function Result({
  level,
  finished,
  saved,
  saving,
  error,
  onRetry,
}: {
  level: ExamLevel;
  finished: Finished;
  saved: { xp: number; best: number } | null;
  saving: boolean;
  error: string | null;
  onRetry: () => void;
}) {
  const max = maxScore(level);
  const pass = passScore(level);
  const parts = partResults(level, finished.items, finished.answers);
  const score = scoreExam(level, sectionCorrect(level, finished.items, finished.answers));
  const weak = [...parts].filter((p) => p.total > 0 && p.correct / p.total < 0.6).sort((a, b) => a.correct / a.total - b.correct / b.total);
  const mistakes = finished.items.filter((i) => !isCorrect(i, finished.answers));
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? mistakes : mistakes.slice(0, 8);
  const sections = sectionsOf(level);

  return (
    <main className="mx-auto max-w-2xl px-4 pt-6 pb-24 sm:px-6 sm:pt-10">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.3, rotate: -25, opacity: 0 }}
          animate={{ scale: 1, rotate: -8, opacity: 1 }}
          transition={{ type: "spring", stiffness: 240, damping: 13 }}
          className={cn("mx-auto grid size-36 place-items-center rounded-[2rem] border-4", score.passed ? "border-jade bg-jade-soft text-jade" : "border-gold bg-gold-soft text-gold")}
        >
          <Hanzi className="text-6xl leading-none font-bold">{score.passed ? "合格" : "加油"}</Hanzi>
        </motion.div>
        <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">{score.passed ? "Bạn đã đạt đề thi thử!" : "Chưa đạt, cố lên!"}</h1>
        <p className="mt-2 text-ink-soft">
          {score.passed
            ? `Với điểm này, nhiều khả năng bạn đỗ ${EXAMS[level].title.replace("Thi thử ", "")} thật.`
            : `Cần ${pass}/${max} điểm để đạt. Xem các phần còn yếu bên dưới.`}
        </p>
      </div>

      <div className={cn("mt-8 grid gap-3", sections.length === 3 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3")}>
        <ScoreTile label="Tổng" value={`${score.total}`} sub={`/${max}`} strong tone={score.passed ? "jade" : "gold"} />
        {sections.map((s) => (
          <ScoreTile key={s} label={SECTION[s].name} value={`${score[s] ?? 0}`} sub="/100" />
        ))}
      </div>
      <p className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-ink-soft">
        <span className="flex items-center gap-1">
          <Clock className="size-4" /> {fmt(finished.seconds)}
        </span>
        <span className="flex items-center gap-1">
          <Sparkles className="size-4 text-gold" /> {saved ? `+${saved.xp} XP` : saving ? "Đang lưu…" : "–"}
        </span>
        {saved && saved.best > score.total && <span>Cao nhất: {saved.best}</span>}
        {saved && saved.best === score.total && score.total > 0 && <span className="font-semibold text-jade">Điểm cao nhất của bạn!</span>}
      </p>

      <div className="mt-8 rounded-3xl border border-line bg-card p-5">
        <p className="text-sm font-extrabold">Kết quả từng phần</p>
        <ul className="mt-3 space-y-3">
          {parts.map((p) => (
            <PartRow key={p.part.id} p={p} />
          ))}
        </ul>
        {weak.length > 0 && (
          <div className="mt-5 rounded-2xl bg-paper-2 p-4 text-sm">
            <p className="font-bold">Nên ôn thêm</p>
            <ul className="mt-2 space-y-1.5">
              {weak.slice(0, 3).map((p) => {
                const link = practiceLink(p.part);
                return (
                  <li key={p.part.id}>
                    <span className="text-ink-soft">{p.part.title}:</span>{" "}
                    <Link href={link.href} className="font-semibold text-brand hover:underline">
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        {mistakes.some((m) => m.wordId) && <p className="mt-4 text-xs text-ink-faint">Các từ trả lời sai đã được đưa vào hàng Ôn tập.</p>}
      </div>

      {mistakes.length > 0 && (
        <div className="mt-6 rounded-3xl border border-line bg-card px-5 py-2">
          <p className="pt-3 text-sm font-extrabold">Đáp án các câu sai ({mistakes.length})</p>
          <ul>
            {shown.map((it) => (
              <MistakeRow key={it.id} item={it} chosen={finished.answers[it.id]} index={finished.items.indexOf(it) + 1} />
            ))}
          </ul>
          {mistakes.length > shown.length && (
            <button type="button" onClick={() => setShowAll(true)} className="w-full py-3 text-sm font-semibold text-brand hover:underline">
              Xem thêm {mistakes.length - shown.length} câu
            </button>
          )}
        </div>
      )}

      {error && <p className="mt-6 rounded-2xl bg-brand-soft px-4 py-3 text-sm font-semibold text-brand">{error}</p>}
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Button size="xl" onClick={onRetry} disabled={saving}>
          <RotateCcw /> Làm đề khác
        </Button>
        <LinkButton href="/thi-thu" size="xl" variant="secondary">
          Về trang Thi thử
        </LinkButton>
      </div>
    </main>
  );
}

function ScoreTile({ label, value, sub, strong, tone }: { label: string; value: string; sub: string; strong?: boolean; tone?: "jade" | "gold" }) {
  return (
    <div className={cn("rounded-3xl border bg-card p-4 text-center", strong ? (tone === "jade" ? "border-jade/40" : "border-gold/40") : "border-line")}>
      <p className="text-xs font-semibold text-ink-faint uppercase">{label}</p>
      <p className={cn("mt-1 text-3xl font-extrabold tabular-nums", strong && (tone === "jade" ? "text-jade" : "text-gold"))}>
        {value}
        <span className="text-base font-bold text-ink-faint">{sub}</span>
      </p>
    </div>
  );
}

function PartRow({ p }: { p: PartResult }) {
  const pct = p.total ? (p.correct / p.total) * 100 : 0;
  const { Icon } = SECTION[p.part.section];
  return (
    <li>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="flex items-center gap-2">
          <Icon className="size-4 text-indigo" />
          {p.part.instruction}
        </span>
        <span className="shrink-0 font-bold tabular-nums">
          {p.correct}/{p.total}
        </span>
      </div>
      <ProgressBar value={pct} tone={pct >= 80 ? "jade" : pct >= 60 ? "gold" : "brand"} className="mt-1.5 h-2" />
    </li>
  );
}

function MistakeRow({ item, chosen, index }: { item: ExamItem; chosen: string | undefined; index: number }) {
  const label = (o: ExamOption) => o.zh ?? o.vi;
  let right: string;
  let picked: string | undefined;
  if (item.type === "write") {
    right = `${item.answerId} (${item.writePinyin})`;
    picked = chosen === WRITE_FAILED ? "viết chưa đúng hoặc bỏ qua" : undefined;
  } else if (item.type === "arrange") {
    right = item.answerId;
    picked = chosen;
  } else {
    right = label(item.options.find((o) => o.id === item.answerId)!) ?? "";
    const o = item.options.find((x) => x.id === chosen);
    picked = o ? label(o) : undefined;
  }
  return (
    <li className="flex items-start gap-3 border-b border-line py-3 last:border-b-0">
      <SpeakButton text={speakable(item.reveal.zh)} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-ink-faint">Câu {index}</p>
        <Hanzi className="block text-xl whitespace-pre-line">{item.reveal.zh}</Hanzi>
        {item.reveal.pinyin && <Pinyin text={item.reveal.pinyin} className="block text-sm whitespace-pre-line" />}
        {item.reveal.vi && <p className="text-sm whitespace-pre-line text-ink-soft">{item.reveal.vi}</p>}
        <p className="mt-1 text-sm">
          <span className="text-jade">Đáp án: {right}</span>
          {picked ? <span className="text-brand"> · Bạn {item.type === "write" ? "" : "chọn: "}{picked}</span> : <span className="text-ink-faint"> · Bạn chưa trả lời</span>}
        </p>
      </div>
    </li>
  );
}
