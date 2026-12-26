"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentLoadingTask } from "pdfjs-dist";
import type { PDFViewer } from "pdfjs-dist/web/pdf_viewer.mjs";
import "pdfjs-dist/legacy/web/pdf_viewer.css";
import "./PdfReader.css";
import PdfNavigation from "./PdfNavigation";

const icons = {
  sidebar: "M3 4h18v16H3z M9 4v16",
  search: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0z M15 15l6 6",
  previous: "M6 15l6-6 6 6",
  next: "M6 9l6 6 6-6",
  minus: "M5 12h14",
  plus: "M5 12h14 M12 5v14",
  width: "M3 5v14 M21 5v14 M6 12h12 M9 9l-3 3 3 3 M15 9l3 3-3 3",
  close: "M6 6l12 12 M18 6 6 18",
};

function Tool({ label, icon, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon: keyof typeof icons;
}) {
  return (
    <button type="button" title={label} aria-label={label} {...props}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={icons[icon]} />
      </svg>
    </button>
  );
}

function usePdf(url: string) {
  const pane = useRef<HTMLDivElement>(null);
  const [viewer, setViewer] = useState<PDFViewer>();
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    const container = pane.current!;
    const controller = new AbortController();
    const { signal } = controller;
    let task: PDFDocumentLoadingTask | undefined;
    let reader: PDFViewer | undefined;
    const resize = new ResizeObserver(() => {
      if (reader?.currentScaleValue === "page-width") reader.currentScaleValue = "page-width";
    });

    async function load() {
      // The viewer reads the PDF.js core on initialization. Load them in order.
      const { getDocument, GlobalWorkerOptions, version } = await import("pdfjs-dist/legacy/build/pdf.mjs");
      const { PDFViewer, PDFLinkService, LinkTarget, EventBus, PDFFindController } =
        await import("pdfjs-dist/legacy/web/pdf_viewer.mjs");
      if (signal.aborted) return;
      GlobalWorkerOptions.workerSrc = `/pdfjs/pdf.worker.min.js?v=${version}`;
      task = getDocument({
        url,
        cMapUrl: "/pdfjs/cmaps/",
        standardFontDataUrl: "/pdfjs/standard_fonts/",
        wasmUrl: "/pdfjs/wasm/",
      });
      const doc = await task.promise;
      if (signal.aborted) return;
      const eventBus = new EventBus();
      const linkService = new PDFLinkService({ eventBus, externalLinkTarget: LinkTarget.BLANK });
      const findController = new PDFFindController({ linkService, eventBus });
      const options = {
        container, eventBus, linkService, findController, abortSignal: signal,
        // Keep the PDF's actual annotations without guessing more links from math text.
        enableAutoLinking: false,
      };
      const instance = new PDFViewer(options);
      reader = instance;
      linkService.setViewer(instance);
      linkService.setDocument(doc);
      eventBus.on("pagechanging", ({ pageNumber }: { pageNumber: number }) => setPage(pageNumber));
      eventBus.on("scalechanging", ({ scale }: { scale: number }) => setZoom(Math.round(scale * 100)));
      eventBus.on("pagesinit", () => {
        instance.currentScaleValue = "page-width";
        resize.observe(container);
        setViewer(instance);
      });
      eventBus.on("pagerendered", ({ error }: { error?: Error }) => {
        if (error) setError(true);
      });
      instance.setDocument(doc);
      await instance.pagesPromise;
    }
    load().catch(() => { if (!signal.aborted) setError(true); });
    return () => {
      resize.disconnect();
      controller.abort();
      // @ts-expect-error PDFViewer supports null to release page views, but its declaration omits it.
      reader?.setDocument(null);
      void task?.destroy();
    };
  }, [url]);
  return { pane, viewer, error, page, zoom };
}

