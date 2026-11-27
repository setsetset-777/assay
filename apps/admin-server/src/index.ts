import express from "express";
import path from "path";
import { dirname, env } from "@packages/lib";
import { init as initAuth, nodeHandler } from "@packages/auth";
import { router as apiRouter } from "@/routers/api";
import { router as robotsRouter } from "@/routers/robots";
import { router as appRouter } from "@/routers/app";
import { errorHandler } from "@/routers/errorHandler";
import { db } from "@/db";

const __dirname = dirname(import.meta.url);
const port = process.env.ADMIN_SERVER_PORT ?? 3000;

const app = express();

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
