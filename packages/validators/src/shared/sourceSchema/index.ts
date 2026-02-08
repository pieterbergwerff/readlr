import { z } from "zod";

const sourceSchema = z.object({
  label: z.string(),
  count: z.number(),
});

export type Source = z.infer<typeof sourceSchema>;

export default sourceSchema;
