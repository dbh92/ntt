import type { Metadata } from "next";
import {
  ArrowRight,
  AudioLines,
  BookA,
  BookOpen,
  CalendarCheck,
  Compass,
  Ear,
  Grid3x3,
  Layers,
  Lightbulb,
  PenLine,
  Smartphone,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { dailyGoals } from "@/config/site";
import { allLessons, allStories, units } from "@/content";
import { PageHeader } from "@/components/app/guest-prompt";
import { LinkButton } from "@/components/ui/button";
import { Card } from "@/components/ui/primitives";
import { Hanzi } from "@/components/chinese/pinyin";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Cách học hiệu quả",
  description:
    "Cách học tiếng Trung hiệu quả cho người Việt: bắt đầu từ đâu, mỗi ngày học gì, học một bài thế nào, ôn tập đúng cách và lịch học tham khảo HSK 1 – HSK 3.",
};

const TOC = [
  { id: "bat-dau", label: "Bắt đầu từ đâu" },
  { id: "moi-ngay", label: "Mỗi ngày học gì" },
  { id: "mot-bai", label: "Học một bài" },
  { id: "on-tap", label: "Ôn tập đúng cách" },
  { id: "cac-moc", label: "Các mốc" },
  { id: "nguoi-viet", label: "Lợi thế người Việt" },
  { id: "luyen-them", label: "Luyện thêm" },
  { id: "meo", label: "Mẹo dùng web" },
  { id: "lich-hoc", label: "Lịch học tham khảo" },
];

const LESSON_STEPS = [
  {
    n: "01",
    title: "Từ vựng",
    tips: [
      "Bấm loa nghe trước, rồi mới nhìn chữ.",
      "Nhìn âm Hán Việt để đoán nghĩa: 学生 = học sinh.",
      "Đọc to theo, bấm micro “Nói theo” để máy nghe thử (Chrome, Edge).",
    ],
  },
  {
    n: "02",
    title: "Hội thoại",
    tips: [
      "Lần 1: nghe cả bài, bật pinyin và bản dịch.",
      "Lần 2: tắt bản dịch. Lần 3: tắt cả pinyin.",
      "Đọc to từng câu, đóng vai A rồi vai B.",
    ],
  },
  {
    n: "03",
    title: "Ngữ pháp",
    tips: ["Đọc công thức tô màu và phần so với tiếng Việt.", "Tự đặt thêm một câu của chính bạn theo mẫu."],
  },
  {
    n: "04",
    title: "Chữ Hán",
    tips: ["Xem thứ tự nét chạy một lượt.", "Bấm Tập viết, tự viết bằng ngón tay hoặc chuột.", "Đọc câu chuyện ghi nhớ của chữ."],
  },
  {
    n: "05",
    title: "Luyện tập",
    tips: ["Làm hết rồi xem lại câu sai.", "Sai nhiều thì bấm “Làm lại bài luyện tập” trước khi sang bài mới."],
  },
];

const GRADE_TIPS = [
  { label: "Quên", cls: "bg-brand-soft text-brand", body: "Không nhớ ra, hoặc nhớ sai. Thẻ sẽ quay lại ngay trong buổi." },
  { label: "Khó", cls: "bg-gold-soft text-gold", body: "Nhớ ra nhưng phải nghĩ lâu. Lần ôn sau đến sớm hơn." },
  { label: "Nhớ", cls: "bg-jade-soft text-jade", body: "Nhớ đúng sau một chút. Lựa chọn bình thường nhất." },
  { label: "Dễ", cls: "bg-indigo-soft text-indigo", body: "Nhìn là biết ngay. Thẻ được giãn ra khá xa." },
];

