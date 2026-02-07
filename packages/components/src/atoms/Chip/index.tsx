import type { ReactNode } from "react";
import cn from "@readlr/common-utils/cn";

interface ChipProps {
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Chip({ icon, children, className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2",
        "py-2 px-3 rounded-full",
        "border border-stroke-soft bg-surface-35",
        "min-w-0",
        className,
      )}
    >
      {icon && (
        <span className="w-4 h-4 inline-block text-muted" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
