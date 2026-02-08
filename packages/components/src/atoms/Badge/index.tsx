// import utils
import cn from "@readlr/common-utils/cn";

interface BadgeProps {
  count: number;
  className?: string;
}

const Badge = ({ count, className }: BadgeProps) => (
  <span
    className={cn(
      "tabular-nums text-xs text-muted",
      "py-[3px] px-2.5 rounded-full",
      "bg-stroke-25 border border-stroke-35",
      "shrink-0",
      className,
    )}
  >
    {count}
  </span>
);

export default Badge;
