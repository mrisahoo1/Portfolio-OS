"use client";
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ArrowLeft,
  Map as Atlas,
  Plus,
  Minus,
  SlidersHorizontal,
  X,
  RotateCcw,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { chapters, academicMemories } from "@/data/journey";
import { episodes } from "@/data/journey";
import type { Frame } from "./world/render";
const Hub = dynamic(() =>
  import("./LeadershipHub").then((m) => m.LeadershipHub),
);
const last = chapters.length - 1;
const modes = ["Cinematic", "Mobile 3D", "Reading"];
export default function Journey() {
  const canvas = useRef<HTMLCanvasElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const state = useRef<Frame>({
    position: 0,
    overview: false,
    zoom: 1,
    light: false,
    still: false,
    kick: 0,
    letter: false,
  });
  const [campus, focusCampus] = useState(0);
  const [hubTab, setHubTab] = useState(-1);
  const [letter, showLetter] = useState(false);
  const [index, select] = useState(0),
    [overview, showMap] = useState(false),
    [quality, mode] = useState(-1),
    [ready, loaded] = useState(false),
    [error, fail] = useState(false),
    [options, settings] = useState(false),
    [kicked, kick] = useState(false);
  const c = chapters[index],
    plain = quality === 2 || error;
  const map = useCallback((on: boolean) => {
    state.current.overview = on;
    showMap(on);
  }, []);
  const go = useCallback(
    (j: number) => {
      map(false);
      history.pushState(null, "", "#" + chapters[j].id);
      window.scrollTo({ top: j * window.innerHeight, behavior: "instant" });
      state.current.position = j;
      select(j);
      state.current.zoom = 1;
      kick(false);
      focusCampus(0);
      state.current.campus = 0;
    },
    [map],
  );
  useEffect(() => {
    const setup = () => {
      const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
      state.current.still = quiet;
      let saved = null;
      try {
        saved = sessionStorage.getItem("journey-quality");
      } catch {
        /* Session storage can be disabled. */
      }
      mode(
        saved === null ? (quiet ? 2 : innerWidth < 760 ? 1 : 0) : Number(saved),
      );
    };
    setup();
    function sync() {
      const id = location.hash.slice(1),
        i = chapters.findIndex((ch) => ch.id === id);
      if (i >= 0) {
        window.scrollTo(0, i * innerHeight);
        state.current.position = i;
        select(i);
      }
      map(id === "overview");
    }
    function scroll() {
      const offset = Math.min(last, Math.max(0, window.scrollY / innerHeight));
      const j = Math.round(offset);
      if (j !== Math.round(state.current.position)) {
        kick(false);
        focusCampus(0);
        state.current.campus = 0;
        state.current.zoom = 1;
      }
      state.current.position = offset;
      select(j);
      if (!state.current.overview && location.hash !== "#" + chapters[j].id)
        history.replaceState(null, "", "#" + chapters[j].id);
    }
    let timer: number;
    function settle() {
      scroll();
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!state.current.overview) {
          state.current.position = Math.round(state.current.position);
        }
      }, 160);
    }
    function resize() {
      window.scrollTo(0, Math.round(state.current.position) * innerHeight);
    }
    sync();
    window.addEventListener("scroll", settle);
    window.addEventListener("popstate", sync);
    window.addEventListener("resize", resize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", settle);
      window.removeEventListener("popstate", sync);
    };
  }, [map]);
  useEffect(() => {
    if (plain || quality === -1) return;
    state.current.light = quality === 1;
    let cancelled = false,
      dispose: (() => void) | undefined;
    const failed = () => {
      if (!cancelled) fail(true);
    };
    import("./world/render")
      .then(({ start }) => {
        if (!cancelled && canvas.current)
          dispose = start(
            canvas.current,
            () => state.current,
            failed,
            () => loaded(true),
          );
      })
      .catch(failed);
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [plain, quality]);
  useEffect(() => {
    const keyboard = (e: KeyboardEvent) => {
      if (
        dialog.current?.open ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.target instanceof HTMLSelectElement
      )
        return;
      if (e.key === "Escape") {
        map(false);
        settings(false);
      }
      if (e.key === "ArrowRight" && index < last) go(index + 1);
      if (e.key === "ArrowLeft" && index > 0) go(index - 1);
    };
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, [go, index, map]);
  function activate() {
    setHubTab(0);
    if (overview) return;
    if (index < 2) {
      state.current.kick = performance.now();
      kick(true);
      return;
    }
    if (index === 2) {
      const next = (campus + 1) % 3;
      focusCampus(next);
      state.current.campus = next;
      state.current.zoom = next ? 1.62 : 1;
      return;
    }
    dialog.current?.showModal();
  }
  return (
    <main
      className="journey story"
      style={{ height: chapters.length * 100 + "vh" }}
    >
      <div
        className={
          "theatre " +
          (overview ? "atlas " : "") +
          (plain ? "plain " : "") +
          (ready ? "ready" : "")
        }
      >
        <div className="sky" />
        <div
          className="visual"
          style={
            plain || !ready
              ? ({
                  "--poster": "url(/images/scene-" + index + ".webp)",
                } as CSSProperties)
              : undefined
          }
        >
          {!plain && (
            <canvas
              ref={canvas}
              aria-hidden="true"
              style={{
                cursor: index < 3 || index === 6 ? "pointer" : "default",
              }}
              onClick={(event) => {
                if (index === 6 && !overview) {
                  const rect = event.currentTarget.getBoundingClientRect();
                  const offset = (event.clientX - rect.left) / rect.width;
                  const mobile =
                    rect.width < 760 && window.innerWidth < window.innerHeight;
                  const awards = offset < (mobile ? 0.36 : 0.635);
                  const envelope =
                    event.currentTarget.dataset.letterHit === "true";
                  setHubTab(envelope ? 6 : awards ? 5 : 0);
                  if (envelope) {
                    showLetter(true);
                    state.current.letter = true;
                  }
                  dialog.current?.showModal();
                } else if (index < 3) activate();
              }}
            />
          )}
          <div className="pins" hidden={!overview}>
            {chapters.map((ch, j) => (
              <button className="pin" key={ch.id} onClick={() => go(j)}>
                <span>{String(j + 1).padStart(2, "0")}</span>
                {ch.title}
              </button>
            ))}
          </div>
          {!overview && !plain && (
            <div className="zoom">
              {[1, -1].map((n) => (
                <button
                  key={n}
                  aria-label={n > 0 ? "Zoom in" : "Zoom out"}
                  onClick={() => {
                    state.current.zoom = Math.min(
                      1.65,
                      Math.max(0.82, state.current.zoom + n * 0.2),
                    );
                  }}
                >
                  {n > 0 ? <Plus /> : <Minus />}
                </button>
              ))}
            </div>
          )}
        </div>
        {overview ? (
          <div className="maptitle">
            <h1>World overview</h1>
            <button onClick={() => map(false)}>
              <X /> Close
            </button>
          </div>
        ) : (
          <section className="narrative">
            <div key={c.id} className="chapter" aria-live="polite">
              <div className="kicker">
                <i />
                {c.period}
              </div>
              <h1>{c.title}</h1>
              <span className="location">
                <MapPin size={15} />
                {c.place}
              </span>
              <p>
                {index === 2 && campus
                  ? campus === 1
                    ? "In 2019 my team won the Nano-Electronics Premier League, inspired by NIIT University’s Erasmus+ Nano-Electronics Project. I studied computer science there and specialised in AI."
                    : "I joined TEDxNIITUniversity in 2019 and became Lead Curator in 2020. I reviewed each talk with the speaker, balancing what they wanted to say with what the audience needed to hear."
                  : c.story}
              </p>
              {index === 0 && academicMemories.map((m) => <p key={m}>{m}</p>)}
              <div className="actions">
                {(index < 3 || index === 6) && (
                  <button className="maincta" onClick={activate}>
                    {index === 2
                      ? ["Campus highlights", "TEDx stage", "Campus view"][
                          campus
                        ]
                      : c.action}{" "}
                    <ArrowRight />
                  </button>
                )}
                {index === 6 ? (
                  <a href={episodes[0].url}>Watch AI Shots ↗</a>
                ) : (
                  <Link
                    className={index > 2 ? "button maincta" : ""}
                    href={c.href}
                  >
                    {index === 2
                      ? "Nano EPL win"
                      : index < 3
                        ? "Read more"
                        : c.action}{" "}
                    ↗
                  </Link>
                )}
              </div>
              {index < 2 && kicked && (
                <p role="status">
                  How do we track a moving object?{" "}
                  <Link href="/research/humanoid-perception">
                    Explore perception ↗
                  </Link>
                </p>
              )}
              {index === last && (
                <button className="replay" onClick={() => go(0)}>
                  <RotateCcw />
                  Replay journey
                </button>
              )}
            </div>
          </section>
        )}
        {!overview && (
          <footer className="dock">
            <button className="overview" onClick={() => map(true)}>
              <Atlas />
              World overview
            </button>
            <div className="progress">
              <button
                aria-label="Previous chapter"
                disabled={!index}
                onClick={() => go(index - 1)}
              >
                <ArrowLeft />
              </button>
              <span>
                {String(index + 1).padStart(2, "0")} / {chapters.length}
              </span>
              <div className="rail">
                {chapters.map((ch, i) => (
                  <button
                    key={ch.id}
                    title={ch.title}
                    aria-label={ch.title}
                    aria-current={i === index ? "step" : undefined}
                    onClick={() => go(i)}
                  />
                ))}
              </div>
              <button
                aria-label="Next chapter"
                disabled={index === last}
                onClick={() => go(index + 1)}
              >
                <ArrowRight />
              </button>
            </div>
            <button
              className="quality"
              aria-label="Rendering quality"
              aria-expanded={options}
              onClick={() => settings(!options)}
            >
              <SlidersHorizontal />
            </button>
            {options && (
              <div className="options">
                <strong>Rendering quality</strong>
                {modes.map((m, j) => (
                  <button
                    key={m}
                    aria-pressed={plain ? j === 2 : j === quality}
                    onClick={() => {
                      if (quality !== j || error) loaded(false);
                      fail(false);
                      mode(j);
                      try {
                        sessionStorage.setItem("journey-quality", String(j));
                      } catch {
                        /* In-memory selection remains active. */
                      }
                      settings(false);
                    }}
                  >
                    {m}
                  </button>
                ))}
                <Link href="/about">
                  Quick review <ChevronRight />
                </Link>
              </div>
            )}
          </footer>
        )}
        <dialog
          ref={dialog}
          className={letter ? "reading-letter" : ""}
          aria-labelledby="exhibit-title"
          onClose={() => {
            setHubTab(-1);
            state.current.letter = false;
            showLetter(false);
          }}
        >
          <button
            className="close"
            aria-label="Close exhibit"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h2 id="exhibit-title">{c.title}</h2>
          {index === 6 ? (
            <Hub
              key={hubTab}
              initial={Math.max(0, hubTab)}
              onLetter={(v) => {
                state.current.letter = v;
                showLetter(v);
              }}
            />
          ) : null}
        </dialog>
      </div>
    </main>
  );
}
