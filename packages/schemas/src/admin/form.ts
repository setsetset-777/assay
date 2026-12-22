import * as z from "zod";

export const formSchema = z.object({
  name: z.string("form.errors.required").trim().min(1, "form.errors.required"),
});
