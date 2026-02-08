// import libs
import type { ElementType, HTMLAttributes } from "react";

export interface BoxProps extends HTMLAttributes<HTMLElement> {
  component?: ElementType;
}

const Box = ({ component: Component = "div", ...props }: BoxProps) => (
  <Component {...props} />
);

export default Box;
