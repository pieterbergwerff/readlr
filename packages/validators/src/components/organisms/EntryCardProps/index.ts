import { z } from "zod";
import entrySchema from "../../../shared/entrySchema/index.js";

const entryCardPropsSchema = entrySchema.pick({
  source: true,
  type: true,
  published: true,
  title: true,
});

export type EntryCardOwnProps = z.infer<typeof entryCardPropsSchema>;

export default entryCardPropsSchema;
