import type { Form } from "@packages/schemas";
import { postSubmit } from "@/api";
import fr from "@/i18n/locales/fr";

const submitted = new Set<string>();

export const markSubmitted = (formId: string) => submitted.add(formId);
export const hasSubmitted = (formId: string) => submitted.has(formId);
export const clearSubmitted = (formId: string) => submitted.delete(formId);

export const submit = async (formId: string, data: Form.Values) => {
  try {
    const response = await postSubmit({
      formId,
      data,
    });
    const result = await response.json();

    if (!result.ok) {
      throw new TypeError(result.details.code);
    }

    markSubmitted(formId);
  } catch (e) {
    const error = e as Error;
    const code = error.message as keyof typeof fr.translation.form.errors;

    throw new TypeError(code);
  }
};
