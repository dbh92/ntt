import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { site } from "@/config/site";
import { getCurrentUser } from "@/server/data";
import { LinkButton } from "@/components/ui/button";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="paper-texture min-h-dvh">
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 text-sm font-semibold text-ink-soft md:flex">
            <Link href="/hoc" className="rounded-lg px-3 py-2 hover:bg-paper-2 hover:text-ink">
              Lộ trình
            </Link>
            <Link href="/cach-hoc" className="rounded-lg px-3 py-2 hover:bg-paper-2 hover:text-ink">
              Cách học
            </Link>
            <Link href="/pinyin" className="rounded-lg px-3 py-2 hover:bg-paper-2 hover:text-ink">
              Bảng pinyin
            </Link>
            <Link href="/bang-gia" className="rounded-lg px-3 py-2 hover:bg-paper-2 hover:text-ink">
              Bảng giá
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Suspense fallback={<div className="h-10 w-40" />}>
              <HeaderAuth />
            </Suspense>
          </div>
        </div>
      </header>
      {children}
      <footer className="border-t border-line bg-card/50">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-3 max-w-sm text-sm text-ink-soft">{site.description}</p>
          </div>
          <div className="text-sm">
            <p className="font-bold">Học</p>
            <ul className="mt-3 space-y-2 text-ink-soft">
              <li>
                <Link href="/hoc" className="hover:text-ink">
                  Lộ trình HSK 1 – HSK 3
                </Link>
              </li>
              <li>
                <Link href="/cach-hoc" className="hover:text-ink">
                  Cách học hiệu quả
                </Link>
              </li>
              <li>
                <Link href="/hoc/pinyin-thanh-dieu" className="hover:text-ink">
                  Khoá Pinyin miễn phí
                </Link>
              </li>
              <li>
                <Link href="/pinyin" className="hover:text-ink">
                  Bảng pinyin tương tác
                </Link>
              </li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-bold">Tài khoản</p>
            <ul className="mt-3 space-y-2 text-ink-soft">
              <li>
                <Link href="/bang-gia" className="hover:text-ink">
                  Bảng giá
                </Link>
              </li>
              <li>
                <Link href="/dang-ky" className="hover:text-ink">
                  Đăng ký
                </Link>
              </li>
              <li>
                <Link href="/dang-nhap" className="hover:text-ink">
                  Đăng nhập
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <nav aria-label="Pháp lý" className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-5 gap-y-1 px-4 pb-4 text-xs font-semibold text-ink-soft sm:px-6">
          <Link href="/dieu-khoan" className="hover:text-ink">
            Điều khoản sử dụng
          </Link>
          <Link href="/chinh-sach-bao-mat" className="hover:text-ink">
            Chính sách bảo mật
          </Link>
          <Link href="/dieu-khoan#hoan-tien" className="hover:text-ink">
            Chính sách hoàn tiền
          </Link>
        </nav>
        <div className="border-t border-line py-5 text-center text-xs text-ink-faint">
          © {site.name}. Dữ liệu nét chữ Hán: Hanzi Writer (Arphic Public License).
        </div>
      </footer>
    </div>
  );
}

async function HeaderAuth() {
  const me = await getCurrentUser();
  if (me) {
    return (
      <LinkButton href="/hoc" size="sm">
        Vào học
      </LinkButton>
    );
  }
  return (
    <>
      <LinkButton href="/dang-nhap" size="sm" variant="ghost" className="hidden sm:inline-flex">
        Đăng nhập
      </LinkButton>
      <LinkButton href="/dang-ky" size="sm">
        Học miễn phí
      </LinkButton>
    </>
  );
}
