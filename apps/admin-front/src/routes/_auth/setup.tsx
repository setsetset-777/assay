import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { TextField } from "@/components/form/TextField";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { adminSchemas, type AdminValues } from "@packages/schemas";
import { Button } from "@/components/Button";
import { Form } from "@/components/form";
import { signup } from "@/lib/auth";
import { setupGuard, setupStatusQuery } from "@/lib/setup";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

export const Route = createFileRoute("/_auth/setup")({
  beforeLoad: async ({ context }) => {
    const { needsSetup } = await setupGuard(context.queryClient);

    if (!needsSetup) {
      throw redirect({ to: "/" });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  const methods = useForm({
    resolver: zodResolver(adminSchemas.setup),
  });
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  const onSave: SubmitHandler<AdminValues.Setup> = async (data) => {
    try {
      await signup(data);

      queryClient.setQueryData(setupStatusQuery.queryKey, {
        needsSetup: false,
      });

      await navigate({ to: "/" });

      return;
    } catch (e) {
      console.error(e);
      // TODO Error feedback in the ui
    }
  };

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    return methods.handleSubmit(onSave)(e);
  };

  return (
    <FormProvider {...methods}>
      <Form
        onSubmit={onSubmit}
        actions={<Button type="submit">{t("form.setup.fields.submit")}</Button>}
      >
        <TextField
          name="name"
          label={t("form.setup.fields.name.label")}
          placeholder={t("form.setup.fields.name.placehoder")}
        />
        <TextField
          name="email"
          label={t("form.setup.fields.email.label")}
          placeholder={t("form.setup.fields.email.placeholder")}
        />
        <TextField
          name="password"
          label={t("form.setup.fields.password.label")}
        />
      </Form>
    </FormProvider>
  );
}
