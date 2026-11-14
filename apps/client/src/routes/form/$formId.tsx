import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { fetchForm } from "@/api";
import { FormProvider, useForm } from "react-hook-form";
import { formSchema, buildValuesSchema, type Form } from "@app/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { FormLayout } from "@/components/layout/FormLayout";
import { initI18n } from "@/i18n";

export const Route = createFileRoute("/form/$formId")({
  beforeLoad: async ({ params: { formId } }): Promise<{ form: Form.Form }> => {
    const res = await fetchForm(formId);

    if (!res.ok) {
      throw notFound();
    }

    const form = formSchema.parse({
      ...(await res.json()),
      route: formId,
    });

    const { locales } = form;

    await initI18n({
      supported: locales.supported,
      fallback: locales.fallback,
    });

    return {
      form,
    };
  },
  loader: async ({ context }): Promise<Form.Form> => {
    return context.form;
  },
  component: PageComponent,
  notFoundComponent: () => {
    return <div>Form not found</div>;
  },
});

function PageComponent() {
  const form = Route.useLoaderData();

  const schema = useMemo(() => buildValuesSchema(form), [form]);

  const methods = useForm({
    resolver: zodResolver(schema),
  });

  const { title, editor, time } = form;

  return (
    <FormLayout title={title} editor={editor} time={time}>
      <FormProvider {...methods}>
        <Outlet />
      </FormProvider>
    </FormLayout>
  );
}
