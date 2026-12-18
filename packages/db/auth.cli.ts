// Used to generate better auth related schema for frizzle
// ❯ pnpm dlx auth@rc generate --config auth.cli.ts --output src/schemas/auth/generated.ts
// See https://better-auth.com/docs/adapters/drizzle

import { init as initDb } from "./src";
import { initServer as initAuth } from "../auth/src/server";

export const auth = initAuth({
  db: initDb({ url: "postgres://unused" }),
  baseUrl: "localhost",
});
