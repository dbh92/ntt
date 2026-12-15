import "server-only";
import fs from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import { migrate as migratePglite } from "drizzle-orm/pglite/migrator";
import { drizzle as drizzlePostgres } from "drizzle-orm/postgres-js";
import { migrate as migratePostgres } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import * as schema from "./schema";

export type DB = ReturnType<typeof drizzlePglite<typeof schema>>;

type Holder = { db: DB; ready: Promise<void> };

const globalForDb = globalThis as unknown as { __ntt_db?: Holder };

/**
 * Tạo kết nối khi cần (không tạo lúc import, để `next build` không mở DB).
 * - Có DATABASE_URL  → PostgreSQL thật (Neon...)
 * - Không có         → PGlite: PostgreSQL nhúng, lưu ở .data/pglite
 */
function createDb(): Holder {
  const migrationsFolder = path.join(process.cwd(), "drizzle");
  const url = process.env.DATABASE_URL;

  if (url) {
    const client = postgres(url, { max: 10, prepare: false });
    const db = drizzlePostgres(client, { schema }) as unknown as DB;
    return {
      db,
      ready: migratePostgres(drizzlePostgres(client, { schema }), { migrationsFolder }),
    };
  }

  const dataDir = path.join(process.cwd(), ".data", "pglite");
  fs.mkdirSync(dataDir, { recursive: true });
  const client = new PGlite(dataDir);
  const db = drizzlePglite(client, { schema });
  return { db, ready: migratePglite(db, { migrationsFolder }) };
}

function holder(): Holder {
  if (!globalForDb.__ntt_db) globalForDb.__ntt_db = createDb();
  return globalForDb.__ntt_db;
}

/** Lấy DB đã chạy xong migration. */
export async function getDb(): Promise<DB> {
  const h = holder();
  await h.ready;
  return h.db;
}

export { schema };
