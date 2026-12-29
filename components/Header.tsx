"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X, Map as Atlas } from "lucide-react";
export function Header() {
  const path = usePathname(),
    [open, set] = useState(false);
  return (
    <header
      className="top"
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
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
              aria-current={
                (
                  name === "Journey"
                    ? path === "/"
                    : path.split("/")[1] === name.toLowerCase()
                )
                  ? "page"
                  : undefined
              }
              onClick={() => set(false)}
              href={name === "Journey" ? "/#intro" : "/" + name.toLowerCase()}
            >
              {name}
            </Link>
          ),
        )}
      </nav>
      <Link href="/about" className="review" onClick={() => set(false)}>
        Quick review <ArrowUpRight size={16} />
      </Link>
      <button
        aria-controls="navigation"
        aria-expanded={open}
        aria-label="Toggle navigation"
        className="hamburger"
        onClick={() => set(!open)}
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
