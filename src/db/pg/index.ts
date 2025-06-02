import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

import * as schema from "@/db/pg/schema";

export const client = new Pool({
  connectionString: process.env.DATABASE_URL_MAIN,
});
export const db = drizzle(client, { schema });
