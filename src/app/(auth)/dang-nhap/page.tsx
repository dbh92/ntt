import type { Metadata } from "next";
import { Suspense } from "react";
import { googleEnabled } from "@/server/auth";
import { AuthForm, AuthFormSkeleton } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Đăng nhập" };

export default function SignInPage() {
  return (
    <Suspense fallback={<AuthFormSkeleton />}>
      <AuthForm mode="sign-in" google={googleEnabled} />
    </Suspense>
  );
}
