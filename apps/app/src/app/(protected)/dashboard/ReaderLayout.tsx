"use client";

import { useState, useCallback } from "react";
import cn from "@readlr/common-utils/cn";
import IconButton from "@readlr/components/IconButton";
import SearchBar from "@readlr/components/SearchBar";
import Avatar from "@readlr/components/Avatar";
import SourceItem from "@readlr/components/SourceItem";
import FetchStatus from "@readlr/components/FetchStatus";
import Pill from "@readlr/components/Pill";
import Badge from "@readlr/components/Badge";
import EntryItem from "@readlr/components/EntryItem";
import Chip from "@readlr/components/Chip";
import EntryCard from "@readlr/components/EntryCard";

/* ─── Icons ─── */

const CompactIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
    <path d="M6 8h12M6 12h12M6 16h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const MoonIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
    <path d="M21 14.5A7.5 7.5 0 0 1 9.5 3a6.8 6.8 0 0 0 0 11.5A7.5 7.5 0 0 0 21 14.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

const ClockIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
    <path d="M12 21a9 9 0 1 0-9-9 9 9 0 0 0 9 9Z" stroke="currentColor" strokeWidth="2" />
    <path d="M12 7v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const SortIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
    <path d="M7 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M7 6h10l-2-2m2 2-2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ShareIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
    <path d="M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M8 7l4-4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 13v6h14v-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

const LogoutIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 17l5-5-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── Sample Data ─── */

const sources = [
  { label: "All", count: 20 },
  { label: "Tech", count: 7 },
  { label: "Design", count: 4 },
  { label: "Newsletters", count: 5 },
  { label: "Personal", count: 3 },
  { label: "Saved", count: 2 },
];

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
  content: string[];
}

const entries: Entry[] = [
  {
    id: "e1", feed: "Design Team", time: "09:14",
    title: "Design review \u2014 feedback & next steps",
    excerpt: "Updated spacing, toolbar states, and empty view\u2026",
    read: false, source: "Design Team", type: "RSS", published: "Today \u2022 09:14",
    content: [
      "Scroll test: this pane is scrollable. Add more content here if you want to stress it.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer at lectus vel nunc aliquet egestas. Donec dignissim, purus non bibendum convallis, nisi risus consequat metus, a commodo nisl eros sit amet justo.",
      "More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026",
      "More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026",
      "More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026",
      "End.",
    ],
  },
  {
    id: "e2", feed: "Billing", time: "Yesterday",
    title: "Your invoice is ready",
    excerpt: "Invoice #1842 attached. Thanks for your business\u2026",
    read: true, source: "Billing", type: "JSON", published: "Yesterday \u2022 16:02",
    content: ["Short entry."],
  },
  {
    id: "e3", feed: "Maya", time: "Fri",
    title: "Weekend photos \u2014 full story",
    excerpt: "Intentionally long to validate reader scrolling\u2026",
    read: false, source: "Maya", type: "RSS", published: "Fri \u2022 14:18",
    content: [
      "Lots of text\u2026", "Lots of text\u2026", "Lots of text\u2026", "Lots of text\u2026",
      "Lots of text\u2026", "Lots of text\u2026", "Lots of text\u2026", "Lots of text\u2026",
      "Lots of text\u2026", "End.",
    ],
  },
  {
    id: "e4", feed: "Nina", time: "Mon",
    title: "Trip plan: updated itinerary",
    excerpt: "I reshuffled day 2 so we avoid the mid-day crowds\u2026",
    read: false, source: "Nina", type: "RSS", published: "Mon \u2022 10:30",
    content: ["I reshuffled day 2 so we avoid the mid-day crowds and hit the trail early."],
  },
  {
    id: "e5", feed: "Support", time: "Mon",
    title: "Ticket update: login issue resolved",
    excerpt: "We deployed a fix to the authentication gateway\u2026",
    read: true, source: "Support", type: "JSON", published: "Mon \u2022 09:15",
    content: ["We deployed a fix to the authentication gateway. Please try logging in again."],
  },
  {
    id: "e6", feed: "HR", time: "Sun",
    title: "Benefits enrollment ends soon",
    excerpt: "Please review your selections before the deadline\u2026",
    read: false, source: "HR", type: "RSS", published: "Sun \u2022 08:00",
    content: ["Please review your selections before the deadline on Friday."],
  },
  {
    id: "e7", feed: "Product", time: "Sun",
    title: "Spec review: settings panel",
    excerpt: "Confirm the empty-state copy and layout\u2026",
    read: true, source: "Product", type: "RSS", published: "Sun \u2022 14:22",
    content: ["Confirm the empty-state copy and layout before we hand off to engineering."],
  },
  {
    id: "e8", feed: "Alerts", time: "Sat",
    title: "New sign-in detected",
    excerpt: "We noticed a sign-in from a new device\u2026",
    read: false, source: "Alerts", type: "JSON", published: "Sat \u2022 22:10",
    content: ["We noticed a sign-in from a new device. If this wasn't you, please secure your account."],
  },
  {
    id: "e9", feed: "Calendar", time: "Sat",
    title: "Invite: Weekly sync",
    excerpt: "Accepted. Meeting details and dial-in link\u2026",
    read: true, source: "Calendar", type: "JSON", published: "Sat \u2022 11:00",
    content: ["Accepted. Meeting details and dial-in link attached."],
  },
  {
    id: "e10", feed: "Ops", time: "Fri",
    title: "Deployment completed",
    excerpt: "Release v2.8.1 is live in production\u2026",
    read: false, source: "Ops", type: "RSS", published: "Fri \u2022 17:45",
    content: ["Release v2.8.1 is live in production. All health checks passed."],
  },
  {
    id: "e11", feed: "Finance", time: "Thu",
    title: "Expense report approved",
    excerpt: "Reimbursement will process next cycle\u2026",
    read: true, source: "Finance", type: "JSON", published: "Thu \u2022 15:30",
    content: ["Reimbursement will process in the next billing cycle."],
  },
  {
    id: "e12", feed: "Docs", time: "Thu",
    title: "Update permissions",
    excerpt: "A folder you own needs access review\u2026",
    read: false, source: "Docs", type: "RSS", published: "Thu \u2022 09:00",
    content: ["A folder you own needs access review. Please update sharing settings."],
  },
];

