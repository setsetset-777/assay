import { defineConfig } from "drizzle-kit";

const isGenerate = process.argv.includes("generate");

function env(name: string): string {
  const value = process.env[name];
  if (!value) {
    if (isGenerate) return "";
    throw new Error(`process.env.${name} is required`);
  }
  return value;
}

const user = env("DB_USER");
const password = env("DB_PASS");
const database = env("DB_NAME");

export default defineConfig({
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
