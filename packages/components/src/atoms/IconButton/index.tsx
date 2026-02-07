import type { ButtonHTMLAttributes, ReactNode } from "react";
import cn from "@readlr/common-utils/cn";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label?: string;
}

export default function IconButton({ icon, label, className, ...props }: IconButtonProps) {
  return (
    <button
      className={cn(
        "appearance-none border border-stroke-soft bg-surface-55",
        "rounded-[14px] px-2.5 py-2 inline-flex items-center gap-2",
        "cursor-pointer text-fg select-none whitespace-nowrap",
        "text-[13px] font-bold",
        "transition-all duration-150 ease-out",
        "hover:bg-surface-85 hover:border-stroke hover:-translate-y-px",
        className,
      )}
      {...props}
    >
      <span className="w-4 h-4 inline-block text-muted" aria-hidden="true">
        {icon}
      </span>
      {label && <span className="hidden md:inline">{label}</span>}
    </button>
  );
}
