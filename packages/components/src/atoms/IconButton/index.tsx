// import libs
import type { ReactNode } from "react";

// import components
import Box from "../Box";
import Button, { type ButtonProps } from "../Button";

// import types
import type { IconButtonOwnProps } from "@readlr/validators/components/atoms/IconButtonProps";

interface IconButtonProps extends ButtonProps, IconButtonOwnProps {
  icon: ReactNode;
}

const IconButton = ({ icon, label, className, ...props }: IconButtonProps) => (
  <Button variant="ghost" className={className} {...props}>
    <Box component="span" className="w-4 h-4 inline-block text-muted" aria-hidden="true">
      {icon}
    </Box>
    {label && <Box component="span" className="hidden md:inline">{label}</Box>}
  </Button>
);

export default IconButton;
