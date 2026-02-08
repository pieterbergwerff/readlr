// import libs
import type { FormHTMLAttributes } from "react";

// import utils
import cn from "@readlr/common-utils/cn";

export type FormProps = FormHTMLAttributes<HTMLFormElement>;

const Form = ({ className, ...props }: FormProps) => (
  <form className={cn("grid gap-4", className)} {...props} />
);

export default Form;
