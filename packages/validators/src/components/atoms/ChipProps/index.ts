// import libs
import { z } from "zod";

// import local
import classNameSchema from "../../../shared/classNameSchema/index.js";

const chipPropsSchema = z.object({
  className: classNameSchema,
});

export type ChipOwnProps = z.infer<typeof chipPropsSchema>;

export default chipPropsSchema;
