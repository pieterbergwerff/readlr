// import components
import Box from "../Box";

// import utils
import cn from "@readlr/common-utils/cn";

// import types
import type { BadgeProps } from "@readlr/validators/components/atoms/BadgeProps";

const Badge = ({ count, className }: BadgeProps) => (
  <Box
    component="span"
    className={cn(
      "tabular-nums text-xs text-muted",
      "py-[3px] px-2.5 rounded-full",
      "bg-stroke-25 border border-stroke-35",
      "shrink-0",
      className,
    )}
  >
    {count}
  </Box>
);

export default Badge;
