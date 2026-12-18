import { Router } from "express";
import { hasUsers, insertUser } from "@/db";

export const router = Router();

router.get("/setup/status", async (req, res) => {
  const needsSetup = !(await hasUsers());
  res.status(201).json({ needsSetup });
});

router.post("/setup", async (req, res) => {
  await insertUser(req.body);
  res.status(204).end();
  console.log(`First user created" ${req.body.name}`);
});
