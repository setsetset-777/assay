import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { Step } from "@/views/Step";
import { StepSuccess } from "@/views/StepSuccess";
import { resolveStepIndex } from "@/lib/form/step";
import { clearSubmitted, hasSubmitted } from "@/lib/form/submission";

const SUCCESS_SLUG = "success";

const isSuccessFromStepId = (stepId: string) => stepId === SUCCESS_SLUG;

export const Route = createFileRoute("/form/$formId/step/$stepId")({
  beforeLoad: ({ params: { stepId, formId }, context: { form } }) => {
    if (isSuccessFromStepId(stepId)) {
      const isSubmited = hasSubmitted(formId);
      clearSubmitted(formId);
      if (!isSubmited) {
        throw redirect({
          to: "/form/$formId/step/$stepId",
          params: { formId: formId, stepId: form.steps[0].id },
          replace: true,
        });
      }
    }
  },
  loader: async ({ params, context }) => {
    const { steps } = context.form;
    const { stepId } = params;

    const isSuccess = isSuccessFromStepId(stepId);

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
  onLeave: ({ params }) => {
    clearSubmitted(params.formId);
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
