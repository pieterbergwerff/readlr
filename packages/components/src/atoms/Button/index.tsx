// import libs
import type { ButtonHTMLAttributes } from "react";

// import components
import Box from "../Box";

// import utils
import cn from "@readlr/common-utils/cn";

// import types
import type { ButtonOwnProps } from "@readlr/validators/components/atoms/ButtonProps";

const variantStyles: Record<string, string> = {
  ghost: cn(
    "appearance-none border border-stroke-soft bg-surface-55",
    "rounded-[14px] px-2.5 py-2 inline-flex items-center gap-2",
    "cursor-pointer text-fg select-none whitespace-nowrap",
    "text-[13px] font-bold",
    "transition-all duration-150 ease-out",
    "hover:bg-surface-85 hover:border-stroke hover:-translate-y-px",
  ),
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonOwnProps {}

const Button = ({ variant = "primary", className, ...props }: ButtonProps) => (
  <Box
    component="button"
    data-variant={variant}
    className={cn(variantStyles[variant], className)}
    {...props}
  />
);

export default Button;
