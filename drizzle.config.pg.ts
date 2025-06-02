import { type Config } from "drizzle-kit";

export default {
  schema: "./src/db/pg/schema.ts",
  out: "./src/db/pg/migrations",
  dialect: "postgresql",
  verbose: true,
  dbCredentials: {
    url: process.env.DATABASE_URL_MAIN,
  },
} satisfies Config;
