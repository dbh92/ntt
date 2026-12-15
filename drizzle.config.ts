import { defineConfig } from "drizzle-kit";

// Chỉ dùng để sinh file migration (npm run db:generate). Ứng dụng tự chạy migration khi khởi động.
export default defineConfig({
  dialect: "postgresql",
  schema: "./src/server/db/schema.ts",
  out: "./drizzle",
});
