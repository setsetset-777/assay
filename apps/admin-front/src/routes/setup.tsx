import { createFileRoute } from "@tanstack/react-router";
import { TextField } from "@/components/form/TextField";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { adminSetupSchema, type AdminSetupValues } from "@packages/schemas";
import { Button } from "@/components/Button";
import { Form } from "@/components/form";

export const Route = createFileRoute("/setup")({
  component: RouteComponent,
});

function RouteComponent() {
  const methods = useForm({
    resolver: zodResolver(adminSetupSchema),
  });

  const onSave: SubmitHandler<AdminSetupValues> = async (data) => {
    console.log("save", data);
  };

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    return methods.handleSubmit(onSave)(e);
  };

  return (
    <FormProvider {...methods}>
      <Form onSubmit={onSubmit} className="step">
        <TextField name="name" label="Name" />
        <TextField name="email" label="E-mail" />
        <TextField name="password" label="Password" />
        <Button type="submit">Submit</Button>
      </Form>
    </FormProvider>
  );
}
