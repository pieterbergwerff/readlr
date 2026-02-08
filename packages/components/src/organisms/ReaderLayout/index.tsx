"use client";

// import libs
import { useState, useCallback, type ReactNode } from "react";

// import utils
import cn from "@readlr/common-utils/cn";

// import components
import Avatar from "../../atoms/Avatar/index.js";
import Badge from "../../atoms/Badge/index.js";
import Box from "../../atoms/Box/index.js";
import Chip from "../../atoms/Chip/index.js";
import Icon from "../../atoms/Icon/index.js";
import IconButton from "../../atoms/IconButton/index.js";
import EntryCard from "../../organisms/EntryCard/index.js";
import EntryItem from "../../molecules/EntryItem/index.js";
import FetchStatus from "../../molecules/FetchStatus/index.js";
import Pill from "../../molecules/Pill/index.js";
import SearchBar from "../../molecules/SearchBar/index.js";
import SourceItem from "../../molecules/SourceItem/index.js";

/* ─── Types ─── */

interface Source {
  label: string;
  count: number;
}

interface Entry {
  id: string;
  feed: string;
  time: string;
  title: string;
  excerpt: string;
  read: boolean;
  source: string;
  type: string;
  published: string;
  content: ReactNode;
}

export interface ReaderLayoutProps {
  userName: string;
  sources: Source[];
  entries: Entry[];
  onLogout: () => void;
}

