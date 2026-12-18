import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { type Database, authSchema } from "@packages/db";
import { toNodeHandler } from "better-auth/node";
import { createAuthClient } from "better-auth/client";

export interface InitAuthProps {
  db: Database;
  allowedHosts?: string[];
  baseUrl?: string;
}

const createAuth = ({ db, allowedHosts, baseUrl }: InitAuthProps) => {
  return betterAuth({
    database: drizzleAdapter(db, {
      provider: "pg",
      usePlural: true,
      schema: authSchema,
    }),
    emailAndPassword: {
      enabled: true,
    },
    advanced: {
      database: {
        generateId: "uuid",
      },
    },
  });
};

let auth: Auth | undefined;

export const init = (props: InitAuthProps) => {
  auth = createAuth(props);

  return auth;
};

export const getAuth = (): Auth => {
  if (!auth) throw new Error("Auth not initialized. Call init() first.");
  return auth;
};

type Auth = ReturnType<typeof createAuth>;

export const nodeHandler = () => toNodeHandler(getAuth());

export const initClient = createAuthClient;
