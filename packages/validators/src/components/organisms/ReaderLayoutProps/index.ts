import { z } from "zod";
import sourceSchema from "../../../shared/sourceSchema/index.js";
import entrySchema from "../../../shared/entrySchema/index.js";

const readerLayoutPropsSchema = z.object({
  userName: z.string(),
  sources: z.array(sourceSchema),
  entries: z.array(entrySchema),
});

export type ReaderLayoutOwnProps = z.infer<typeof readerLayoutPropsSchema>;

export default readerLayoutPropsSchema;
