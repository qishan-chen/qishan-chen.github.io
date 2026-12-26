"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";

type Destination = string | unknown[];
type Bookmark = { title: string; dest: Destination | null; items: Bookmark[] };
type Props = {
  pdf: PDFDocumentProxy;
  page: number;
  onPage: (page: number) => void;
  onDestination: (dest: Destination) => void;
};

export default function PdfNavigation({ pdf, page, onPage, onDestination }: Props) {
  const [outline, setOutline] = useState(false);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>();
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    if (outline) {
      setBookmarks(undefined);
      pdf.getOutline().then(items => {
        if (!disposed) setBookmarks(items ?? []);
      }).catch(() => { if (!disposed) setBookmarks([]); });
      return () => { disposed = true; };
    }

    const root = list.current!;
    const tasks = new Set<RenderTask>();
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || disposed) continue;
        observer.unobserve(target);
        const canvas = target as HTMLCanvasElement;
        pdf.getPage(Number(canvas.dataset.page)).then(async source => {
          if (disposed) return;
          const scale = 210 / source.getViewport({ scale: 1 }).width;
          const viewport = source.getViewport({ scale });
          canvas.height = Math.round(viewport.height);
          const task = source.render({ canvas, viewport, background: "#fffef9" });
          tasks.add(task);
          try { await task.promise; } finally { tasks.delete(task); }
        }).catch(() => { /* The numbered button remains usable if rendering fails. */ });
      }
    }, { root });
    root.querySelectorAll("canvas").forEach(canvas => observer.observe(canvas));
    return () => {
      disposed = true;
      observer.disconnect();
      tasks.forEach(task => task.cancel());
    };
  }, [pdf, outline]);

  useEffect(() => {
    const root = list.current;
    const active = root?.querySelector('[aria-current="page"]');
    if (!root || !active) return;
    const bounds = root.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.top < bounds.top) root.scrollTop += item.top - bounds.top;
    else if (item.bottom > bounds.bottom) root.scrollTop += item.bottom - bounds.bottom;
  }, [page, outline, pdf]);

  function tree(items: Bookmark[]): ReactNode {
    return <ul>{items.map(({ title, dest, items: children }, index) => (
      <li key={index}>
        {dest == null ? <span>{title}</span> :
          <button type="button" onClick={() => onDestination(dest)}>{title}</button>}
        {children?.length > 0 && tree(children)}
      </li>
    ))}</ul>;
  }

  return (
    <aside className="pdf-navigation" aria-label="Document navigation">
      <div className="pdf-nav-tabs">
        <button type="button" aria-pressed={!outline} onClick={() => setOutline(false)}>Pages</button>
        <button type="button" aria-pressed={outline} onClick={() => setOutline(true)}>Outline</button>
      </div>
      {outline ? (
        <div className="pdf-outline">
          {!bookmarks ? <p>Loading outline…</p> : bookmarks.length ? tree(bookmarks) : <p>No bookmarks.</p>}
        </div>
      ) : (
        <div className="pdf-thumbnails" ref={list}>
          {Array.from({ length: pdf.numPages }, (_, i) => i + 1).map(n => (
            <button type="button" key={n} className="pdf-thumbnail" aria-label={`Page ${n}`}
              aria-current={n === page ? "page" : undefined} onClick={() => onPage(n)}>
              <canvas data-page={n} width={210} height={297} aria-hidden="true" />
              <span>{n}</span>
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}
