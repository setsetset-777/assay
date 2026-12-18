import { setupGuard } from "@/lib/setup";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_app")({
  beforeLoad: async ({ context }) => {
    const { needsSetup } = await setupGuard(context.queryClient);

    if (needsSetup) {
      throw redirect({ to: "/setup" });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_app"!</div>;
}
