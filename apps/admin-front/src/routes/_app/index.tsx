import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <div>Index</div>
      <Link to="/form/new">New Form</Link>
    </div>
  );
}
