// import libs
import type { LabelHTMLAttributes } from "react";

// import components
import Box from "../Box";

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

const Label = ({ className, ...props }: LabelProps) => (
  <Box component="label" className={className} {...props} />
);

export default Label;
