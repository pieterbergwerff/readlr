// import libs
import { z } from "zod";

// import local
import classNameSchema from "../../../shared/classNameSchema/index.js";

const pillPropsSchema = z.object({
  active: z.boolean().optional(),
  className: classNameSchema,
});

export type PillOwnProps = z.infer<typeof pillPropsSchema>;

export default pillPropsSchema;
