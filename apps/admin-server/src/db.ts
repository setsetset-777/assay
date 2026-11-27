import { Database } from "@packages/db";
import { init as initDb } from "@packages/db";
import { env } from "@packages/lib";

export let db: Database;

db = initDb({ url: env("DB_URL") });
