import * as z from "zod";
import { setupSchema } from "./setup";
import { loginSchema } from "./login";
import { formSchema } from "./form";

export const adminSchemas = {
  setup: setupSchema,
  login: loginSchema,
  form: formSchema,
};

export namespace AdminValues {
  export type Setup = z.infer<typeof setupSchema>;
  export type Login = z.infer<typeof loginSchema>;
  export type Form = z.infer<typeof formSchema>;
}
