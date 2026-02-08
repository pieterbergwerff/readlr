// import libs
import { z } from "zod";

// import local
import classNameSchema from "../../../shared/classNameSchema/index.js";

const badgePropsSchema = z.object({
  count: z.number(),
  className: classNameSchema,
});

export type BadgeProps = z.infer<typeof badgePropsSchema>;

export default badgePropsSchema;
