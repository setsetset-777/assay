import { createFileRoute, notFound } from "@tanstack/react-router";
import { api } from "@/lib/api";

export const Route = createFileRoute("/_app/form/$formId")({
  beforeLoad: async ({ params: { formId } }) => {
    const form = await api.getForm(formId);

    if (!form) {
      throw notFound();
    }

    return {
      form,
    };
  },
  loader: async ({ params: { formId }, context }) => {
    return {
      ...context.form,
      id: formId,
    };
  },
  component: RouteComponent,
  notFoundComponent: () => {
    return <div>Form not found</div>;
  },
});

function RouteComponent() {
  const form = Route.useLoaderData();

  return (
    <div>
      <h1>{form.name}</h1>
    </div>
  );
}
