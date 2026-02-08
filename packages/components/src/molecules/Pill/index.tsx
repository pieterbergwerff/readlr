// import libs
import type { ReactNode } from "react";

// import utils
import cn from "@readlr/common-utils/cn";

// import types
import type { PillOwnProps } from "@readlr/validators/components/molecules/PillProps";

interface PillProps extends PillOwnProps {
  icon?: ReactNode;
  children: ReactNode;
  onClick?: () => void;
}

const Pill = ({ icon, children, onClick, active, className }: PillProps) => (
  <button
    className={cn(
      "inline-flex gap-2 items-center",
      "py-[9px] px-3 rounded-full",
      "border border-stroke-soft bg-surface-45",
      "text-fg-78 cursor-pointer select-none",
      "font-extrabold text-sm",
      "transition-all duration-150 ease-out",
      "hover:bg-surface-70 hover:border-stroke",
      active && "bg-accent-soft !border-accent-35",
      className,
    )}
    onClick={onClick}
    type="button"
  >
    {icon && (
      <span className="w-4 h-4 inline-block text-muted" aria-hidden="true">
        {icon}
      </span>
    )}
    {children}
  </button>
);

export default Pill;
