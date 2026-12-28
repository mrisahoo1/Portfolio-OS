"use client";
import { useState, useEffect } from "react";
import { AlignLeft, ChevronDown, Sun, Moon, Printer } from "lucide-react";
import css from "./reader.module.css";

export function Controls({ titles }: { titles: string[] }) {
  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(false);
  const [large, setLarge] = useState(false);
  const [open, toggle] = useState(false);
  useEffect(() => {
    const pages = Array.from(document.querySelectorAll("[data-sheet]"));
    function follow() {
      const last =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      const current = pages.filter(
        (section) => section.getBoundingClientRect().top < innerHeight * 0.34,
      ).length;
      setActive(last ? pages.length - 1 : Math.max(0, current - 1));
    }
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    return () => window.removeEventListener("scroll", follow);
  }, []);
  return (
    <aside
      className={css.rail}
      data-theme={dark ? "night" : "paper"}
      data-large={large}
      onKeyDown={(event) => {
        if (event.key === "Escape") toggle(false);
      }}
    >
      <div className={css.tools}>
        <button
          aria-label="Toggle larger text"
          aria-pressed={large}
          onClick={() => setLarge(!large)}
        >
          Aa
        </button>
        <button
          aria-label="Toggle dark paper"
          aria-pressed={dark}
          onClick={() => setDark(!dark)}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <button aria-label="Print article" onClick={() => window.print()}>
          <Printer />
        </button>
      </div>
      {titles.length > 1 && (
        <>
          <button
            className={css.toggle}
            aria-expanded={open}
            aria-controls="toc"
            onClick={() => toggle(!open)}
          >
            <AlignLeft />
            Contents · {active + 1}/{titles.length}
            <ChevronDown />
          </button>
          <nav id="toc" aria-label="Article contents" data-open={open}>
            <strong>Contents</strong>
            {titles.map((title, i) => (
              <a
                key={title}
                href={"#page-" + (i + 1)}
                aria-current={i === active ? "location" : undefined}
                onClick={() => toggle(false)}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {title}
              </a>
            ))}
          </nav>
        </>
      )}
    </aside>
  );
}
