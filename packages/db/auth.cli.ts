// Used to generate better auth related schema for frizzle
// ❯ pnpm dlx auth@rc generate --config auth.cli.ts --output src/schemas/auth.ts
// See https://better-auth.com/docs/adapters/drizzle

import { init } from "./src";
import { createAuth } from "./src/auth";

export const auth = createAuth({
  db: init({ url: "postgres://unused" }),
  baseUrl: "localhost",
});
