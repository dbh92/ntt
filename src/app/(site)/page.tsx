import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  Flame,
  Grid3x3,
  Lock,
  MessagesSquare,
  Mic,
  PenLine,
  Sparkles,
  AudioLines,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { FREE_HSK_LESSONS, isFreeLesson, lessonLabel, totalWords, units } from "@/content";
import chart from "@/content/generated/pinyin-chart.json";
import { site } from "@/config/site";
import { getCurrentUser } from "@/server/data";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { Hanzi } from "@/components/chinese/pinyin";
import { HeroDemo } from "@/components/marketing/hero-demo";
import { ToneExplorer, type ToneChars } from "@/components/lesson/pinyin-blocks";
import { PlanCards } from "@/components/billing/plan-cards";

export const metadata: Metadata = {
  title: { absolute: `${site.name} – ${site.tagline}` },
  description: site.description,
};

const HAN_VIET = [
  { zh: "学生", hv: "học sinh" },
  { zh: "老师", hv: "lão sư" },
  { zh: "大学", hv: "đại học" },
  { zh: "中国", hv: "Trung Quốc" },
  { zh: "家庭", hv: "gia đình" },
  { zh: "国家", hv: "quốc gia" },
  { zh: "时间", hv: "thời gian" },
  { zh: "朋友", hv: "bằng hữu" },
];

const FEATURES = [
  {
    icon: BookOpen,
    title: "Âm Hán Việt cho mọi từ",
    body: "Mỗi chữ đều có âm Hán Việt. Từ bạn đã biết sẵn như 学生 học sinh, 国家 quốc gia sẽ nhớ nhanh gấp nhiều lần.",
    cls: "bg-brand-soft text-brand",
  },
  {
    icon: Sparkles,
    title: "Thanh điệu so với dấu tiếng Việt",
    body: "Thanh 2 gần dấu sắc, thanh 3 gần dấu hỏi, thanh 4 gần dấu huyền. Có đồ thị cao độ cho từng thanh, nhìn là hiểu.",
    cls: "bg-gold-soft text-gold",
  },
  {
    icon: MessagesSquare,
    title: "Hội thoại tình huống thật",
    body: "Chào hỏi, mua sắm, hỏi đường, gọi món. Nghe cả đoạn, bật tắt pinyin và bản dịch tuỳ ý.",
    cls: "bg-indigo-soft text-indigo",
  },
  {
    icon: PenLine,
    title: "Luyện viết từng nét",
    body: "Xem hoạt hình thứ tự nét, rồi tự viết bằng tay. Mỗi chữ có câu chuyện ghi nhớ và cấu tạo bộ thủ.",
    cls: "bg-jade-soft text-jade",
  },
  {
    icon: Brain,
    title: "Ôn tập thông minh FSRS",
    body: "Thuật toán ôn tập hiện đại (cũng được dùng trong Anki) nhắc bạn đúng lúc sắp quên. Mỗi ngày chỉ vài phút.",
    cls: "bg-brand-soft text-brand",
  },
  {
    icon: Mic,
    title: "Nói theo & chấm phát âm",
    body: "Bấm micro và đọc theo. Trình duyệt nhận diện giọng nói tiếng Trung và cho bạn biết đã nói đúng chưa (Chrome, Edge).",
    cls: "bg-gold-soft text-gold",
  },
];

const STEPS = [
  { n: "01", title: "Từ vựng", body: "Thẻ từ lớn, nghe, Hán Việt, ví dụ" },
  { n: "02", title: "Hội thoại", body: "Tình huống thực tế, nghe cả đoạn" },
  { n: "03", title: "Ngữ pháp", body: "Công thức tô màu, so với tiếng Việt" },
  { n: "04", title: "Chữ Hán", body: "Thứ tự nét, câu chuyện ghi nhớ" },
  { n: "05", title: "Luyện tập", body: "Trắc nghiệm, nghe, xếp câu, chấm điểm" },
];

