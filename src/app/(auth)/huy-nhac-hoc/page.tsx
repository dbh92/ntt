import type { Metadata } from "next";
import { Suspense } from "react";
import { UnsubscribeForm } from "@/components/auth/unsubscribe";
import { AuthFormSkeleton } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Tắt email nhắc học", robots: { index: false } };

export default function UnsubscribePage() {
  return (
    <Suspense fallback={<AuthFormSkeleton />}>
      <UnsubscribeForm />
    </Suspense>
  );
}
