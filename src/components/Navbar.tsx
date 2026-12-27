"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { optionalSections } from "@/data/sections";
import { useTheme } from "./ThemeProvider";

const destinations = [
  ["Home", "/#hero"],
  ["About", "/#about"],
  ["Notes", "/#notes"],
  ["News", "/news"],
  ...optionalSections.map(({ title, id }) => [title, `/#${id}`]),
  ["CV", "/#cv"],
  ["Contact", "/#contact"],
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <header className={scrolled && !open ? "masthead is-scrolled" : "masthead"}>
      <nav className="bound navigation" ref={nav} aria-label="Main">
        <Link className="signature" href="/#hero" onClick={() => setOpen(false)}>
          Qishan Chen
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="destinations"
          ref={menu}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <ul id="destinations" className={open ? "nav-links is-open" : "nav-links"}>
          {destinations.map(([label, href]) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark theme"
          aria-pressed={theme === "dark"}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path className="moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
            <g className="sun">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
            </g>
          </svg>
        </button>
      </nav>
    </header>
  );
}