const FAQ = [
  {
    q: "Tôi chưa biết gì về tiếng Trung, có học được không?",
    a: "Được. Lộ trình bắt đầu từ khoá Pinyin (phát âm) rồi mới vào HSK 1. Mọi giải thích đều bằng tiếng Việt, so sánh với cách phát âm và ngữ pháp tiếng Việt.",
  },
  {
    q: "Gói miễn phí học được những gì?",
    a: `Toàn bộ khoá Pinyin, bảng pinyin tương tác và ${FREE_HSK_LESSONS} bài HSK 1 đầu tiên với đầy đủ các phần: từ vựng, hội thoại, ngữ pháp, chữ Hán và luyện tập. Không cần thẻ ngân hàng.`,
  },
  {
    q: "Thanh toán như thế nào?",
    a: "Bạn chuyển khoản ngân hàng bằng mã QR với nội dung là mã đơn riêng của bạn. Premium được kích hoạt ngay khi chúng tôi xác nhận, thường trong vòng vài giờ.",
  },
  {
    q: "Học xong HSK 1 thì sao?",
    a: "Bạn sẽ có 300 từ theo chuẩn HSK 3.0 mới (15 bài, khớp giáo trình 新HSK教程), giao tiếp được các tình huống cơ bản và đủ sức thi HSK 1. Sau đó học tiếp HSK 2 (15 bài, thêm gần 200 từ) ngay trên cùng lộ trình: đi lại, mua sắm, sở thích, so sánh, sức khoẻ, ăn Tết. Tiếp theo là HSK 3 (18 bài, thêm hơn 400 từ): du lịch, đi làm, du học, ăn Tết ở Trung Quốc. Gói Premium mở cả HSK 1, HSK 2 và HSK 3, gói trọn đời bao gồm luôn các bài mới khi ra mắt.",
  },
  {
    q: "Có ứng dụng điện thoại không?",
    a: "Trang web được thiết kế cho điện thoại trước tiên. Bạn có thể thêm vào màn hình chính để mở như một ứng dụng.",
  },
];

