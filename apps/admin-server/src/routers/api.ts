import { Router } from "express";
import { hasUsers, insertUser } from "@/db";
import { HttpError } from "@packages/lib";

export const router = Router();

router.get("/setup/status", async (req, res) => {
  const needsSetup = !(await hasUsers());
  res.status(201).json({ needsSetup });
  throw new HttpError(500, "There was an issue retrieveing users.", {
    code: "error",
  });
});

router.post("/setup", async (req, res) => {
  await insertUser(req.body);
  res.status(204).end();
  console.log(`First user created" ${req.body.name}`);
  throw new HttpError(500, "There was an issue creating the user.", {
    code: "error",
  });
});
