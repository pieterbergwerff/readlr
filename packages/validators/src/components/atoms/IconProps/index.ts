// import libs
import { z } from "zod";

// import local
import classNameSchema from "../../../shared/classNameSchema/index.js";

export const iconTypeSchema = z.enum([
  "compact",
  "moon",
  "clock",
  "sort",
  "share",
  "logout",
  "search",
]);

export type IconType = z.infer<typeof iconTypeSchema>;

const iconPropsSchema = z.object({
  type: iconTypeSchema,
  className: classNameSchema,
});

export type IconOwnProps = z.infer<typeof iconPropsSchema>;

export default iconPropsSchema;
