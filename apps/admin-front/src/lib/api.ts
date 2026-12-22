import type { FormInsertValues, FormSelectValues } from "@packages/db/schemas";

export class ApiError extends Error {
  public status: number;
  public errors?: { field: string; message: string }[];

  constructor(
    status: number,
    message: string,
    errors?: { field: string; message: string }[],
  ) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

export const fetchApi = async (slug: string, options?: RequestInit) => {
  const res = await fetch(`/api${slug}`, {
    credentials: "include",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(res.status, body.message ?? res.statusText, body.errors);
  }

  if (res.status === 204) return undefined;

  return res.json();
};

export async function get<T = unknown>(slug: string) {
  return fetchApi(slug) as T;
}

export async function post<T = unknown>(slug: string, body: unknown) {
  return fetchApi(slug, {
    method: "post",
    body: JSON.stringify(body),
  }) as T;
}

export const api = {
  newForm: (data: FormInsertValues): Promise<{ id: string }> => {
    return post("/form/new", data);
  },

  getForm: async (id: string) => {
    const { form } = await get<{ form: FormSelectValues }>(`/form/${id}`);
    return form;
  },

  // TODO add pagination
  getForms: async () => {
    const { forms } = await get<{ forms: Array<FormSelectValues> }>(`/forms`);
    return forms;
  },
};
