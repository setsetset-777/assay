import { init as initDb } from "@packages/db";
import { env } from "@packages/lib";

export { insertForm, selectFormById, hasUsers } from "@packages/db";

export const db = initDb({ url: env("DB_URL") });
