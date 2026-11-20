import { defineConfig } from "drizzle-kit";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`process.env.${name} is required`);
  return value;
}

const user = required("DB_USER");
const password = required("DB_PASS");
const database = required("DB_NAME");

export default defineConfig({
  out: "./drizzle",
  schema: "./src/schemas/index.ts",
  dialect: "postgresql",
  dbCredentials: {
    user,
    password,
    host: "postgres",
    database,
    ssl: false,
  },
});
