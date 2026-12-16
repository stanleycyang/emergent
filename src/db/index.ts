import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema";

// Lazy proxy — never statically initialize DB connection at module load
// This prevents Vercel serverless crashes on sitemap/metadata routes
let _db: ReturnType<typeof drizzle> | null = null;

function getDb() {
  if (!_db) {
    // Dynamic require so the postgres client is not initialized at module load.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const postgres = require("postgres");
    const client = postgres(process.env.DATABASE_URL!, {
      prepare: false, // Required for Supabase PgBouncer (port 6543)
    });
    _db = drizzle(client, { schema });
  }
  return _db;
}

export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_target, prop) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (getDb() as any)[prop];
  },
});
