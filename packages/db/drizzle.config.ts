import { defineConfig } from "drizzle-kit";
import { env } from "@packages/lib";

const isGenerate = process.argv.includes("generate");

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
