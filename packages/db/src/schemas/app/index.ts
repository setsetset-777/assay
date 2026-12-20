import { defineRelations, sql } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";
import { users } from "../auth";

export const appSchema = p.pgSchema("app");

export const versionStatusEnum = p.pgEnum("status", ["draft", "published"]);

export const forms = appSchema.table("forms", {
  id: p
    .uuid()
    .primaryKey()
    .default(sql`uuidv7()`),
  createdAt: p
    .timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: p
    .timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
  name: p.text(),
  authorId: p
    .uuid("author_id")
    .references(() => users.id, { onDelete: "restrict" })
    .notNull(),
});

export const versions = appSchema.table("versions", {
  id: p
    .uuid()
    .primaryKey()
    .default(sql`uuidv7()`),
  formId: p
    .uuid("form_id")
    .references(() => forms.id, { onDelete: "restrict" })
    .notNull(),
  number: p.integer().notNull(),
  createdAt: p
    .timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: p
    .timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
  publishedAt: p.timestamp("published_at", { withTimezone: true }),
  status: versionStatusEnum().notNull(),
  data: p.jsonb().notNull(),
});

export const relations = defineRelations({ users, forms, versions }, (r) => ({
  forms: {
    author: r.one.users({
      from: r.forms.authorId,
      to: r.users.id,
    }),
  },
  versions: {
    form: r.one.forms({
      from: r.versions.formId,
      to: r.forms.id,
    }),
  },
  users: {
    forms: r.many.forms(),
  },
}));
