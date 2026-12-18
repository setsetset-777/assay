import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { TextField } from "@/components/form/TextField";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { adminSetupSchema, type AdminSetupValues } from "@packages/schemas";
import { Button } from "@/components/Button";
import { Form } from "@/components/form";
import { setup } from "@/lib/api";
import { setupGuard, setupStatusQuery } from "@/lib/setup";
import { useQueryClient } from "@tanstack/react-query";

export const Route = createFileRoute("/setup")({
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
    resolver: zodResolver(adminSetupSchema),
  });
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const onSave: SubmitHandler<AdminSetupValues> = async (data) => {
    try {
      await setup(data);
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
      <Form onSubmit={onSubmit} className="step">
        <TextField name="name" label="Name" />
        <TextField name="email" label="E-mail" />
        <TextField name="password" label="Password" type="password" />
        <Button type="submit">Submit</Button>
      </Form>
    </FormProvider>
  );
}
