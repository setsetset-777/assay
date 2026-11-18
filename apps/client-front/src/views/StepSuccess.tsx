import { useTranslation } from "react-i18next";
import SuccessSvg from "@/assets/svgs/icons/success.svg?react";
import { TextBlock } from "@/components/form/TextBlock";
import "./Step.scss";

export function StepSuccess() {
  const { t } = useTranslation();

  return (
    <div className="step step--success">
      <div className="step__success-icon">
        <SuccessSvg />
      </div>
      <TextBlock value={t("form.success.body")} />
    </div>
  );
}
