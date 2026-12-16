import * as z from "zod";

export const adminSetupSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string(),
});

export type AdminSetupValues = z.infer<typeof adminSetupSchema>;
