// import libs
import { z } from "zod";

const classNameSchema = z.string().optional();

export type ClassName = z.infer<typeof classNameSchema>;

export default classNameSchema;
