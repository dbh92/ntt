import type { Metadata } from "next";
import { Suspense } from "react";
import { googleEnabled } from "@/server/auth";
import { AuthForm, AuthFormSkeleton } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Đăng ký miễn phí" };

export default function SignUpPage() {
  return (
    <Suspense fallback={<AuthFormSkeleton />}>
      <AuthForm mode="sign-up" google={googleEnabled} />
    </Suspense>
  );
}
