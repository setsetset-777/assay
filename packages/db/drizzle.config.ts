import { defineConfig } from "drizzle-kit";
import { env } from "@packages/lib";

const isGenerate = process.argv.includes("generate");

export default defineConfig({
  schema: "./src/schemas/index.ts",
  dialect: "postgresql",
  dbCredentials: isGenerate
    ? undefined
    : {
        user: env("DB_USER"),
        password: env("DB_PASS"),
        host: "postgres",
        database: env("DB_NAME"),
        ssl: false,
      },
});
