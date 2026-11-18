import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { fetchForm } from "@/api";
import { FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  formSchema,
  buildValuesSchema,
  type Form,
  buildDefaultValues,
} from "@packages/schemas";
import { useMemo } from "react";
import { FormLayout } from "@/layouts/FormLayout";
import { initI18n } from "@/i18n";
import { usePersistedForm } from "@/hooks/usePersistedForm";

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
  loader: async ({ params: { formId }, context }): Promise<Form.Form> => {
    return {
      ...context.form,
      id: formId,
    };
  },
  component: PageComponent,
  notFoundComponent: () => {
    return <div>Form not found</div>;
  },
});

function PageComponent() {
  const form = Route.useLoaderData();

  const schema = useMemo(() => buildValuesSchema(form), [form]);
  const defaultValues = useMemo(() => buildDefaultValues(form), [form]);

  const methods = usePersistedForm({
    formId: form.id,
    version: form.version,
    resolver: zodResolver(schema),
    defaultValues: {
      ...defaultValues,
    },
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
