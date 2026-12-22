import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { TextField } from "@/components/form/TextField";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { adminSchemas, type AdminValues } from "@packages/schemas";
import { Button } from "@/components/Button";
import { Form } from "@/components/form";
import { loginGuard, sessionQuery } from "@/lib/auth";
import { useQueryClient } from "@tanstack/react-query";
import { signin } from "@/lib/auth";
import { setupGuard } from "@/lib/setup";
import { useTranslation } from "react-i18next";

export const Route = createFileRoute("/_auth/login")({
  beforeLoad: async ({ context }) => {
    const { needsSetup } = await setupGuard(context.queryClient);

    if (needsSetup) {
      throw redirect({ to: "/setup" });
    }

    const session = await loginGuard(context.queryClient);

    if (session && session.user) {
      throw redirect({ to: "/" });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  const methods = useForm({
    resolver: zodResolver(adminSchemas.login),
  });
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  const onSave: SubmitHandler<AdminValues.Login> = async (data) => {
    try {
      await signin(data);

      await queryClient.invalidateQueries({ queryKey: sessionQuery.queryKey });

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
        actions={
          <Button type="submit">{t("form.signin.fields.submit")}</Button>
        }
      >
        <TextField
          name="email"
          label={t("form.signin.fields.email.label")}
          placeholder={t("form.signin.fields.email.placeholder")}
        />
        <TextField
          name="password"
          label={t("form.signin.fields.password.label")}
        />
      </Form>
    </FormProvider>
  );
}
