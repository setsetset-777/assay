import { Form } from "@/components/form";
import { TextField } from "@/components/form/TextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { newFormSchema, type newFormValues } from "@packages/schemas";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FormProvider, useForm } from "react-hook-form";
import { api } from "@/lib/api";
import { Button } from "react-aria-components";
import { useTranslation } from "react-i18next";

export const Route = createFileRoute("/_app/form/new")({
  component: RouteComponent,
});

function RouteComponent() {
  const methods = useForm({
    resolver: zodResolver(newFormSchema),
  });
  const { t } = useTranslation();
  const navigate = useNavigate();

  const onSave = async (data: newFormValues) => {
    console.log("onSave", data);
    try {
      const { id } = await api.newForm({
        ...data,
      });
      navigate({ to: `/_app/form/${id}` });
    } catch (e) {
      console.error(`Could not create form: ${e}`);
    }
  };

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    console.log("onSubmit");
    return methods.handleSubmit(onSave)(e);
  };

  return (
    <div>
      <h1>Add form</h1>
      <div>
        <FormProvider {...methods}>
          <Form onSubmit={onSubmit}>
            <TextField
              name="name"
              label={t("form.new.fields.name.label")}
              placeholder={t("form.new.fields.name.placehoder")}
            />
            <Button type="submit">{t("form.new.fields.submit")}</Button>
          </Form>
        </FormProvider>
      </div>
    </div>
  );
}
