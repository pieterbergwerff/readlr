import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/dal";
import ReaderLayout from "./ReaderLayout";

export const metadata: Metadata = {
  title: "Reader — Readlr",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  return <ReaderLayout userName={user.userName} />;
}
