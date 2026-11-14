import { getRouteApi, useParams } from "@tanstack/react-router";
import { deriveFromStepId } from "@/lib/form/step";

const formRoute = getRouteApi("/form/$formId");

export function useFormStep() {
  const { formId, stepId } = useParams({ strict: false });
  const { steps } = formRoute.useLoaderData();
  const isSuccess = stepId === "success";

  if (!formId) {
    throw Error("No form id found");
  }

  return {
    formId,
    stepId,
    steps,
    ...deriveFromStepId({
      isSuccess,
      steps,
      stepId,
    }),
  };
}