const TOOLS: { href: string; icon: ComponentType<{ className?: string }>; title: string; body: string; cls: string }[] = [
  { href: "/luyen-thanh", icon: AudioLines, title: "Luyện thanh", body: "Nghe rồi đoán thanh. Tai quen thanh điệu thì nói mới chuẩn.", cls: "bg-brand-soft text-brand" },
  { href: "/nghe-chep", icon: Ear, title: "Nghe chép", body: "Nghe câu trong các bài đã học rồi gõ lại pinyin.", cls: "bg-indigo-soft text-indigo" },
  { href: "/luyen-viet", icon: PenLine, title: "Luyện viết", body: "Viết lại các chữ đã học theo đúng thứ tự nét.", cls: "bg-jade-soft text-jade" },
  { href: "/luyen-tap", icon: Zap, title: "Luyện tập nhanh", body: "Vài phút trắc nghiệm trộn từ các bài đã học.", cls: "bg-gold-soft text-gold" },
  { href: "/tu-vung", icon: BookA, title: "Sổ từ vựng", body: "Tra mọi từ của khoá bằng chữ Hán, pinyin, Hán Việt hay nghĩa.", cls: "bg-indigo-soft text-indigo" },
  { href: "/pinyin", icon: Grid3x3, title: "Bảng pinyin", body: "Bấm vào âm bất kỳ để nghe cả 4 thanh.", cls: "bg-brand-soft text-brand" },
];

/** Số buổi cho 1 bài (học + ôn): bài HSK 3 dày gấp rưỡi (20–28 từ mới, nhiều ngữ pháp hơn) nên cần 3 buổi */
const SESSIONS_PER_LESSON = { "HSK 1": 2, "HSK 2": 2, "HSK 3": 3 } as const;

/** Lịch tham khảo: 5 buổi/tuần, mỗi buổi ~20 phút */
function weeks(lessons: number, sessionsPerLesson: number) {
  const w = Math.ceil((lessons * sessionsPerLesson) / 5);
  return `${w}–${w + 2} tuần`;
}

