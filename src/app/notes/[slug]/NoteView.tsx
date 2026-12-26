import Link from "next/link";
import { NoteTopics, Updating } from "@/components/NoteList";
import PdfReader from "@/components/PdfReader";
import type { Note } from "@/data/notes";

export default function NoteView({ note }: { note: Note }) {
  return (
    <article className="archive reader">
      <header className="page-heading">
        <Link href="/notes" className="back-link">← All notes</Link>
        <h1>{note.title}</h1>
        <p>{note.desc}</p>
        {note.status === "draft" && <Updating />}
        <div className="note-details">
          <NoteTopics note={note} />
          <span className="file-meta">{note.date} · {note.meta}</span>
        </div>
      </header>
      <PdfReader key={note.slug} url={note.pdf} title={note.title} />
    </article>
  );
}
