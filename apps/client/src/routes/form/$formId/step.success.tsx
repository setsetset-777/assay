import { createFileRoute } from "@tanstack/react-router";
import { Success } from "@/views/StepSuccess";
import type { Form } from "@app/schemas";

export const Route = createFileRoute("/form/$formId/step/success")({
  staticData: {
    isSuccess: true,
  },
  loader: async ({
    parentMatchPromise,
  }): Promise<{
    stepIndex: number;
  }> => {
    const { loaderData } = await parentMatchPromise;
    const { steps } = loaderData as Form.Form;

    return {
      stepIndex: steps.length,
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <Success />;
}
