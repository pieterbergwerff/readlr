// import libs
import type { ReactNode } from "react";

// import utils
import cn from "@readlr/common-utils/cn";

// import types
import type { SourceItemOwnProps } from "@readlr/validators/components/molecules/SourceItemProps";

interface SourceItemProps extends SourceItemOwnProps {
  children: ReactNode;
  onClick?: () => void;
}

const SourceItem = ({ children, count, selected, onClick }: SourceItemProps) => (
  <button
    className={cn(
      "flex items-center justify-between gap-2.5",
      "py-2.5 px-3 rounded-[14px]",
      "border border-transparent",
      "bg-surface-20 text-[13px] font-[750]",
      "transition-all duration-150 ease-out cursor-pointer",
      "hover:bg-surface-40 hover:border-stroke-soft",
      selected && "bg-linear-to-b from-accent-soft to-transparent !border-accent-35 shadow-[inset_0_0_0_1px_var(--blue-25)]",
    )}
    onClick={onClick}
    aria-current={selected ? "page" : undefined}
    type="button"
  >
    <span>{children}</span>
    <span
      className={cn(
        "tabular-nums text-xs text-muted",
        "py-[3px] px-2.5 rounded-full",
        "bg-stroke-25 border border-stroke-35",
        "shrink-0",
      )}
    >
      {count}
    </span>
  </button>
);

export default SourceItem;
