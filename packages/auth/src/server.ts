import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { type Database } from "@packages/db";
import * as schema from "@packages/db/schemas";
import {
  fromNodeHeaders,
  toNodeHandler as localToNodeHandler,
} from "better-auth/node";
import { type IncomingHttpHeaders } from "http";

export { fromNodeHeaders } from "better-auth/node";

export interface InitAuthProps {
  db: Database;
  allowedHosts?: string[];
  baseUrl?: string;
}

const createAuth = ({ db, allowedHosts, baseUrl }: InitAuthProps) => {
  return betterAuth({
    baseURL: baseUrl,
    // trustedOrigins: [baseUrl, ...(allowedHosts ?? [])],
    database: drizzleAdapter(db, {
      provider: "pg",
      usePlural: true,
      schemaName: "auth",
      schema,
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

export const initServer = (props: InitAuthProps) => {
  auth = createAuth(props);

  return auth;
};

export const getAuth = (): Auth => {
  if (!auth) throw new Error("Auth not initialized. Call init() first.");
  return auth;
};

type Auth = ReturnType<typeof createAuth>;

export const toNodeHandler = () => localToNodeHandler(getAuth());

export const getSession = (headers: IncomingHttpHeaders) => {
  return getAuth().api.getSession({
    headers: fromNodeHeaders(headers),
  });
};
