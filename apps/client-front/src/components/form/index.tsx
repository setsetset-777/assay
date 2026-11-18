import { type ComponentType } from "react";
import type { Form } from "@packages/schemas";
import { TextField, Textarea } from "./TextField";
import { useController, type FieldValues } from "react-hook-form";
import { TextBlock } from "./TextBlock";
import { useTranslation } from "react-i18next";

export { Form } from "./Form";

const RhfTextField = (props: Form.FieldOf<"text">) => {
  const {
    field: { value, onChange, onBlur, ref },
    fieldState: { invalid, error },
  } = useController<FieldValues>({ name: props.name });
  const { t } = useTranslation();

  return (
    <TextField
      {...props}
      value={value ?? ""}
      onChange={onChange}
      onBlur={onBlur}
      inputRef={ref}
      isInvalid={invalid}
      errorMessage={t(error?.message as never)}
    />
  );
};

const RhfTextarea = (props: Form.FieldOf<"textarea">) => {
  const {
    field: { value, onChange, onBlur, ref },
    fieldState: { invalid, error },
  } = useController<FieldValues>({ name: props.name });
  const { t } = useTranslation();

  return (
    <Textarea
      {...props}
      value={value ?? ""}
      onChange={onChange}
      onBlur={onBlur}
      inputRef={ref}
      isInvalid={invalid}
      errorMessage={t(error?.message as never)}
    />
  );
};

const fieldComponents: Partial<{
  [T in Form.FieldType]: ComponentType<Form.FieldOf<T>>;
}> = {
  text: RhfTextField,
  textarea: RhfTextarea,
  textblock: TextBlock,
};

export function FieldRenderer(props: Form.Field) {
  const Comp = fieldComponents[props.type] as ComponentType<Form.Field>;
  return <Comp {...props} />;
}
