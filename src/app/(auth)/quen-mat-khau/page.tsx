import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/password-reset";
import { emailEnabled } from "@/server/email";

export const metadata: Metadata = { title: "Quên mật khẩu" };

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm devMode={!emailEnabled()} />;
}
