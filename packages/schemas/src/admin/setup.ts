import * as z from "zod";

export const adminSetupSchema = z.object({
  name: z.string("form.errors.required").trim().min(1, "form.errors.required"),
  email: z.email("form.errors.email.invalid").min(1, "form.errors.required"),
  password: z.string("form.errors.required").min(1, "form.errors.required"),
});

export type AdminSetupValues = z.infer<typeof adminSetupSchema>;
