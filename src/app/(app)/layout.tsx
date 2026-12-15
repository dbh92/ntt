import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { BottomNav, BottomNavView, SidebarNav, SidebarNavView } from "@/components/app/nav-links";
import { MobileStreak, SidebarUser, SidebarUserSkeleton } from "@/components/app/user-widgets";
import { Skeleton } from "@/components/ui/primitives";
import { VoiceCheck } from "@/components/chinese/voice-check";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="paper-texture min-h-dvh">
      {/* Thanh bên – máy tính */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col gap-6 border-r border-line bg-card/60 px-5 py-6 backdrop-blur-xl lg:flex">
        <Logo href="/" />
        <Suspense fallback={<SidebarNavView pathname="" />}>
          <SidebarNav />
        </Suspense>
        <div className="mt-auto">
          <Suspense fallback={<SidebarUserSkeleton />}>
            <SidebarUser />
          </Suspense>
        </div>
      </aside>

      <div className="lg:pl-72">
        {/* Thanh trên – điện thoại */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-line bg-paper/85 px-4 py-2.5 backdrop-blur-xl lg:hidden">
          <Logo href="/" className="min-w-0 [&_span_span:first-child]:truncate [&_span_span:last-child]:hidden [&>span]:min-w-0" />
          <Suspense fallback={<Skeleton className="h-8 w-20 rounded-full" />}>
            <MobileStreak />
          </Suspense>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 pt-6 pb-28 sm:px-6 lg:px-10 lg:pt-10 lg:pb-16">
          <VoiceCheck />
          {children}
        </main>
      </div>

      <Suspense fallback={<BottomNavView pathname="" />}>
        <BottomNav />
      </Suspense>
    </div>
  );
}
