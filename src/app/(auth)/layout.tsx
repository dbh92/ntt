import { Logo, Seal } from "@/components/logo";
import { Hanzi } from "@/components/chinese/pinyin";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-ink p-12 text-paper lg:flex lg:flex-col">
        <Hanzi className="pointer-events-none absolute -right-24 -bottom-24 text-[34rem] leading-none text-brand opacity-25 select-none">学</Hanzi>
        <div className="flex items-center gap-2.5">
          <Seal size={40} />
          <span className="text-lg font-extrabold">Nghiện Tiếng Trung</span>
        </div>
        <div className="relative mt-auto max-w-md">
          <p className="font-kai text-4xl leading-snug">千里之行，始于足下。</p>
          <p className="mt-2 text-lg text-gold">Qiān lǐ zhī xíng, shǐ yú zú xià.</p>
          <p className="mt-4 text-lg opacity-75">&ldquo;Hành trình ngàn dặm bắt đầu từ một bước chân.&rdquo; Hán Việt: <i>thiên lý chi hành, thủy ư túc hạ</i>.</p>
        </div>
      </aside>
      <main className="paper-texture flex flex-col px-4 py-6 sm:px-10">
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">{children}</div>
      </main>
    </div>
  );
}
