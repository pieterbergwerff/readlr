// import utils
import cn from "@readlr/common-utils/cn";

// import types
import type { AvatarProps } from "@readlr/validators/components/atoms/AvatarProps";

// import components
import Box from "../Box";

const Avatar = ({ className }: AvatarProps) => (
  <Box
    className={cn(
      "w-10 h-10 rounded-[14px] shrink-0",
      "bg-linear-to-br from-[rgba(10,132,255,0.85)] to-[rgba(52,199,89,0.75)]",
      "shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
      className,
    )}
    aria-hidden="true"
  />
);

export default Avatar;
