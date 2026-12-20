import * as z from "zod";

export const newFormSchema = z.object({
  name: z.string("form.errors.required").trim().min(1, "form.errors.required"),
});

export type newFormValues = z.infer<typeof newFormSchema>;
