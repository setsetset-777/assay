import type { newFormValues } from "@packages/schemas";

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

export const get = async (slug: string) => {
  return fetchApi(slug);
};

export const post = async (slug: string, body: unknown) => {
  return fetchApi(slug, {
    method: "post",
    body: JSON.stringify(body),
  });
};

export const api = {
  newForm: (data: newFormValues): Promise<{ id: string }> => {
    return post("/form/new", data);
  },

  getForm: (id: string) => {
    return get(`/form/${id}`);
  },
};
