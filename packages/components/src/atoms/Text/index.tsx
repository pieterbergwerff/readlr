// import libs
import type { HTMLAttributes } from "react";

// import components
import Box from "../Box";

export type TextProps = HTMLAttributes<HTMLParagraphElement>;

const Text = ({ className, ...props }: TextProps) => (
  <Box component="p" className={className} {...props} />
);

export default Text;
