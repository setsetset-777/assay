import { loadFormConfig } from "@/lib/formConfig";
import { HttpError } from "@/lib/HttpError";
import { mail } from "@/lib/mail";
import { validateFormData } from "@/lib/validator";
import { Router } from "express";

export const router = Router();

router.get("/form/:id", async (req, res) => {
  try {
    const config = await loadFormConfig(req.params.id);
    res.json(config);
  } catch (e) {
    console.error(e);
    res.status(404).send("Not found");
  }
});

router.post("/form/submit", async (req, res) => {
  const { data, formId } = req.body ?? {};

  const validator = await validateFormData(formId);
  const result = validator?.safeParse(data);

  if (!result?.success) {
    throw new HttpError(400, "Missing fields", {
      code: "invalid_form",
    });
  }

  try {
    // TODO send email

    const from = "loic@setsetset.net";
    const to = "loic.hamet@gmail.com";
    const subject = "You got mail!";

    const params = {
      from,
      subject,
      to,
      text: JSON.stringify(data),
    };

    await mail(params);

    res.status(201).json({ ok: true });
  } catch (e) {
    console.error(e);
    throw new HttpError(502, "Could not send message, please try again later", {
      code: "not_sent",
    });
  }
});
