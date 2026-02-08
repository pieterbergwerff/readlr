import { z } from "zod";
import sourceSchema from "../../../shared/sourceSchema/index.js";

const sourceItemPropsSchema = sourceSchema.pick({ count: true }).extend({
  selected: z.boolean().optional(),
});

export type SourceItemOwnProps = z.infer<typeof sourceItemPropsSchema>;

export default sourceItemPropsSchema;
