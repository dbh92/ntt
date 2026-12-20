import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { getDb, schema, type DB } from "./db";
import { sendEmail } from "./email";

function buildAuth(db: DB) {
  const google =
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        }
      : undefined;

  return betterAuth({
    appName: "Nghiện Tiếng Trung",
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
    database: drizzleAdapter(db, {
      provider: "pg",
      schema: {
        user: schema.user,
        session: schema.session,
        account: schema.account,
        verification: schema.verification,
      },
    }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      autoSignIn: true,
      resetPasswordTokenExpiresIn: 60 * 60, // 1 giờ
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, url }) => {
        // Không await: tránh lộ thời gian xử lý (biết email có tồn tại hay không)
        void sendEmail({
          to: user.email,
          subject: "Đặt lại mật khẩu",
          heading: `Chào ${user.name}, bạn muốn đặt lại mật khẩu?`,
          paragraphs: ["Bấm nút bên dưới để chọn mật khẩu mới. Link có hiệu lực trong 1 giờ."],
          button: { label: "Đặt mật khẩu mới", url },
          footnote: "Nếu bạn không yêu cầu, hãy bỏ qua email này. Mật khẩu của bạn vẫn giữ nguyên.",
        });
      },
    },
    socialProviders: google,
    session: {
      expiresIn: 60 * 60 * 24 * 30, // 30 ngày
      updateAge: 60 * 60 * 24,
      cookieCache: { enabled: true, maxAge: 5 * 60 },
    },
    rateLimit: { enabled: true, window: 60, max: 30 },
    plugins: [nextCookies()],
  });
}

export type Auth = ReturnType<typeof buildAuth>;

const globalForAuth = globalThis as unknown as { __ntt_auth?: Promise<Auth> };

/** Better Auth cần DB đã sẵn sàng → tạo lười, dùng chung một instance. */
export function getAuth(): Promise<Auth> {
  if (!globalForAuth.__ntt_auth) {
    globalForAuth.__ntt_auth = getDb().then(buildAuth);
  }
  return globalForAuth.__ntt_auth;
}

export const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
