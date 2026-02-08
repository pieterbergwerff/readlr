// import libs
import type { ReactNode } from "react";

// import components
import Box from "../Box";

// import utils
import cn from "@readlr/common-utils/cn";

// import types
import type { ChipOwnProps } from "@readlr/validators/components/atoms/ChipProps";

interface ChipProps extends ChipOwnProps {
  icon?: ReactNode;
  children: ReactNode;
}

const Chip = ({ icon, children, className }: ChipProps) => (
  <Box
    component="span"
    className={cn(
      "inline-flex items-center gap-2",
      "py-2 px-3 rounded-full",
      "border border-stroke-soft bg-surface-35",
      "min-w-0",
      className,
    )}
  >
    {icon && (
      <Box component="span" className="w-4 h-4 inline-block text-muted" aria-hidden="true">
        {icon}
      </Box>
    )}
    {children}
  </Box>
);

export default Chip;
