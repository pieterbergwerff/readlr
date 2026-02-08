// import libs
import type { InputHTMLAttributes } from "react";

// import utils
import cn from "@readlr/common-utils/cn";

// import components
import Box from "../../atoms/Box";
import Icon from "../../atoms/Icon";

// import types
import type { SearchBarOwnProps } from "@readlr/validators/components/molecules/SearchBarProps";

interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type">, SearchBarOwnProps {}

const SearchBar = ({ wrapperClassName, className, ...props }: SearchBarProps) => (
  <Box
    className={cn(
      "relative w-full max-w-55 md:max-w-70 mx-auto",
      "transition-all duration-200 ease-out",
      "focus-within:max-w-full",
      wrapperClassName,
    )}
    role="search"
  >
    <Box
      component="span"
      className="absolute inset-y-0 left-0 flex items-center pl-2.75 pointer-events-none text-muted-2"
      aria-hidden="true"
    >
      <Icon type="search" />
    </Box>
    <input
      type="search"
      className={cn(
        "w-full py-2.25 pr-3 pl-8.5 rounded-[14px]",
        "border border-stroke-soft bg-surface-65 text-fg",
        "placeholder:text-muted-72",
        "focus:bg-surface-92 focus:border-accent-35 focus:outline-none",
        className,
      )}
      autoComplete="off"
      {...props}
    />
  </Box>
);

export default SearchBar;
