import { Router } from "express";
import { hasUsers, insertForm, selectFormById } from "@/db";
import { requireAuth } from "@/middlewares/requireAuth";
import { selectForms } from "@packages/db/ops";

export const router = Router();

router.get("/setup/status", async (req, res) => {
  const needsSetup = !(await hasUsers());
  res.status(201).json({ needsSetup });
});

const privateRouter = router.use(requireAuth);

privateRouter.post("/form/new", async (req, res) => {
  const { insertedId: id } = (
    await insertForm({
      ...req.body,
      authorId: res.locals.user.id,
    })
  )[0];
  console.log(`New form created with id: ${id}`);
  res.status(201).json({ id });
});

privateRouter.get("/form/:id", async (req, res) => {
  const form = await selectFormById(req.params.id);
  res.status(200).json({ form });
});

privateRouter.get("/forms", async (req, res) => {
  const forms = await selectForms();
  res.status(200).json({ forms });
});
