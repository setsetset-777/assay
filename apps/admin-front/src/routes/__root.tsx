import {
  Outlet,
  createRootRouteWithContext,
  redirect,
} from "@tanstack/react-router";
import { setupStatusQUery } from "@/lib/setup";
import type { QueryClient } from "@tanstack/react-query";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    beforeLoad: async ({ location, context }) => {
      if (!["/error", "/setup"].includes(location.pathname)) {
        const { needsSetup } = await context.queryClient.query({
          ...setupStatusQUery,
          // returns data from cache immediately, otherwise executes a fetch
          staleTime: "static",
        });
        if (needsSetup) {
          throw redirect({ to: "/setup" });
        }
      }
    },
    component: RootComponent,
  },
);

function RootComponent() {
  return <Outlet />;
}