function FindBar({ viewer, close }: { viewer: PDFViewer; close: () => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [matches, setMatches] = useState("");
  const { eventBus } = viewer;
  useEffect(() => {
    const update = ({ matchesCount: { current, total } }: { matchesCount: { current: number; total: number } }) =>
      setMatches(total ? `${current} / ${total}` : "No results");
    eventBus.on("updatefindmatchescount", update);
    eventBus.on("updatefindcontrolstate", update);
    return () => {
      eventBus.off("updatefindmatchescount", update);
      eventBus.off("updatefindcontrolstate", update);
      eventBus.dispatch("findbarclose", {});
    };
  }, [eventBus]);
  function find(again = false, previous = false) {
    eventBus.dispatch("find", {
      type: again ? "again" : "",
      query: input.current?.value ?? "",
      highlightAll: true,
      findPrevious: previous,
    });
  }
  return (
    <div className="pdf-controls pdf-search">
      <input autoFocus type="search" ref={input} aria-label="Find in document" placeholder="Find in document"
        onChange={() => find()} onKeyDown={e => { if (e.key === "Enter") find(true, e.shiftKey); }} />
      <span aria-live="polite">{input.current?.value ? matches : ""}</span>
      <Tool label="Previous match" icon="previous" onClick={() => find(true, true)} />
      <Tool label="Next match" icon="next" onClick={() => find(true)} />
      <Tool label="Close search" icon="close" onClick={close} />
    </div>
  );
}

export default function PdfReader({ url, title }: { url: string; title: string }) {
  const { pane, viewer, error, page, zoom } = usePdf(url);
  const [editPage, setEditPage] = useState<string | null>(null);
  const [sidebar, setSidebar] = useState(false);
  const [search, setSearch] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 54rem)");
    const showSidebar = () => setSidebar(desktop.matches);
    showSidebar();
    desktop.addEventListener("change", showSidebar);
    return () => desktop.removeEventListener("change", showSidebar);
  }, []);

  function goToPage(number: number) {
    if (viewer && Number.isInteger(number) && number >= 1 && number <= viewer.pagesCount) {
      viewer.currentPageNumber = number;
    }
    setEditPage(null);
  }

  function closeOverlay() {
    if (!window.matchMedia("(min-width: 54rem)").matches) setSidebar(false);
  }

  return (
    <section className="pdf-reader" aria-label={title + " PDF preview"} onKeyDown={event => {
      if (event.key === "Escape") {
        setSearch(false);
        closeOverlay();
        pane.current?.focus({ preventScroll: true });
      }
      if (viewer && (event.ctrlKey || event.metaKey) && event.key === "f") {
        event.preventDefault();
        setSearch(true);
        event.currentTarget.querySelector<HTMLInputElement>(".pdf-search input")?.select();
      }
    }}>
      <div className="reader-tools">
        {viewer && !error ? <>
          <div className="pdf-controls">
            <Tool label="Pages and outline" icon="sidebar" aria-expanded={sidebar} onClick={() => setSidebar(!sidebar)} />
            <Tool label="Find in PDF" icon="search" aria-expanded={search} onClick={() => setSearch(!search)} />
          </div>
          <div className="pdf-controls pdf-paging">
            <Tool label="Previous page" icon="previous" disabled={page === 1} onClick={() => goToPage(page - 1)} />
            <input aria-label="Page number" inputMode="numeric" value={editPage ?? page}
              onFocus={e => e.target.select()} onChange={e => setEditPage(e.target.value)}
              onBlur={() => setEditPage(null)}
              onKeyDown={e => {
                if (e.key === "Enter") goToPage(Number(e.currentTarget.value));
                if (e.key === "Escape" || e.key === "Enter") e.currentTarget.blur();
              }} />
            <span>/ {viewer.pagesCount}</span>
            <Tool label="Next page" icon="next" disabled={page === viewer.pagesCount} onClick={() => goToPage(page + 1)} />
          </div>
          <div className="pdf-controls pdf-zoom">
            <Tool label="Zoom out" icon="minus" onClick={() => viewer.decreaseScale()} />
            <button type="button" title="Actual size" onClick={() => { viewer.currentScaleValue = "page-actual"; }}>{zoom}%</button>
            <Tool label="Zoom in" icon="plus" onClick={() => viewer.increaseScale()} />
            <Tool label="Fit width" icon="width" onClick={() => { viewer.currentScaleValue = "page-width"; }} />
          </div>
        </> : <span role="status">{error ? "Preview unavailable" : "Loading PDF…"}</span>}
        <div className="inline-links">
          <a href={url} target="_blank" rel="noopener noreferrer">Open ↗</a>
          <a href={url} download>Download ↓</a>
        </div>
      </div>
      {search && viewer && !error && <FindBar viewer={viewer} close={() => setSearch(false)} />}
      <div className="pdf-workspace" hidden={error}>
        {sidebar && viewer?.pdfDocument && <PdfNavigation pdf={viewer.pdfDocument} page={page}
          onPage={number => { goToPage(number); closeOverlay(); }}
          onDestination={dest => { void viewer.linkService.goToDestination(dest); closeOverlay(); }} />}
        <div className="pdf-stage">
          <div className="pdf-viewport" ref={pane} tabIndex={0} role="region" aria-label="PDF pages">
            <div className="pdfViewer" />
          </div>
        </div>
      </div>
      {error && <p className="reader-help">Unable to load the preview. <a href={url} target="_blank" rel="noopener noreferrer">Open the original PDF</a>.</p>}
      <noscript>
        <style>{".pdf-workspace, .reader-tools [role=status] { display: none }"}</style>
        <p className="reader-help">JavaScript is off. <a href={url}>Read the PDF</a>.</p>
      </noscript>
    </section>
  );
}
