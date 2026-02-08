// import libs
import type { ReactNode, SVGAttributes } from "react";

// import utils
import cn from "@readlr/common-utils/cn";

// import types
import type { IconType, IconOwnProps } from "@readlr/validators/components/atoms/IconProps";

const icons: Record<IconType, ReactNode> = {
  compact: (
    <path d="M6 8h12M6 12h12M6 16h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  ),
  moon: (
    <path d="M21 14.5A7.5 7.5 0 0 1 9.5 3a6.8 6.8 0 0 0 0 11.5A7.5 7.5 0 0 0 21 14.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  ),
  clock: (
    <>
      <path d="M12 21a9 9 0 1 0-9-9 9 9 0 0 0 9 9Z" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  sort: (
    <>
      <path d="M7 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M7 6h10l-2-2m2 2-2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  share: (
    <>
      <path d="M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 7l4-4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 13v6h14v-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </>
  ),
  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 17l5-5-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  search: (
    <>
      <path d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" stroke="currentColor" strokeWidth="2" />
      <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
};

interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, "type">, IconOwnProps {}

const Icon = ({ type, className, ...props }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={cn("w-4 h-4", className)} {...props}>
    {icons[type]}
  </svg>
);

export default Icon;
