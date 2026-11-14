import type { FormValues } from "@/schemas/form";

export function fetchAPI(path: string) {
  return fetch(`/api/${path}`);
}

export function fetchForm(formId: string) {
  return fetchAPI(`form/${formId}`);
}

interface SubmitBody {
  formId: string;
  data: FormValues;
}

export function postSubmit({ data, formId }: SubmitBody) {
  return fetch("/api/form/submit", {
    method: "post",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      formId,
      data,
    }),
  });
}
