import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { type Database } from ".";

interface CreateAuthProps {
  db: Database;
  allowedHosts?: string[];
  baseUrl?: string;
}

export const createAuth = ({ db, allowedHosts, baseUrl }: CreateAuthProps) =>
  betterAuth({
    allowedHosts,
    baseUrl,
    database: drizzleAdapter(db, {
      provider: "pg",
    }),
    emailAndPassword: {
      enabled: true,
    },
    usePlural: true,
  });

export type createAuth = ReturnType<typeof createAuth>;