export default function HomePage() {
  const hskCount = units.slice(1).reduce((n, u) => n + u.lessons.length, 0);
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <Hanzi className="pointer-events-none absolute -top-16 -right-20 text-[28rem] leading-none text-brand opacity-[0.035] select-none">中</Hanzi>
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-12 pb-20 sm:px-6 md:pt-20 lg:grid-cols-[1.1fr_1fr]">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3.5 py-1.5 text-sm font-bold text-brand">
              <span className="size-1.5 rounded-full bg-brand" /> Thiết kế riêng cho người Việt
            </p>
            <h1 className="mt-5 text-4xl leading-[1.1] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Học tiếng Trung sơ cấp <span className="relative whitespace-nowrap text-brand">dễ như tiếng Việt</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-pretty text-ink-soft">
              Tận dụng <b className="text-ink">âm Hán Việt</b> bạn đã biết, hiểu thanh điệu qua <b className="text-ink">dấu tiếng Việt</b>, luyện viết từng nét và ôn tập thông minh. Từ con số 0 đến HSK 3.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Suspense
                fallback={
                  <LinkButton href="/hoc" size="xl">
                    Học thử miễn phí <ArrowRight />
                  </LinkButton>
                }
              >
                <HeroCta />
              </Suspense>
              <LinkButton href="#lo-trinh" size="xl" variant="secondary">
                Xem lộ trình
              </LinkButton>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink-soft">
              {["Không cần thẻ ngân hàng", `${hskCount} bài HSK · ${totalWords} từ`, "Học ngay trên trình duyệt"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="size-4 text-jade" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
          </div>
          <HeroDemo />
        </div>
      </section>

      {/* LỢI THẾ HÁN VIỆT */}
      <section className="border-y border-line bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-sm font-bold tracking-wide text-gold uppercase">Lợi thế chỉ người Việt có</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">Bạn đã biết hàng nghìn từ tiếng Trung mà không hề hay biết</h2>
            <p className="mt-4 text-lg opacity-75">
              Rất nhiều từ tiếng Việt có gốc Hán. Khi biết âm Hán Việt của một chữ, bạn đoán được nghĩa của hàng chục từ khác. Các app quốc tế không dạy điều này. Chúng tôi dạy cho mọi từ.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {HAN_VIET.map((x, i) => (
              <div
                key={x.zh}
                className={cn("rounded-2xl border border-white/10 bg-white/5 p-4 text-center", i % 2 === 1 && "sm:translate-y-4")}
              >
                <Hanzi className="text-4xl text-paper">{x.zh}</Hanzi>
                <p className="mt-2 text-sm font-bold text-gold">{x.hv}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THANH ĐIỆU */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-wide text-brand uppercase">Thử ngay · bấm để nghe</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">4 thanh điệu, giải thích bằng dấu tiếng Việt</h2>
          <p className="mt-3 text-lg text-ink-soft">Người Việt có lợi thế lớn vì tiếng Việt cũng có thanh. Chỉ cần nối đúng thanh Trung với dấu Việt.</p>
        </div>
        <div className="mt-10">
          <ToneExplorer syllable="ma" chars={(chart as unknown as ToneChars).ma} />
        </div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
          <Link href="/luyen-thanh" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
            <AudioLines className="size-4" /> Thử luyện tai: nghe rồi đoán thanh
          </Link>
          <Link href="/pinyin" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
            <Grid3x3 className="size-4" /> Mở bảng pinyin tương tác đầy đủ 400+ âm tiết
          </Link>
        </p>
      </section>

      {/* TÍNH NĂNG */}
      <section className="bg-card/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wide text-brand uppercase">Phương pháp</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Nội dung độc quyền, viết riêng cho người Việt</h2>
            <p className="mt-3 text-lg text-ink-soft">
              48 bài theo chuẩn HSK 3.0, 9 truyện đọc và đề thi thử dạng mới, đều do Nghiện Tiếng Trung tự biên soạn, có âm Hán Việt cho mọi từ.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-3xl border border-line bg-card p-6 shadow-card transition hover:-translate-y-1 hover:shadow-pop">
                <span className={cn("grid size-12 place-items-center rounded-2xl", f.cls)}>
                  <f.icon className="size-6" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{f.title}</h3>
                <p className="mt-2 text-ink-soft">{f.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-[2rem] border border-line bg-paper p-6 sm:p-8">
            <p className="text-center text-sm font-bold tracking-wide text-ink-faint uppercase">Mỗi bài học ~15 phút gồm 5 phần</p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-5">
              {STEPS.map((s, i) => (
                <li key={s.n} className="relative rounded-2xl border border-line bg-card p-4">
                  <span className="font-kai text-3xl font-bold text-brand/30">{s.n}</span>
                  <p className="mt-1 font-extrabold">{s.title}</p>
                  <p className="mt-1 text-sm text-ink-soft">{s.body}</p>
                  {i < STEPS.length - 1 && <ArrowRight className="absolute top-1/2 -right-3 z-10 hidden size-5 -translate-y-1/2 text-line-strong sm:block" />}
                </li>
              ))}
            </ol>
            <p className="mt-6 text-center">
              <Link href="/cach-hoc" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
                Xem cách học hiệu quả mỗi ngày <ArrowRight className="size-4" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* LỘ TRÌNH */}
      <section id="lo-trinh" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wide text-brand uppercase">Lộ trình</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Từ phát âm đầu tiên đến HSK 3</h2>
          </div>
          <LinkButton href="/hoc" variant="secondary">
            Mở bản đồ lộ trình <ArrowRight />
          </LinkButton>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {units.map((u) => (
            <div key={u.id} className="rounded-3xl border border-line bg-card p-5 shadow-card">
              <p className="text-xs font-bold tracking-widest text-brand uppercase">{u.level}</p>
              <p className="font-extrabold">{u.title}</p>
              <p className="text-sm text-ink-soft">{u.subtitle}</p>
              <ul className="mt-4 space-y-1.5">
                {u.lessons.map((l) => {
                  const free = isFreeLesson(l);
                  return (
                    <li key={l.slug}>
                      <Link href={`/hoc/${l.slug}`} className="flex items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-paper-2">
                        <Hanzi className="w-8 text-center text-2xl text-brand">{l.icon}</Hanzi>
                        <span className="min-w-0 flex-1 truncate text-sm">
                          <span className="font-bold">{lessonLabel(l)}</span> · {l.title}
                        </span>
                        {free ? (
                          <span className="rounded-full bg-jade-soft px-2 py-0.5 text-xs font-bold text-jade">Miễn phí</span>
                        ) : (
                          <Lock className="size-3.5 text-ink-faint" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* BẢNG GIÁ */}
      <section className="bg-card/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-wide text-brand uppercase">Bảng giá</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Bắt đầu miễn phí. Nâng cấp khi bạn sẵn sàng.</h2>
            <p className="mt-3 text-lg text-ink-soft">Rẻ hơn một buổi học trung tâm, học được cả năm.</p>
          </div>
          <div className="mt-12">
            <Suspense fallback={<PlanCards loggedIn={false} />}>
              <Pricing />
            </Suspense>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">Câu hỏi thường gặp</h2>
        <div className="mt-10 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-card px-5 py-4 open:shadow-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {f.q}
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-paper-2 text-lg transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA cuối */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-brand px-6 py-14 text-center text-white sm:px-12">
          <Hanzi className="pointer-events-none absolute -bottom-20 -left-8 text-[16rem] leading-none opacity-10">学</Hanzi>
          <Hanzi className="pointer-events-none absolute -top-16 -right-6 text-[14rem] leading-none opacity-10">习</Hanzi>
          <Flame className="mx-auto size-10 fill-white/20" />
          <h2 className="relative mt-4 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">15 phút mỗi ngày. Bắt đầu từ hôm nay.</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-lg opacity-85">Bài học đầu tiên chỉ mất vài phút. Không cần đăng ký để học thử.</p>
          <LinkButton href="/hoc/pinyin-thanh-dieu" size="xl" variant="secondary" className="relative mt-8 border-0 text-brand">
            Học bài đầu tiên <ArrowRight />
          </LinkButton>
        </div>
      </section>
    </main>
  );
}

async function HeroCta() {
  const me = await getCurrentUser();
  return (
    <LinkButton href={me ? "/hoc" : "/hoc/pinyin-thanh-dieu"} size="xl">
      {me ? "Tiếp tục học" : "Học thử miễn phí"} <ArrowRight />
    </LinkButton>
  );
}

async function Pricing() {
  const me = await getCurrentUser();
  return <PlanCards loggedIn={!!me} />;
}
