import { type ComponentType } from "react";
import type { Form } from "@packages/schemas";
import { Textarea, TextField } from "./TextField";

export { Form } from "./Form";

const fieldComponents: Partial<{
  [T in Form.FieldType]: ComponentType<Form.FieldOf<T>>;
}> = {
  text: TextField,
  textarea: Textarea,
};

export function FieldRenderer(props: Form.Field) {
  const Comp = fieldComponents[props.type] as ComponentType<Form.Field>;
  return <Comp {...props} />;
}
