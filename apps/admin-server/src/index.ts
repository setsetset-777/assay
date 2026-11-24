import express from "express";
import path from "path";
import { router as apiRouter } from "@/routers/api";
import { router as robotsRouter } from "@/routers/robots";
import { router as appRouter } from "@/routers/app";
import { dirname } from "@packages/lib";
import { errorHandler } from "@/routers/errorHandler";

import { init as initDb } from "@packages/db";
import { init as initAuth, nodeHandler } from "@packages/auth";

const env = (key: string) => {
  const envVar = process.env[key];
  if (!envVar) {
    throw new Error(`Env variable ${key} is required`);
  }
  return envVar;
};

const __dirname = dirname(import.meta.url);
const port = process.env.ADMIN_SERVER_PORT ?? 3000;

const app = express();

if (!process.env.DB_URL) {
  throw new Error("Env variable DB_URL must be defined.");
}

const db = initDb({ url: env("DB_URL") });
initAuth({
  db,
  baseUrl: env("ADMIN_URL"),
});

app.use(express.json());

apiRouter.post("/auth/*splat", nodeHandler());
app.use("/api", apiRouter);
app.use(robotsRouter);
app.use(express.static(path.join(__dirname, "public")));
app.use(appRouter);
app.use(errorHandler);

/**
 * Start server
 */
app.listen(port, () => {
  console.log(`API server listening on port ${port}`);
});
