// import libs
import type { ReactNode } from "react";

// import components
import Box from "../../atoms/Box";

// import types
import type { EntryCardOwnProps } from "@readlr/validators/components/organisms/EntryCardProps";

interface EntryCardProps extends EntryCardOwnProps {
  children: ReactNode;
}

const EntryCard = ({ source, type, published, title, children }: EntryCardProps) => {
  const fields = [
    { label: "Source", value: source },
    { label: "Type", value: type },
    { label: "Published", value: published },
    { label: "Title", value: title },
  ];

  return (
    <article className="flex-1 min-h-0 max-w-245 rounded-[22px] border border-stroke-soft bg-surface-18 p-[18px] overflow-hidden grid grid-rows-[auto_1fr] gap-3.5">
      <Box className="grid gap-2.5 pb-3 border-b border-stroke-soft">
        {fields.map((field) => (
          <Box
            key={field.label}
            className="grid grid-cols-[110px_1fr] gap-2.5 items-baseline text-[13px]"
          >
            <Box className="text-muted text-right select-none font-extrabold">{field.label}</Box>
            <Box className="text-fg-86 wrap-break-word font-[750]">{field.value}</Box>
          </Box>
        ))}
      </Box>
      <Box className="min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain text-fg-86 text-sm leading-[1.65] pr-2 custom-scrollbar">
        {children}
      </Box>
    </article>
  );
};

export default EntryCard;
