import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const posts = sqliteTable(
  "post",
  {
    id: integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
    name: text({ length: 256 }),
    createdAt: integer({ mode: "timestamp" })
      .default(sql`(unixepoch())`)
      .notNull(),
    updatedAt: integer({ mode: "timestamp" }).$onUpdate(() => new Date()),
  },
  (t) => [index("name_idx").on(t.name)]
);
