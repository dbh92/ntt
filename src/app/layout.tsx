import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Be_Vietnam_Pro } from "next/font/google";
import "lxgw-wenkai-webfont/lxgwwenkai-regular.css";
import "lxgw-wenkai-webfont/lxgwwenkai-bold.css";
import "./globals.css";
import { site, siteUrl } from "@/config/site";
import { OfflineStatus } from "@/components/app/offline-status";
import { StopAudioOnNavigate } from "@/components/app/stop-audio-on-navigate";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${site.name} – ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  metadataBase: new URL(siteUrl()),
  openGraph: { type: "website", locale: "vi_VN", siteName: site.name },
  appleWebApp: { capable: true, title: site.shortName, statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ef" },
    { media: "(prefers-color-scheme: dark)", color: "#15110f" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: tiện ích trình duyệt hay chèn class/thuộc tính vào <html> (ví dụ "mdl-js") trước khi
    // React chạy → báo lệch HTML dù web không sai. Chỉ bỏ qua thuộc tính của chính thẻ <html>, không ảnh hưởng thẻ con.
    <html lang="vi" className={`${beVietnam.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full font-sans">
        {children}
        <OfflineStatus />
        <Suspense fallback={null}>
          <StopAudioOnNavigate />
        </Suspense>
      </body>
    </html>
  );
}
