import type { InputHTMLAttributes } from "react";
import cn from "@readlr/common-utils/cn";

interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  wrapperClassName?: string;
}

export default function SearchBar({ wrapperClassName, className, ...props }: SearchBarProps) {
  return (
    <div
      className={cn(
        "relative w-full max-w-[220px] md:max-w-[280px] mx-auto",
        "transition-all duration-200 ease-out",
        "focus-within:max-w-full",
        wrapperClassName,
      )}
      role="search"
    >
      <span
        className="absolute inset-y-0 left-0 flex items-center pl-[11px] pointer-events-none text-muted-2"
        aria-hidden="true"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
          <path
            d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M16.5 16.5 21 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <input
        type="search"
        className={cn(
          "w-full py-[9px] pr-3 pl-[34px] rounded-[14px]",
          "border border-stroke-soft bg-surface-65 text-fg",
          "placeholder:text-muted-72",
          "focus:bg-surface-92 focus:border-accent-35 focus:outline-none",
          className,
        )}
        autoComplete="off"
        {...props}
      />
    </div>
  );
}
