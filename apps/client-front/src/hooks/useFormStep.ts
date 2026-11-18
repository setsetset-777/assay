import { getRouteApi, useParams } from "@tanstack/react-router";
import { deriveFromStepId } from "@/lib/form/step";

const formRoute = getRouteApi("/form/$formId");
const stepRoute = getRouteApi("/form/$formId/step/$stepId");

export function useFormStep() {
  const { formId, stepId } = useParams({ strict: false });
  const { steps, version } = formRoute.useLoaderData();
  const { isSuccess } = stepRoute.useLoaderData();

  if (!formId) {
    throw Error("No form id found");
  }

  return {
    formId,
    stepId,
    steps,
    version,
    ...deriveFromStepId({
      isSuccess,
      steps,
      stepId,
    }),
  };
}
