import { Router } from "express";
import { db } from "@/db";
import { HttpError } from "@packages/lib";

export const router = Router();

router.get("/setup/status", async (req, res) => {
  try {
    const users = await db.query.users.findMany();
    const needsSetup = users.length <= 0;
    res.status(201).json({ ok: true, needsSetup });
  } catch (e) {
    console.error(e);
    throw new HttpError(500, "There was an issue retrieveing users.", {
      code: "error",
    });
  }
});
