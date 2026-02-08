// import utils
import cn from "@readlr/common-utils/cn";

// import components
import Box from "../../atoms/Box";

// import types
import type { EntryItemProps as EntryItemBaseProps } from "@readlr/validators/components/molecules/EntryItemProps";

interface EntryItemProps extends EntryItemBaseProps {
  onClick?: () => void;
}

const EntryItem = ({
  feed,
  time,
  title,
  excerpt,
  selected,
  compact,
  onClick,
}: EntryItemProps) => (
  <article
    className={cn(
      "relative rounded-[18px] border border-stroke-soft",
      "bg-surface-20 overflow-hidden cursor-pointer",
      "transition-all duration-150 ease-out",
      "hover:bg-surface-32 hover:border-stroke hover:-translate-y-px",
      selected && "bg-linear-to-b from-accent-soft to-transparent !border-accent-35 shadow-[inset_0_0_0_1px_var(--blue-25)]",
    )}
    role="listitem"
    onClick={onClick}
  >
    <Box
      className={cn(
        "grid gap-1.5 relative z-[1]",
        compact ? "py-2.5 px-3" : "py-3 px-3.5",
      )}
    >
      <Box className="flex justify-between gap-2.5 items-baseline">
        <Box className="font-[850] text-sm text-fg-86 overflow-hidden text-ellipsis whitespace-nowrap max-w-[220px]">
          {feed}
        </Box>
        <Box className="text-muted-2 text-[13px] whitespace-nowrap tabular-nums">{time}</Box>
      </Box>
      <Box className="font-black text-base tracking-[-0.1px] overflow-hidden text-ellipsis whitespace-nowrap">
        {title}
      </Box>
      <Box className="text-muted text-[13px] overflow-hidden text-ellipsis whitespace-nowrap">
        {excerpt}
      </Box>
    </Box>
  </article>
);

export default EntryItem;
