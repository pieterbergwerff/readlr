// import libs
import type { Metadata } from "next";

// import components
import ReaderLayout from "@readlr/components/ReaderLayout";
import Text from "@readlr/components/Text";

// import local
import { getCurrentUser } from "@/lib/dal";

export const metadata: Metadata = {
  title: "Reader \u2014 Readlr",
};

const sources = [
  { label: "All", count: 20 },
  { label: "Tech", count: 7 },
  { label: "Design", count: 4 },
  { label: "Newsletters", count: 5 },
  { label: "Personal", count: 3 },
  { label: "Saved", count: 2 },
];

const entries = [
  {
    id: "e1", feed: "Design Team", time: "09:14",
    title: "Design review \u2014 feedback & next steps",
    excerpt: "Updated spacing, toolbar states, and empty view\u2026",
    read: false, source: "Design Team", type: "RSS", published: "Today \u2022 09:14",
    content: (
      <>
        <Text className="mb-3.5">Scroll test: this pane is scrollable. Add more content here if you want to stress it.</Text>
        <Text className="mb-3.5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer at lectus vel nunc aliquet egestas. Donec dignissim, purus non bibendum convallis, nisi risus consequat metus, a commodo nisl eros sit amet justo.</Text>
        <Text className="mb-3.5">More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026</Text>
        <Text className="mb-3.5">More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026</Text>
        <Text className="mb-3.5">More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026 More\u2026</Text>
        <Text className="mb-0">End.</Text>
      </>
    ),
  },
  {
    id: "e2", feed: "Billing", time: "Yesterday",
    title: "Your invoice is ready",
    excerpt: "Invoice #1842 attached. Thanks for your business\u2026",
    read: true, source: "Billing", type: "JSON", published: "Yesterday \u2022 16:02",
    content: <Text>Short entry.</Text>,
  },
  {
    id: "e3", feed: "Maya", time: "Fri",
    title: "Weekend photos \u2014 full story",
    excerpt: "Intentionally long to validate reader scrolling\u2026",
    read: false, source: "Maya", type: "RSS", published: "Fri \u2022 14:18",
    content: (
      <>
        {Array.from({ length: 9 }, (_, i) => <Text key={i} className="mb-3.5">Lots of text\u2026</Text>)}
        <Text className="mb-0">End.</Text>
      </>
    ),
  },
  {
    id: "e4", feed: "Nina", time: "Mon",
    title: "Trip plan: updated itinerary",
    excerpt: "I reshuffled day 2 so we avoid the mid-day crowds\u2026",
    read: false, source: "Nina", type: "RSS", published: "Mon \u2022 10:30",
    content: <Text>I reshuffled day 2 so we avoid the mid-day crowds and hit the trail early.</Text>,
  },
  {
    id: "e5", feed: "Support", time: "Mon",
    title: "Ticket update: login issue resolved",
    excerpt: "We deployed a fix to the authentication gateway\u2026",
    read: true, source: "Support", type: "JSON", published: "Mon \u2022 09:15",
    content: <Text>We deployed a fix to the authentication gateway. Please try logging in again.</Text>,
  },
  {
    id: "e6", feed: "HR", time: "Sun",
    title: "Benefits enrollment ends soon",
    excerpt: "Please review your selections before the deadline\u2026",
    read: false, source: "HR", type: "RSS", published: "Sun \u2022 08:00",
    content: <Text>Please review your selections before the deadline on Friday.</Text>,
  },
  {
    id: "e7", feed: "Product", time: "Sun",
    title: "Spec review: settings panel",
    excerpt: "Confirm the empty-state copy and layout\u2026",
    read: true, source: "Product", type: "RSS", published: "Sun \u2022 14:22",
    content: <Text>Confirm the empty-state copy and layout before we hand off to engineering.</Text>,
  },
  {
    id: "e8", feed: "Alerts", time: "Sat",
    title: "New sign-in detected",
    excerpt: "We noticed a sign-in from a new device\u2026",
    read: false, source: "Alerts", type: "JSON", published: "Sat \u2022 22:10",
    content: <Text>We noticed a sign-in from a new device. If this wasn&apos;t you, please secure your account.</Text>,
  },
  {
    id: "e9", feed: "Calendar", time: "Sat",
    title: "Invite: Weekly sync",
    excerpt: "Accepted. Meeting details and dial-in link\u2026",
    read: true, source: "Calendar", type: "JSON", published: "Sat \u2022 11:00",
    content: <Text>Accepted. Meeting details and dial-in link attached.</Text>,
  },
  {
    id: "e10", feed: "Ops", time: "Fri",
    title: "Deployment completed",
    excerpt: "Release v2.8.1 is live in production\u2026",
    read: false, source: "Ops", type: "RSS", published: "Fri \u2022 17:45",
    content: <Text>Release v2.8.1 is live in production. All health checks passed.</Text>,
  },
  {
    id: "e11", feed: "Finance", time: "Thu",
    title: "Expense report approved",
    excerpt: "Reimbursement will process next cycle\u2026",
    read: true, source: "Finance", type: "JSON", published: "Thu \u2022 15:30",
    content: <Text>Reimbursement will process in the next billing cycle.</Text>,
  },
  {
    id: "e12", feed: "Docs", time: "Thu",
    title: "Update permissions",
    excerpt: "A folder you own needs access review\u2026",
    read: false, source: "Docs", type: "RSS", published: "Thu \u2022 09:00",
    content: <Text>A folder you own needs access review. Please update sharing settings.</Text>,
  },
];

const DashboardPage = async () => {
  const user = await getCurrentUser();

  const handleLogout = async () => {
    "use server";
    const { deleteSession } = await import("@/lib/auth/session");
    await deleteSession();
    const { redirect } = await import("next/navigation");
    redirect("/login");
  };

  return (
    <ReaderLayout
      userName={user.userName}
      sources={sources}
      entries={entries}
      onLogout={handleLogout}
    />
  );
};

export default DashboardPage;
