import { buildValuesSchema, formSchema } from "@packages/schemas";
import { loadFormConfig } from "@/lib/formConfig";

const cache = new Map<string, ReturnType<typeof buildValuesSchema>>();

export const validateFormData = async (formId: string) => {
  const cached = cache.get(formId);

  if (cached) {
    return cached;
  }

  const config = await loadFormConfig(formId);

  if (!config) {
    return undefined;
  }

  const form = formSchema.parse(config);
  const validator = buildValuesSchema(form);

  cache.set(formId, validator);

  return validator;
};
