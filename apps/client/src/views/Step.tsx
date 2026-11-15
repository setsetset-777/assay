import { useNavigate } from "@tanstack/react-router";
import {
  useFormContext,
  type SubmitErrorHandler,
  type SubmitHandler,
} from "react-hook-form";
import type { Form as FormType } from "@app/schemas";
import { FieldRenderer, Form } from "@/components/form";
import { Button } from "@/components/Button";
import { useFormStep } from "@/hooks/useFormStep";
import { postSubmit } from "@/api";
import { useTranslation } from "react-i18next";
import fr from "@/i18n/locales/fr";
import { toast } from "@/components/Toaster";

import "./Step.scss";

export function Step() {
  const {
    steps,
    step,
    stepIndex,
    formId,
    nextStepId,
    previousStepId,
    isLast,
    isFirst,
  } = useFormStep();

  const { t, i18n } = useTranslation();

  const navigate = useNavigate();
  const { trigger, handleSubmit } = useFormContext<FormType.Values>();

  const names = step.fields.map(({ name }) => name);

  const { title, i18n: setpI18n, fields } = step;

  const goTo = (n: number | string) => {
    navigate({
      to: "/form/$formId/step/$stepId",
      params: { formId, stepId: `${n}` },
    });
  };

  const onNext = async () => {
    if (isLast) return;
    const valid = await trigger(names);
    if (valid && nextStepId) {
      goTo(nextStepId);
    }
  };

  const onSave: SubmitHandler<FormType.Values> = async (data) => {
    if (!isLast) return;
    // Submit
    try {
      const response = await postSubmit({
        formId,
        data,
      });
      const result = await response.json();

      if (!result.ok) {
        throw new Error(result.details.code);
      }

      goTo("success");
    } catch (e) {
      const error = e as Error;
      const code = error.message as keyof typeof fr.translation.form.errors;

      console.log("error", error);

      toast({
        title: i18n.exists(`form.errors.${code}`)
          ? t(`form.errors.${code}`)
          : t("form.errors.global"),
        type: "critical",
      });
    }
  };

  const onInvalid: SubmitErrorHandler<FormType.Values> = (errors) => {
    const errorIndex = steps.findIndex(({ fields }) =>
      fields.some(({ name }) => name in errors),
    );
    if (
      errorIndex >= 0 &&
      errorIndex < stepIndex &&
      steps[errorIndex] &&
      steps[errorIndex].id
    ) {
      goTo(steps[errorIndex].id);
    }
  };

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    return isLast ? handleSubmit(onSave, onInvalid)(e) : onNext();
  };

  return (
    <Form onSubmit={onSubmit} className="step">
      <h1 className="step__title">{title}</h1>
      <div className="step__fields">
        {fields.map((props) => (
          <FieldRenderer key={props.name} {...props} />
        ))}
      </div>
      <div className="step__footer">
        <div>
          {!isFirst && (
            <Button
              className="step__button"
              type="button"
              variant="secondary"
              onClick={() => previousStepId && goTo(previousStepId)}
            >
              {setpI18n?.previous ?? t("form.actions.previous")}
            </Button>
          )}
        </div>
        <div>
          <Button className="step__button" type="submit" variant="primary">
            {setpI18n?.next ??
              (isLast ? t("form.actions.send") : t("form.actions.next"))}
          </Button>
        </div>
      </div>
    </Form>
  );
}
