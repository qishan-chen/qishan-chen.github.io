import Link from "next/link";
import { NoteTopics, Updating } from "@/components/NoteList";
import type { Note } from "@/data/notes";

export default function NoteView({ note }: { note: Note }) {
  return (
    <article className="archive reader">
      <header className="page-heading">
        <Link href="/notes" className="back-link">← All notes</Link>
        <h1>{note.title}</h1>
        <p>{note.desc}</p>
        {note.status === "draft" && <Updating />}
        <NoteTopics note={note} />
      </header>
      <div className="reader-tools">
        <span>{note.date} · {note.meta}</span>
        <div className="inline-links">
          <a href={note.pdf} target="_blank" rel="noopener noreferrer">Open ↗</a>
          <a href={note.pdf} download>Download ↓</a>
        </div>
      </div>
      <iframe src={`${note.pdf}#view=FitH`} title={note.title} />
      <p className="reader-help">
        Trouble viewing?{" "}
        <a href={note.pdf} target="_blank" rel="noopener noreferrer">Open the PDF in a new tab</a>.
      </p>
    </article>
  );
}
