// import libs
import { z } from "zod";

// import local
import classNameSchema from "../../../shared/classNameSchema/index.js";

const searchBarPropsSchema = z.object({
  wrapperClassName: classNameSchema,
});

export type SearchBarOwnProps = z.infer<typeof searchBarPropsSchema>;

export default searchBarPropsSchema;
