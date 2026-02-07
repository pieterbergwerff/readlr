import cn from "@readlr/common-utils/cn";

interface BadgeProps {
  count: number;
  className?: string;
}

export default function Badge({ count, className }: BadgeProps) {
  return (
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
}
