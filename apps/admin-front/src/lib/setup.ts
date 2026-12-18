import { QueryClient, queryOptions } from "@tanstack/react-query";
import { get } from "@/lib/api";

export const setupStatusQuery = queryOptions({
  queryKey: ["setup-status"],
  queryFn: async () => {
    try {
      return await get("/setup/status");
    } catch (e) {
      throw new Error("Failed to laod status", {
        cause: e,
      });
    }
  },
});

/**
 * Check if users table is empty and app needs first user setup
 * @param pathname
 * @param queryClient
 * @returns
 */
export const setupGuard = async (queryClient: QueryClient) => {
  const { needsSetup } = await queryClient.query({
    ...setupStatusQuery,
    // returns data from cache immediately, otherwise executes a fetch
    staleTime: "static",
  });

  return { needsSetup };
};
