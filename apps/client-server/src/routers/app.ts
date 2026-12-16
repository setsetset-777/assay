import { dirname } from "@packages/lib";
import { Router } from "express";
import path from "path";

const __dirname = dirname(import.meta.url);

export const router = Router();

// SPA fallback: send index.html for any non-API route (React Router)
router.get("/{*foo}", (req, res) => {
  if (process.env.NODE_ENV !== "development") {
    res.sendFile(path.join(__dirname, "..", "public", "index.html"));
  }
});
