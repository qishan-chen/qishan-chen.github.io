import type { Metadata } from "next";
import Link from "next/link";
import NoteList from "@/components/NoteList";

export const metadata: Metadata = {
  title: "Notes | Qishan Chen",
  description: "Study notes on mathematics and theoretical computer science by Qishan Chen.",
};

export default function NotesIndex() {
  return (
    <div className="archive">
      <header className="page-heading">
        <Link href="/#notes" className="back-link">← Back to home</Link>
        <h1>Notes</h1>
        <p>My study notes in mathematics and theoretical computer science.</p>
      </header>
      <NoteList />
    </div>
  );
}
