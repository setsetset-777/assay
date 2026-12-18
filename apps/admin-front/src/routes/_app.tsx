import { loginGuard } from "@/lib/auth";
import { setupGuard } from "@/lib/setup";
import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_app")({
  beforeLoad: async ({ context }) => {
    const { needsSetup } = await setupGuard(context.queryClient);

    if (needsSetup) {
      throw redirect({ to: "/setup" });
    }

    const { needsLogin } = await loginGuard(context.queryClient);

    if (needsLogin) {
      throw redirect({ to: "/login" });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <Outlet />;
}
