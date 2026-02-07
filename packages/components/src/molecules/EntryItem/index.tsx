import cn from "@readlr/common-utils/cn";

interface EntryItemProps {
  feed: string;
  time: string;
  title: string;
  excerpt: string;
  read?: boolean;
  selected?: boolean;
  compact?: boolean;
  onClick?: () => void;
}

export default function EntryItem({
  feed,
  time,
  title,
  excerpt,
  selected,
  compact,
  onClick,
}: EntryItemProps) {
  return (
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
      <div
        className={cn(
          "grid gap-1.5 relative z-[1]",
          compact ? "py-2.5 px-3" : "py-3 px-3.5",
        )}
      >
        <div className="flex justify-between gap-2.5 items-baseline">
          <div className="font-[850] text-sm text-fg-86 overflow-hidden text-ellipsis whitespace-nowrap max-w-[220px]">
            {feed}
          </div>
          <div className="text-muted-2 text-[13px] whitespace-nowrap tabular-nums">{time}</div>
        </div>
        <div className="font-black text-base tracking-[-0.1px] overflow-hidden text-ellipsis whitespace-nowrap">
          {title}
        </div>
        <div className="text-muted text-[13px] overflow-hidden text-ellipsis whitespace-nowrap">
          {excerpt}
        </div>
      </div>
    </article>
  );
}
