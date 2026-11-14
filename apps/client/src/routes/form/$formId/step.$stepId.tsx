import { createFileRoute, notFound } from "@tanstack/react-router";
import { Step } from "@/views/Step";
import { StepSuccess } from "@/views/StepSuccess";
import { resolveStepIndex } from "@/lib/form/step";

export const Route = createFileRoute("/form/$formId/step/$stepId")({
  loader: async ({ params, context }) => {
    const { steps } = context.form;
    const { stepId } = params;

    const isSuccess = stepId === "success";

    const index = resolveStepIndex({
      isSuccess,
      steps,
      stepId,
    });

    if (index < 0) throw notFound();

    return {
      isSuccess,
    };
  },
  component: StepComponent,
  notFoundComponent: () => {
    return <div>Step not found</div>;
  },
});

function StepComponent() {
  const { isSuccess } = Route.useLoaderData();

  if (isSuccess) {
    return <StepSuccess />;
  }

  return <Step />;
}
