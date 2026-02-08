import { z } from "zod";

const entrySchema = z.object({
  id: z.string(),
  feed: z.string(),
  time: z.string(),
  title: z.string(),
  excerpt: z.string(),
  read: z.boolean(),
  source: z.string(),
  type: z.string(),
  published: z.string(),
});

export type Entry = z.infer<typeof entrySchema>;

export default entrySchema;
