import express from "express";
import path from "path";
import { dirname, env } from "@packages/lib";
import { initServer as initAuth, toNodeHandler } from "@packages/auth/server";
import { router as apiRouter } from "@/routers/api";
import { router as robotsRouter } from "@/routers/robots";
import { router as appRouter } from "@/routers/app";
import { errorHandler } from "@/middlewares/errorHandler";
import { db } from "@/db";

const __dirname = dirname(import.meta.url);
const port = process.env.SERVER_PORT ?? 3000;

const app = express();

initAuth({
  db,
  baseUrl: env("CLIENT_URL"),
});

app.use(express.json());

app.all("/api/auth/*splat", toNodeHandler());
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
