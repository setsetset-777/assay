import { Database, users } from "@packages/db";
import { init as initDb, type User } from "@packages/db";
import { env } from "@packages/lib";

export let db: Database;

db = initDb({ url: env("DB_URL") });

export const hasUsers = async (): Promise<boolean> => {
  const users = await db.query.users.findMany();
  return users.length > 0;
};

export const insertUser = async (body: User) => {
  return db.insert(users).values(body).returning();
};
