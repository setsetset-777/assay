import { sql } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";
import { versions } from "../app";

export const clientSchema = p.pgSchema("client");

export const submissions = clientSchema.table("submissions", {
  id: p
    .uuid()
    .primaryKey()
    .default(sql`uuidv7()`),
  versionId: p
    .uuid("version_id")
    .references(() => versions.id, { onDelete: "restrict" })
    .notNull(),
  data: p.jsonb().notNull(),
  createdAt: p
    .timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  userName: p.text("user_name").notNull(),
  userEmail: p.text("user_email").notNull(),
});
