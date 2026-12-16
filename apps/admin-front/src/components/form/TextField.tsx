import {
  Input as AriaInput,
  TextField as AriaTextField,
  TextArea as AriaTextArea,
  type TextFieldProps as AriaTextFieldProps,
  type ValidationResult,
} from "react-aria-components/TextField";
import { Label, FieldError, Description } from "./Form";
import "./TextField.scss";
import {
  useController,
  useFormContext,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { useTranslation } from "react-i18next";

export interface TextFieldProps<
  T extends FieldValues = FieldValues,
> extends Omit<
  AriaTextFieldProps,
  "name" | "value" | "defaultValue" | "isInvalid"
> {
  name: FieldPath<T>;
  label?: string;
  description?: string;
  required?: boolean;
  errorMessage?: string | ((validation: ValidationResult) => string);
  placeholder?: string;
}

export function TextField<T extends FieldValues = FieldValues>({
  name,
  label,
  description,
  errorMessage,
  placeholder,
  required,
  ...props
}: TextFieldProps<T>) {
  const { control } = useFormContext<T>();
  const {
    field: { value, onChange, onBlur, ref },
    fieldState,
  } = useController({ name, control });
  const { t } = useTranslation();

  console.log(fieldState.error);

  return (
    <AriaTextField
      {...props}
      name={name}
      value={value ?? ""}
      isInvalid={fieldState.invalid}
      isRequired={required}
      onChange={onChange}
      onBlur={onBlur}
      className="field field--text"
    >
      {label && <Label>{label}</Label>}
      {description && <Description>{description}</Description>}
      <AriaInput
        ref={ref}
        className="input input--text"
        placeholder={placeholder}
      />
      <FieldError>
        {errorMessage ?? t(fieldState.error?.message as never)}
      </FieldError>
    </AriaTextField>
  );
}

export function Textarea<T extends FieldValues = FieldValues>({
  name,
  label,
  description,
  errorMessage,
  placeholder,
  required,
  ...props
}: TextFieldProps<T>) {
  const { control } = useFormContext<T>();
  const {
    field: { value, onChange, onBlur, ref },
    fieldState,
  } = useController({ name, control });

  return (
    <AriaTextField
      {...props}
      name={name}
      value={value ?? ""}
      isInvalid={fieldState.invalid}
      isRequired={required}
      onChange={onChange}
      onBlur={onBlur}
      className="field field--textarea"
    >
      <Label>{label}</Label>
      {description && <Description>{description}</Description>}
      <AriaTextArea
        ref={ref}
        className="input input--textarea"
        placeholder={placeholder}
      />
      <FieldError>{errorMessage ?? fieldState.error?.message}</FieldError>
    </AriaTextField>
  );
}
