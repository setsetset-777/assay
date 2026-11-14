import * as z from "zod";

export const type = "textblock";

export const schema = z.object({
  name: z.string(),
  type: z.literal(type),
  value: z.string(),
});

export type Textblock = z.infer<typeof schema>;
