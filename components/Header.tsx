"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X, Map as Atlas } from "lucide-react";
export function Header() {
  const path = usePathname(),
    toggle = useRef<HTMLButtonElement>(null),
    [open, set] = useState(false);
  const section =
    path === "/" || path === "/journey"
      ? "journey"
      : path.startsWith("/read/")
        ? path === "/read/fruitlocal"
          ? "projects"
          : "research"
        : path.split("/")[1];
  return (
    <header
      className="top"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          set(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) set(false);
      }}
    >
      <Link className="brand" href="/#intro" onClick={() => set(false)}>
        <span>
          MS<i>.</i>
        </span>
        <strong>Mrityunjay Sahoo</strong>
      </Link>
      <nav
        aria-label="Primary"
        className={open ? "opened" : ""}
        id="navigation"
      >
        {["Journey", "Experience", "Projects", "Research", "CV", "Contact"].map(
          (name) => (
            <Link
              key={name}
              aria-current={section === name.toLowerCase() ? "page" : undefined}
              onClick={() => set(false)}
              href={name === "Journey" ? "/#intro" : "/" + name.toLowerCase()}
            >
              {name}
            </Link>
          ),
        )}
      </nav>
      <Link
        href="/about"
        aria-current={path === "/about" ? "page" : undefined}
        className="review"
        onClick={() => set(false)}
      >
        Academic profile <ArrowUpRight size={16} />
      </Link>
      <button
        ref={toggle}
        aria-controls="navigation"
        aria-expanded={open}
        aria-label="Toggle navigation"
        className="hamburger"
        onClick={() => {
          set(!open);
          if (!open)
            requestAnimationFrame(() =>
              document
                .querySelector<HTMLAnchorElement>("#navigation a")
                ?.focus(),
            );
        }}
      >
        {open ? <X /> : <Menu />}
      </button>
      <noscript>
        <a href="/about">
          <Atlas /> Review
        </a>
      </noscript>
    </header>
  );
}
