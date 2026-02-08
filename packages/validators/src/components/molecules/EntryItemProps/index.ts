import { z } from "zod";
import entrySchema from "../../../shared/entrySchema/index.js";

const entryItemPropsSchema = entrySchema
  .pick({ feed: true, time: true, title: true, excerpt: true, read: true })
  .extend({
    selected: z.boolean().optional(),
    compact: z.boolean().optional(),
  });

export type EntryItemProps = z.infer<typeof entryItemPropsSchema>;

export default entryItemPropsSchema;
