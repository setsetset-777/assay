import { initClient as initAuth } from "@packages/auth/client";
import type { AdminLoginValues, AdminSetupValues } from "@packages/schemas";
import { QueryClient, queryOptions } from "@tanstack/react-query";

export const authClient = initAuth({
  // baseURL: window.location.origin,
});

export const sessionQuery = queryOptions({
  queryKey: ["session"],
  queryFn: async () => {
    const { data } = await authClient.getSession();
    return data;
  },
});

export const loginGuard = async (queryClient: QueryClient) => {
  const data = await queryClient.query(sessionQuery);

  return {
    needsLogin: !data,
  };
};

export const signin = async (body: AdminLoginValues) => {
  const { error } = await authClient.signIn.email(body);

  if (error) {
    throw error;
  }
};

export const signup = async (body: AdminSetupValues) => {
  const { error } = await authClient.signUp.email(body);

  if (error) {
    throw error;
  }
};
