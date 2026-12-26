import Link from "next/link";

export default function NotFound() {
  return (
    <div className="archive">
      <header className="page-heading">
        <p className="kicker">404</p>
        <h1>Page not found</h1>
        <p>
          <Link href="/">Return to the homepage</Link> or <Link href="/notes">browse the notes</Link>.
        </p>
      </header>
    </div>
  );
}
