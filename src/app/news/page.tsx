import type { Metadata } from "next";
import Link from "next/link";
import NewsList from "@/components/NewsList";

export const metadata: Metadata = {
  title: { absolute: "News | Qishan Chen" },
  description: "Academic visits, summer schools, and other news from Qishan Chen.",
};

export default function NewsPage() {
  return (
    <div className="archive">
      <header className="page-heading">
        <Link className="back-link" href="/#news">← Back to home</Link>
        <h1>News</h1>
      </header>
      <NewsList />
    </div>
  );
}
