import { Form } from "@/components/form";
import { TextField } from "@/components/form/TextField";
import { Heading } from "@/components/Heading";
import { Button } from "@/components/Button";
import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FormProvider, useForm } from "react-hook-form";
import { api } from "@/lib/api";
import { useTranslation } from "react-i18next";
import { type FormInsertValues, formInsertSchema } from "@packages/db/schemas";

export const Route = createFileRoute("/_app/form/new")({
  component: RouteComponent,
});

function RouteComponent() {
  const methods = useForm({
    resolver: zodResolver(formInsertSchema),
  });
  const { t } = useTranslation();
  const navigate = useNavigate();

  const onSave = async (data: FormInsertValues) => {
    try {
      const { id } = await api.newForm({
        ...data,
      });
      navigate({ to: "/form/$formId", params: { formId: id } });
    } catch (e) {
      console.error(`Could not create form: ${e}`);
    }
  };

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    return methods.handleSubmit(onSave)(e);
  };

  return (
    <div>
      <Heading>{t("page.newForm.heading")}</Heading>
      <div>
        <FormProvider {...methods}>
          <Form
            onSubmit={onSubmit}
            actions={
              <Button type="submit">{t("form.new.fields.submit")}</Button>
            }
          >
            <TextField
              name="name"
              label={t("form.new.fields.name.label")}
              placeholder={t("form.new.fields.name.placehoder")}
            />
          </Form>
        </FormProvider>
      </div>
    </div>
  );
}