/* ─── Component ─── */

interface ReaderLayoutProps {
  userName: string;
}

export default function ReaderLayout({ userName }: ReaderLayoutProps) {
  const [selectedEntryId, setSelectedEntryId] = useState("e1");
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
    <div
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
        <div className="inline-flex gap-2 items-center">
          <IconButton
            icon={CompactIcon}
            label="Compact"
            onClick={() => setIsCompact((v) => !v)}
            aria-label="Compact mode"
          />
        </div>

        <SearchBar placeholder="Search feeds / entries" />

        <div className="inline-flex gap-2 items-center">
          <IconButton
            icon={LogoutIcon}
            label="Log out"
            onClick={() => {
              fetch("/api/auth/logout", { method: "POST" }).then(() => {
                window.location.href = "/login";
              });
            }}
            aria-label="Log out"
          />
          <IconButton
            icon={MoonIcon}
            label="Theme"
            onClick={handleThemeToggle}
            aria-label="Toggle theme"
          />
        </div>
      </header>

      {/* ── Workspace ── */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Sidebar */}
        <aside
          className="hidden lg:flex flex-col shrink-0 w-[var(--sidebar-w)] border-r border-stroke-soft bg-panel"
          aria-label="Sources"
        >
          <div className="shrink-0 h-[var(--colhead-h)] p-3.5 border-b border-stroke-soft bg-panel-2 flex items-center gap-3 min-w-0 overflow-hidden">
            <div className="flex gap-3 items-center min-w-0">
              <Avatar />
              <div className="min-w-0 grid gap-0.5">
                <div className="font-black text-lg tracking-[-0.1px]">{userName}</div>
                <div className="text-muted text-xs overflow-hidden text-ellipsis whitespace-nowrap">
                  Feeds &bull; {sources.length} sources
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            <div className="shrink-0 py-1.5 px-4 pb-2.5 font-black text-fg-78 tracking-[0.2px] text-base">
              Sources
            </div>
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
          </div>
        </aside>

        {/* ── Entry List ── */}
        <section
          className="flex-1 min-h-0 md:flex-none md:w-[var(--list-w)] md:border-r md:border-stroke-soft bg-panel flex flex-col overflow-hidden"
          aria-label="Entries"
        >
          <div className="shrink-0 h-[var(--colhead-h)] p-3.5 border-b border-stroke-soft bg-panel-2 flex items-center justify-between gap-3 min-w-0 overflow-hidden">
            <div className="inline-flex gap-2.5 items-center flex-wrap">
              <Pill
                icon={ClockIcon}
                active={showUnreadOnly}
                onClick={() => setShowUnreadOnly((v) => !v)}
              >
                Unread
              </Pill>
              <Pill icon={SortIcon}>Date</Pill>
            </div>
            <Badge count={visibleEntries.length} />
          </div>

          <div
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
          </div>
        </section>

        {/* ── Reader Panel ── */}
        <section
          className="hidden md:flex flex-col flex-1 min-h-0 overflow-hidden bg-panel-92"
          aria-label="Reader view"
        >
          {currentEntry && (
            <>
              <div className="shrink-0 h-[var(--colhead-h)] p-3.5 border-b border-stroke-soft bg-panel-2 flex items-center justify-between gap-3 min-w-0 overflow-hidden">
                <div className="grid gap-2.5 min-w-0">
                  <h1 className="m-0 text-[22px] font-black tracking-[-0.2px] overflow-hidden text-ellipsis whitespace-nowrap max-w-[52vw]">
                    {currentEntry.title}
                  </h1>
                  <div className="inline-flex gap-2.5 items-center flex-wrap text-muted text-[13px] font-[750] min-w-0">
                    <Chip icon={ClockIcon}>{currentEntry.published}</Chip>
                    <Chip>Source: {selectedSource}</Chip>
                  </div>
                </div>
                <div className="inline-flex gap-2.5 items-center justify-end shrink-0">
                  <IconButton icon={ShareIcon} label="Share" aria-label="Share" />
                </div>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto p-[18px] custom-scrollbar flex">
                <EntryCard
                  source={currentEntry.source}
                  type={currentEntry.type}
                  published={currentEntry.published}
                  title={currentEntry.title}
                >
                  {currentEntry.content.map((p, i) => (
                    <p key={i} className="mb-3.5 last:mb-0">
                      {p}
                    </p>
                  ))}
                </EntryCard>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
