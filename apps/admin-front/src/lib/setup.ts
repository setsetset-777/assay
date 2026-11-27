import { queryOptions } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const setupStatusQUery = queryOptions({
  queryKey: ["setup-status"],
  queryFn: async () => {
    const res = await api("/setup/status");
    if (!res.ok) {
      throw new Error("Failed to laod status");
    }
    return res.json();
  },
});
