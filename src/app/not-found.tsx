import { LinkButton } from "@/components/ui/button";
import { Hanzi } from "@/components/chinese/pinyin";

export default function NotFound() {
  return (
    <main className="paper-texture grid min-h-dvh place-items-center px-4 text-center">
      <div>
        <Hanzi className="text-[9rem] leading-none text-brand">迷路</Hanzi>
        <p className="mt-2 text-lg text-ink-soft">
          <b className="text-ink">mílù</b> · mê lộ · <i>lạc đường</i>
        </p>
        <h1 className="mt-6 text-3xl font-extrabold">Không tìm thấy trang này</h1>
        <p className="mt-2 text-ink-soft">Trang có thể đã được đổi địa chỉ. Cùng quay lại lộ trình nhé.</p>
        <div className="mt-8 flex justify-center gap-3">
          <LinkButton href="/hoc" size="lg">
            Về lộ trình
          </LinkButton>
          <LinkButton href="/" size="lg" variant="secondary">
            Trang chủ
          </LinkButton>
        </div>
      </div>
    </main>
  );
}