export default function HowToLearnPage() {
  const levels = (["HSK 1", "HSK 2", "HSK 3"] as const).map((level) => ({
    level,
    lessons: units.filter((u) => u.level === level).reduce((n, u) => n + u.lessons.length, 0),
    words: units.filter((u) => u.level === level).reduce((n, u) => n + u.lessons.reduce((m, l) => m + (l.kind === "hsk" ? l.words.length : 0), 0), 0),
  }));
  const pinyinLessons = units.find((u) => u.id === "pinyin")?.lessons.length ?? 0;

  return (
    <>
      <PageHeader
        eyebrow="Cách học"
        title="Học tiếng Trung hiệu quả với Nghiện Tiếng Trung"
        desc="Mỗi ngày 15–20 phút, đúng thứ tự, đều đặn. Trang này chỉ bạn bắt đầu từ đâu, mỗi ngày học gì và dùng công cụ nào vào lúc nào."
      />

      <nav aria-label="Mục lục" className="-mt-2 mb-10 flex flex-wrap gap-2">
        {TOC.map((t, i) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            className="rounded-full border border-line bg-card px-3 py-1.5 text-sm font-semibold text-ink-soft hover:border-line-strong hover:text-ink"
          >
            {i + 1}. {t.label}
          </a>
        ))}
      </nav>

      <div className="space-y-16">
        <Section id="bat-dau" icon={Compass} title="Bắt đầu từ đâu">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-6">
              <p className="font-extrabold">Mới học tiếng Trung lần đầu</p>
              <p className="mt-1 text-ink-soft">
                Học khoá Pinyin trước ({pinyinLessons} bài, miễn phí). Phát âm và thanh điệu đúng từ đầu thì về sau nghe, nói đều dễ hơn.
              </p>
              <LinkButton href="/hoc/pinyin-thanh-dieu" className="mt-4">
                Học Pinyin 1 <ArrowRight />
              </LinkButton>
            </Card>
            <Card className="p-6">
              <p className="font-extrabold">Đã biết tiếng Trung</p>
              <p className="mt-1 text-ink-soft">
                Làm bài kiểm tra đầu vào khoảng 5 phút. App gợi ý bài nên bắt đầu và bỏ qua những bài bạn đã biết.
              </p>
              <LinkButton href="/kiem-tra-dau-vao" variant="secondary" className="mt-4">
                Kiểm tra trình độ <ArrowRight />
              </LinkButton>
            </Card>
          </div>
        </Section>

        <Section id="moi-ngay" icon={CalendarCheck} title="Mỗi ngày học gì">
          <ol className="grid gap-4 md:grid-cols-3">
            <Step n={1} title="Ôn thẻ đến hạn" href="/on-tap" cta="Mở Ôn tập">
              Làm trước tiên, thường chỉ vài phút. Đây là phần giúp từ đã học không bị quên.
            </Step>
            <Step n={2} title="Học một bài mới" href="/hoc" cta="Mở Lộ trình">
              Khoảng 15 phút cho 5 phần. Bận quá thì học dở cũng được, lần sau app mở lại đúng chỗ.
            </Step>
            <Step n={3} title="Còn thời gian thì luyện thêm" href="#luyen-them" cta="Xem công cụ">
              Đọc truyện của chặng, nghe chép, luyện thanh hoặc luyện viết.
            </Step>
          </ol>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Tip>
              <b>Ít mà đều thắng nhiều mà thưa.</b> 15 phút mỗi ngày nhớ lâu hơn hẳn 2 tiếng dồn vào cuối tuần. Ngày nào thật bận thì chỉ ôn thẻ, không cần học bài mới.
            </Tip>
            <Tip>
              <b>Chọn mục tiêu ngày</b> trong{" "}
              <Link href="/tai-khoan" className="font-semibold text-brand hover:underline">
                Tài khoản
              </Link>
              : {dailyGoals.map((g) => `${g.label} (${g.desc})`).join(", ")}. Đạt mục tiêu mỗi ngày để giữ chuỗi ngày học, và bật email nhắc khi sắp mất chuỗi.
            </Tip>
          </div>
        </Section>

        <Section id="mot-bai" icon={BookOpen} title="Học một bài: 5 phần, khoảng 15 phút">
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {LESSON_STEPS.map((s) => (
              <li key={s.n} className="rounded-2xl border border-line bg-card p-4">
                <span className="font-kai text-3xl font-bold text-brand/30">{s.n}</span>
                <p className="mt-1 font-extrabold">{s.title}</p>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-soft">
                  {s.tips.map((t) => (
                    <li key={t} className="flex gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-line-strong" />
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <Tip className="mt-5">
            <b>Đọc to là bắt buộc.</b> Nhìn và nghe giúp hiểu, nhưng phải tự nói ra miệng thì mới nói được. Cứ đọc to theo loa, kể cả khi chỉ có một mình.
          </Tip>
        </Section>

        <Section id="on-tap" icon={Layers} title="Ôn tập đúng cách">
          <p className="max-w-3xl text-ink-soft">
            Học xong một bài, các từ của bài tự vào mục Ôn tập. App dùng thuật toán FSRS (cũng dùng trong Anki) để hẹn ngày ôn từng từ, ngay trước lúc bạn sắp quên. Bạn chỉ cần mở Ôn tập mỗi ngày và chấm thật lòng:
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {GRADE_TIPS.map((g) => (
              <div key={g.label} className="rounded-2xl border border-line bg-card p-4">
                <span className={cn("rounded-lg px-2.5 py-1 text-sm font-extrabold", g.cls)}>{g.label}</span>
                <p className="mt-3 text-sm text-ink-soft">{g.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Tip>
              <b>Đừng chấm “Nhớ” cho đẹp.</b> Chấm dễ quá thì app giãn lịch ôn quá xa và bạn sẽ quên thật. Chấm “Quên” không bị trừ gì cả.
            </Tip>
            <Tip>
              <b>Dùng phím 1–4</b> trên máy tính để chấm nhanh. Bỏ ôn vài ngày thì thẻ dồn lại: cứ ôn dần, không cần làm hết trong một buổi.
            </Tip>
          </div>
        </Section>

        <Section id="cac-moc" icon={Trophy} title="Các mốc trên lộ trình">
          <div className="grid gap-4 md:grid-cols-3">
            <Milestone icon={BookOpen} cls="bg-indigo-soft text-indigo" title="Truyện đọc sau mỗi chặng" href="/truyen" cta="Xem truyện">
              {allStories.length} truyện ngắn, chỉ dùng từ đã học. Bấm vào từ để xem nghĩa. Đọc được trọn một truyện là dấu hiệu bạn đã thật sự nắm chặng đó.
            </Milestone>
            <Milestone icon={Trophy} cls="bg-gold-soft text-gold" title="Kiểm tra cuối chặng" href="/hoc" cta="Mở Lộ trình">
              20 câu ôn cả chặng, đạt thì nhận huy hiệu. Chưa đạt thì ôn lại các bài của chặng rồi làm lại.
            </Milestone>
            <Milestone icon={Sparkles} cls="bg-jade-soft text-jade" title="Thi thử khi xong một cấp" href="/thi-thu" cta="Xem đề thi">
              Đề theo dạng HSK 3.0, có Nghe, Đọc và Viết. Xem điểm từng phần để biết kỹ năng nào cần luyện thêm.
            </Milestone>
          </div>
        </Section>

        <Section id="nguoi-viet" icon={Lightbulb} title="Lợi thế của người Việt">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-6">
              <p className="font-extrabold">Đoán nghĩa nhờ âm Hán Việt</p>
              <p className="mt-1 text-ink-soft">Rất nhiều từ tiếng Trung đọc gần giống từ Hán Việt bạn đã biết. Mỗi từ trong app đều có âm Hán Việt: hãy nhìn nó trước khi nhìn nghĩa.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  ["学生", "học sinh"],
                  ["国家", "quốc gia"],
                  ["电话", "điện thoại"],
                  ["大学", "đại học"],
                ].map(([zh, hv]) => (
                  <span key={zh} className="rounded-xl bg-paper-2 px-3 py-1.5">
                    <Hanzi className="text-lg">{zh}</Hanzi> <span className="text-sm text-ink-soft">{hv}</span>
                  </span>
                ))}
              </div>
            </Card>
            <Card className="p-6">
              <p className="font-extrabold">Nhớ thanh điệu bằng dấu tiếng Việt</p>
              <p className="mt-1 text-ink-soft">
                Thanh 1 cao và đều như thanh ngang nhưng cao hơn hẳn, thanh 2 gần dấu sắc, thanh 3 gần dấu hỏi, thanh 4 gần dấu huyền nhưng rơi mạnh và dứt khoát. Luyện tai vài phút mỗi ngày ở{" "}
                <Link href="/luyen-thanh" className="font-semibold text-brand hover:underline">
                  Luyện thanh
                </Link>
                .
              </p>
            </Card>
          </div>
        </Section>

        <Section id="luyen-them" icon={Zap} title="Luyện thêm khi muốn">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((t) => (
              <Link key={t.href} href={t.href} className="group flex gap-4 rounded-2xl border border-line bg-card p-4 transition hover:-translate-y-0.5 hover:shadow-card">
                <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", t.cls)}>
                  <t.icon className="size-5" />
                </span>
                <span>
                  <span className="flex items-center gap-1 font-extrabold">
                    {t.title} <ArrowRight className="size-4 opacity-0 transition group-hover:opacity-100" />
                  </span>
                  <span className="mt-0.5 block text-sm text-ink-soft">{t.body}</span>
                </span>
              </Link>
            ))}
          </div>
        </Section>

        <Section id="meo" icon={Smartphone} title="Mẹo dùng web">
          <div className="grid gap-3 md:grid-cols-2">
            <Tip>
              <b>Cài lên điện thoại như một app.</b> iPhone: mở bằng Safari, bấm nút Chia sẻ → “Thêm vào MH chính”. Android: mở bằng Chrome, bấm menu ⋮ → “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”.
            </Tip>
            <Tip>
              <b>Học khi không có mạng.</b> Ở trang Lộ trình, dùng thẻ “Học offline” để tải trước các bài đã mở khoá. Kết quả học lúc mất mạng được lưu lại và tự gửi lên khi có mạng.
            </Tip>
            <Tip>
              <b>Giọng đọc tiếng Trung.</b> App dùng giọng đọc có sẵn trên máy. Nên dùng Chrome hoặc Edge. Máy chưa có giọng tiếng Trung thì app sẽ báo và chỉ cách cài.
            </Tip>
            <Tip>
              <b>Đeo tai nghe khi luyện nói.</b> Micro sẽ nghe rõ giọng bạn hơn, và không thu lại tiếng loa.
            </Tip>
          </div>
        </Section>

        <Section id="lich-hoc" icon={CalendarCheck} title="Lịch học tham khảo">
          <p className="max-w-3xl text-ink-soft">
            Tính với 5 buổi mỗi tuần, mỗi buổi khoảng 20 phút. HSK 1 và HSK 2: 2 buổi xong một bài (một buổi học, một buổi ôn và luyện thêm). HSK 3: 3 buổi một bài, vì mỗi bài nhiều từ mới và ngữ pháp hơn. Đây chỉ là ước lượng: mỗi người một nhịp, đều đặn quan trọng hơn nhanh.
          </p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead className="border-b border-line text-ink-faint">
                <tr>
                  <th className="px-4 py-3 font-bold">Cấp</th>
                  <th className="px-4 py-3 font-bold">Số bài</th>
                  <th className="px-4 py-3 font-bold">Từ vựng</th>
                  <th className="px-4 py-3 font-bold">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                <tr>
                  <td className="px-4 py-3 font-extrabold">Pinyin</td>
                  <td className="px-4 py-3">{pinyinLessons} bài</td>
                  <td className="px-4 py-3 text-ink-soft">phát âm, thanh điệu</td>
                  <td className="px-4 py-3">1–2 tuần</td>
                </tr>
                {levels.map((l) => (
                  <tr key={l.level}>
                    <td className="px-4 py-3 font-extrabold">{l.level}</td>
                    <td className="px-4 py-3">{l.lessons} bài</td>
                    <td className="px-4 py-3">{l.words} từ</td>
                    <td className="px-4 py-3">{weeks(l.lessons, SESSIONS_PER_LESSON[l.level])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Card className="flex flex-wrap items-center gap-4 p-6 sm:p-8">
          <div className="min-w-0 flex-1">
            <p className="text-xl font-extrabold">Sẵn sàng chưa?</p>
            <p className="text-ink-soft">
              {allLessons.length} bài đang chờ. Bắt đầu bằng bài tiếp theo trên Lộ trình, hôm nay chỉ cần 15 phút.
            </p>
          </div>
          <LinkButton href="/hoc" size="lg">
            Mở Lộ trình <ArrowRight />
          </LinkButton>
        </Card>
      </div>
    </>
  );
}

function Section({ id, icon: Icon, title, children }: { id: string; icon: ComponentType<{ className?: string }>; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="mb-5 flex items-center gap-3 text-2xl font-extrabold tracking-tight">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
          <Icon className="size-5" />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Step({ n, title, href, cta, children }: { n: number; title: string; href: string; cta: string; children: ReactNode }) {
  return (
    <li className="flex flex-col rounded-2xl border border-line bg-card p-5">
      <span className="grid size-8 place-items-center rounded-full bg-brand text-sm font-extrabold text-white">{n}</span>
      <p className="mt-3 font-extrabold">{title}</p>
      <p className="mt-1 flex-1 text-sm text-ink-soft">{children}</p>
      <Link href={href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
        {cta} <ArrowRight className="size-4" />
      </Link>
    </li>
  );
}

function Milestone({
  icon: Icon,
  cls,
  title,
  href,
  cta,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  cls: string;
  title: string;
  href: string;
  cta: string;
  children: ReactNode;
}) {
  return (
    <Card className="flex flex-col p-6">
      <span className={cn("grid size-11 place-items-center rounded-xl", cls)}>
        <Icon className="size-5" />
      </span>
      <p className="mt-3 font-extrabold">{title}</p>
      <p className="mt-1 flex-1 text-sm text-ink-soft">{children}</p>
      <Link href={href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
        {cta} <ArrowRight className="size-4" />
      </Link>
    </Card>
  );
}

function Tip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex gap-3 rounded-2xl bg-paper-2 p-4 text-sm leading-relaxed", className)}>
      <Lightbulb className="mt-0.5 size-4 shrink-0 text-gold" />
      <p>{children}</p>
    </div>
  );
}
