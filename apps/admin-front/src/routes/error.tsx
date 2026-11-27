import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/error")({
  component: ErrorComponent,
});

function ErrorComponent() {
  return <div>Error</div>;
}
