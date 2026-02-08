// import libs
import { z } from "zod";

// import local
import classNameSchema from "../../../shared/classNameSchema/index.js";

const avatarPropsSchema = z.object({
  className: classNameSchema,
});

export type AvatarProps = z.infer<typeof avatarPropsSchema>;

export default avatarPropsSchema;
