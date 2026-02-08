// import libs
import type { ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

const Button = ({ variant = "primary", className, ...props }: ButtonProps) => (
  <button data-variant={variant} className={className} {...props} />
);

export default Button;
