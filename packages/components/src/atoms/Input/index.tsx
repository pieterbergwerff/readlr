// import libs
import type { InputHTMLAttributes } from "react";

// import components
import Box from "../Box";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

const Input = ({ className, ...props }: InputProps) => (
  <Box component="input" className={className} {...props} />
);

export default Input;
