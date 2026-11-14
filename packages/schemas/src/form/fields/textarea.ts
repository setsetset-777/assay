import * as z from "zod";

export const type = "textarea";

export const schema = z.object({
  name: z.string(),
  type: z.literal(type),
  label: z.string().optional(),
  required: z.boolean().optional(),
  placeholder: z.string().optional(),
  description: z.string().optional(),
  defaultValue: z.string().optional(),
});

export type Textarea = z.infer<typeof schema>;
