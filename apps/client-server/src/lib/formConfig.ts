import yaml from "yaml";
import path from "path";
import url from "url";
import { readFile } from "fs/promises";
import { Form } from "@app/schemas";
import { dirname } from "./dirname";

const __dirname = dirname(import.meta.url);

const dataDir =
  process.env.NODE_ENV === "production" ? "../../data" : "../../../../data";

const cache = new Map<string, Form.Form>();

export const loadFormConfig = async (formId: string) => {
  const cached = cache.get(formId);
  if (cached) {
    return cached;
  }

  const filePath = path.resolve(__dirname, dataDir, "forms", `${formId}.yml`);
  const fileData = await readFile(filePath, "utf8");
  const fileYaml = yaml.parse(fileData) as { form: Form.Form };
  const form = fileYaml.form;

  cache.set(formId, form);
  return form;
};
