import express, { type ErrorRequestHandler } from "express";
import path from "path";
import url from "url";
import { HttpError } from "@/lib/HttpError.js";
import { mail } from "@/lib/mail.js";
import { validateFormData } from "@/lib/validator";
import { loadFormConfig } from "@/lib/formConfig.js";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const port = process.env.SERVER_PORT ?? 3000;

const app = express();

app.use(express.json());

/**
 * API
 */
app.get("/api/form/:id", async (req, res) => {
  try {
    const config = await loadFormConfig(req.params.id);
    res.json(config);
  } catch (e) {
    console.error(e);
    res.status(404).send("Not found");
  }
});

app.post("/api/form/submit", async (req, res) => {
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

/**
 * Web server
 */

app.get("/robots.txt", (req, res) => {
  res.type("text/plain");
  res.send("User-agent: *\nDisallow: /");
});

// Static files
app.use(express.static(path.join(__dirname, "public")));

// SPA fallback: send index.html for any non-API route (React Router)
app.get("/{*foo}", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

/**
 * Error handling
 */
const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof HttpError) {
    return res
      .status(err.status)
      .json({ error: err.message, details: err.details });
  }

  // Malformed JSON body from express.json()
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON" });
  }

  console.error(err);
  res.status(500).json({ error: "Internal server error" });
};

app.use(errorHandler);

/**
 * Start server
 */
app.listen(port, () => {
  console.log(`API server listening on port ${port}`);
});
