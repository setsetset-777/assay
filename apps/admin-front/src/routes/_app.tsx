import { loginGuard } from "@/lib/auth";
import { setupGuard } from "@/lib/setup";
import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_app")({
  beforeLoad: async ({ context }) => {
    const { needsSetup } = await setupGuard(context.queryClient);

    if (needsSetup) {
      throw redirect({ to: "/setup" });
    }

    const session = await loginGuard(context.queryClient);

    if (!session) {
      throw redirect({ to: "/login" });
    }

    return { session };
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <Outlet />;
}