const ReaderLayout = ({ userName, sources, entries, onLogout }: ReaderLayoutProps) => {
  const [selectedEntryId, setSelectedEntryId] = useState(entries[0]?.id ?? "");
  const [selectedSource, setSelectedSource] = useState("All");
  const [isCompact, setIsCompact] = useState(false);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const currentEntry = entries.find((e) => e.id === selectedEntryId);
  const visibleEntries = showUnreadOnly ? entries.filter((e) => !e.read) : entries;

  const handleThemeToggle = useCallback(() => {
    const html = document.documentElement;
    if (html.hasAttribute("data-theme")) {
      html.removeAttribute("data-theme");
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      html.setAttribute("data-theme", prefersDark ? "light" : "dark");
    }
  }, []);

  return (
    <Box
      className="w-screen h-screen flex flex-col bg-white/18 backdrop-blur-[18px] overflow-hidden"
      role="application"
      aria-label="Reader"
    >
      {/* ── Toolbar ── */}
      <header
        className="shrink-0 grid grid-cols-[auto_1fr_auto] gap-2 md:gap-3 items-center px-2.5 md:px-3.5 py-2.5 border-b border-stroke-soft bg-linear-to-b from-panel-strong to-panel-2"
        role="toolbar"
        aria-label="Reader toolbar"
      >
        <Box className="inline-flex gap-2 items-center">
          <IconButton
            icon={<Icon type="compact" />}
            label="Compact"
            onClick={() => setIsCompact((v) => !v)}
            aria-label="Compact mode"
          />
        </Box>

        <SearchBar placeholder="Search feeds / entries" />

        <Box className="inline-flex gap-2 items-center">
          <IconButton
            icon={<Icon type="logout" />}
            label="Log out"
            onClick={onLogout}
            aria-label="Log out"
          />
          <IconButton
            icon={<Icon type="moon" />}
            label="Theme"
            onClick={handleThemeToggle}
            aria-label="Toggle theme"
          />
        </Box>
      </header>

      {/* ── Workspace ── */}
      <Box className="flex-1 min-h-0 flex overflow-hidden">
        {/* Sidebar */}
        <aside
          className="hidden lg:flex flex-col shrink-0 w-[var(--sidebar-w)] border-r border-stroke-soft bg-panel"
          aria-label="Sources"
        >
          <Box className="shrink-0 h-[var(--colhead-h)] p-3.5 border-b border-stroke-soft bg-panel-2 flex items-center gap-3 min-w-0 overflow-hidden">
            <Box className="flex gap-3 items-center min-w-0">
              <Avatar />
              <Box className="min-w-0 grid gap-0.5">
                <Box className="font-black text-lg tracking-[-0.1px]">{userName}</Box>
                <Box className="text-muted text-xs overflow-hidden text-ellipsis whitespace-nowrap">
                  Feeds &bull; {sources.length} sources
                </Box>
              </Box>
            </Box>
          </Box>

          <Box className="flex-1 min-h-0 flex flex-col overflow-hidden">
            <Box className="shrink-0 py-1.5 px-4 pb-2.5 font-black text-fg-78 tracking-[0.2px] text-base">
              Sources
            </Box>
            <nav className="flex-1 min-h-0 overflow-y-auto grid content-start gap-2 px-3.5 custom-scrollbar" aria-label="Feed sources">
              {sources.map((s) => (
                <SourceItem
                  key={s.label}
                  count={s.count}
                  selected={selectedSource === s.label}
                  onClick={() => setSelectedSource(s.label)}
                >
                  {s.label}
                </SourceItem>
              ))}
            </nav>
            <FetchStatus lastSync="11:07" />
          </Box>
        </aside>

        {/* ── Entry List ── */}
        <section
          className="flex-1 min-h-0 md:flex-none md:w-[var(--list-w)] md:border-r md:border-stroke-soft bg-panel flex flex-col overflow-hidden"
          aria-label="Entries"
        >
          <Box className="shrink-0 h-[var(--colhead-h)] p-3.5 border-b border-stroke-soft bg-panel-2 flex items-center justify-between gap-3 min-w-0 overflow-hidden">
            <Box className="inline-flex gap-2.5 items-center flex-wrap">
              <Pill
                icon={<Icon type="clock" />}
                active={showUnreadOnly}
                onClick={() => setShowUnreadOnly((v) => !v)}
              >
                Unread
              </Pill>
              <Pill icon={<Icon type="sort" />}>Date</Pill>
            </Box>
            <Badge count={visibleEntries.length} />
          </Box>

          <Box
            className={cn(
              "flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain p-3 custom-scrollbar",
              isCompact ? "space-y-2" : "space-y-3",
            )}
            role="list"
            aria-label="Entry list"
          >
            {visibleEntries.map((entry) => (
              <EntryItem
                key={entry.id}
                feed={entry.feed}
                time={entry.time}
                title={entry.title}
                excerpt={entry.excerpt}
                read={entry.read}
                selected={selectedEntryId === entry.id}
                compact={isCompact}
                onClick={() => setSelectedEntryId(entry.id)}
              />
            ))}
          </Box>
        </section>

        {/* ── Reader Panel ── */}
        <section
          className="hidden md:flex flex-col flex-1 min-h-0 overflow-hidden bg-panel-92"
          aria-label="Reader view"
        >
          {currentEntry && (
            <>
              <Box className="shrink-0 h-[var(--colhead-h)] p-3.5 border-b border-stroke-soft bg-panel-2 flex items-center justify-between gap-3 min-w-0 overflow-hidden">
                <Box className="grid gap-2.5 min-w-0">
                  <h1 className="m-0 text-[22px] font-black tracking-[-0.2px] overflow-hidden text-ellipsis whitespace-nowrap max-w-[52vw]">
                    {currentEntry.title}
                  </h1>
                  <Box className="inline-flex gap-2.5 items-center flex-wrap text-muted text-[13px] font-[750] min-w-0">
                    <Chip icon={<Icon type="clock" />}>{currentEntry.published}</Chip>
                    <Chip>Source: {selectedSource}</Chip>
                  </Box>
                </Box>
                <Box className="inline-flex gap-2.5 items-center justify-end shrink-0">
                  <IconButton icon={<Icon type="share" />} label="Share" aria-label="Share" />
                </Box>
              </Box>

              <Box className="flex-1 min-h-0 overflow-y-auto p-[18px] custom-scrollbar flex">
                <EntryCard
                  source={currentEntry.source}
                  type={currentEntry.type}
                  published={currentEntry.published}
                  title={currentEntry.title}
                >
                  {currentEntry.content}
                </EntryCard>
              </Box>
            </>
          )}
        </section>
      </Box>
    </Box>
  );
};

export default ReaderLayout;
