import * as z from "zod";

export const adminLoginSchema = z.object({
  email: z.email("form.errors.email.invalid").min(1, "form.errors.required"),
  password: z.string("form.errors.required").min(1, "form.errors.required"),
});

export type AdminLoginValues = z.infer<typeof adminLoginSchema>;
