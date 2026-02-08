// import libs
import type { FormHTMLAttributes } from "react";

// import components
import Box from "../Box";

// import utils
import cn from "@readlr/common-utils/cn";

export type FormProps = FormHTMLAttributes<HTMLFormElement>;

const Form = ({ className, ...props }: FormProps) => (
  <Box component="form" className={cn("grid gap-4", className)} {...props} />
);

export default Form;
