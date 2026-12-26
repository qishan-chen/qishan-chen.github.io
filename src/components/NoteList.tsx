import Link from "next/link";
import { notes, type Note } from "@/data/notes";

export function NoteTopics({ note }: { note: Note }) {
  return (
    <ul className="topics" aria-label="Topics">
      {note.tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}

export function Updating() {
  return <p className="updating">This note is being actively updated</p>;
}

export default function NoteList({ limit }: { limit?: number }) {
  const Heading = limit ? "h3" : "h2";
  return (
    <ul className="entry-list">
      {notes.slice(0, limit).map((note) => (
        <li key={note.slug}>
          <Link href={`/notes/${note.slug}`} className="entry note-entry">
            <span className="entry-meta">{note.date}</span>
            <div className="note-summary">
              <Heading>{note.title}</Heading>
              <p>{note.desc}</p>
              {note.status === "draft" && <Updating />}
              {!limit && <NoteTopics note={note} />}
            </div>
            <span className="file-meta">{note.meta} <span aria-hidden="true">→</span></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
