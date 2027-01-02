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
  ArrowDown,
  ChevronRight,
} from "lucide-react";
import { chapters } from "@/data/journey";
import script from "@/data/script.json";
import { tour, welcome } from "@/data/host";
import Surface from "./Surface";
import Voice from "./Voice";
import Evidence from "./Evidence";
import styles from "./Guide.module.css";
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
  const [source, choose] = useState(0);
  const [auto, setAuto] = useState(false);
  const [campus, focusCampus] = useState(0);
  const [hubTab, setHubTab] = useState(-1);
  const [letter, showLetter] = useState(false);
  const [cue, setCue] = useState(-1);
  const [index, select] = useState(-1),
    [overview, showMap] = useState(false),
    [quality, mode] = useState(-1),
    [ready, loaded] = useState(false),
    [error, fail] = useState(false),
    [options, settings] = useState(false),
    [kicked, kick] = useState(false);
  const intro = index < 0,
    c = chapters[Math.max(index, 0)],
    title = intro
      ? "Mrityunjay Sahoo"
      : index === 2 && campus === 2
        ? "TEDx curator"
        : index === 2 && !campus && cue === 0
          ? "B.Tech at NIIT University"
          : tour[index][0],
    speech = intro
      ? welcome
      : index === 2 && campus
        ? campus === 1
          ? "The competition drew inspiration from an Erasmus+ funded Nano-Electronics Project. Mrityunjay coordinated the research of eleven students designing the Healistic H1 wristband."
          : "In 2020 he became Lead Curator at TEDxNIITUniversity. He worked with speakers to find the idea they most wanted the audience to take home."
        : tour[index][1],
    track =
      index === 4 && source
        ? 15 + source
        : index === 2 && campus
          ? 13 + campus
          : index + 1,
    sentences = script[track],
    plain = quality === 2 || error;
  const map = useCallback((on: boolean) => {
    state.current.overview = on;
    showMap(on);
  }, []);
  const go = useCallback(
    (j: number) => {
      map(false);
      history.pushState(null, "", j < 0 ? "/" : "#" + chapters[j].id);
      window.scrollTo({
        top: (j + 1) * window.innerHeight,
        behavior: "instant",
      });
      state.current.position = Math.max(0, j);
      select(j);
      state.current.zoom = 1;
      kick(false);
      focusCampus(0);
      choose(0);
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
    const journeyPath = location.pathname;
    let active = -1;
    function sync() {
      const id = location.hash.slice(1),
        i = chapters.findIndex((ch) => ch.id === id);
      if (id === "nano-epl") {
        location.replace("/nano-epl");
        return;
      }
      if (id === "work") {
        location.replace("/projects");
        return;
      }
      if (id !== "overview" && id !== "content") {
        active = i;
        window.scrollTo({ top: (i + 1) * innerHeight, behavior: "instant" });
        state.current.position = Math.max(0, i);
        state.current.zoom = 1;
        state.current.campus = 0;
        focusCampus(0);
        choose(0);
        select(i);
      }
      map(id === "overview");
    }
    function scroll() {
      // Next can scroll the destination before this listener is removed.
      if (location.pathname !== journeyPath) return;
      const offset = Math.min(
        last,
        Math.max(-1, window.scrollY / innerHeight - 1),
      );
      const j = Math.round(offset);
      if (j !== active) {
        active = j;
        kick(false);
        focusCampus(0);
        choose(0);
        state.current.campus = 0;
        state.current.zoom = 1;
      }
      state.current.position = Math.max(0, offset);
      select(j);
      const hash = j < 0 ? "" : "#" + chapters[j].id;
      if (!state.current.overview && location.hash !== hash)
        history.replaceState(null, "", hash || "/");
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
      window.scrollTo(0, (active + 1) * innerHeight);
    }
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("scroll", settle);
    window.addEventListener("popstate", sync);
    window.addEventListener("resize", resize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", settle);
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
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
      if (intro && e.key === "Enter" && !e.repeat && e.target === document.body)
        go(0);
      if (e.key === "ArrowRight" && index < last) go(index + 1);
      if (e.key === "ArrowLeft" && index >= 0) go(index - 1);
    };
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, [go, index, map, intro]);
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
      className={"journey story " + styles.guide}
      style={{ height: (chapters.length + 1) * 100 + "dvh" }}
    >
      <div
        className={
          "theatre " +
          (intro && !overview ? styles.opening + " " : "") +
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
                  "--poster":
                    "url(/images/scene-" + Math.max(0, index) + ".webp)",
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
          {!intro && !overview && !plain && (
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
          <>
            <Surface index={index} track={track} />
            <section className={styles.script} aria-label="MJ’s tour">
              <div className={styles.meta}>
                {!intro && <span>{c.period}</span>}
                <Voice
                  track={track}
                  autoAdvance={auto}
                  onCue={setCue}
                  onFinish={() => {
                    if (
                      auto &&
                      index < last &&
                      !dialog.current?.open &&
                      !document.hidden
                    )
                      go(index + 1);
                  }}
                />
              </div>
              <div key={track} className={styles.words}>
                {intro ? (
                  <>
                    <div className={styles.plate}>
                      <h1>
                        Mrityunjay <em>Sahoo</em>
                      </h1>
                      <strong>Machine Learning Engineer</strong>
                      <span className={styles.focus}>
                        I build AI assistants and study when they should ask for
                        better evidence.
                      </span>
                      <div className={styles.routes}>
                        <Link href="/about">Academic profile ↗</Link>
                        <button onClick={() => go(0)}>
                          Start the journey <ArrowDown />
                        </button>
                      </div>
                      <label className={styles.auto}>
                        <input
                          type="checkbox"
                          checked={auto}
                          onChange={(e) => setAuto(e.target.checked)}
                        />{" "}
                        Auto-advance with narration
                      </label>
                    </div>
                    <p>
                      {cue < 0
                        ? "Hi, I’m MJ. I’ll be your guide."
                        : sentences[cue]}
                    </p>
                    <Link className={styles.academic} href="/cv">
                      View CV ↗
                    </Link>
                    <Link href="/projects">Browse work ↗</Link>
                  </>
                ) : (
                  <>
                    <h1>{title}</h1>
                    <strong>{c.place}</strong>
                    <p
                      className={cue >= 0 ? styles.caption : undefined}
                      aria-live="polite"
                    >
                      {cue >= 0
                        ? sentences[cue]
                        : index === 4 && source
                          ? sentences.join(" ")
                          : speech}
                    </p>
                    {index === 4 && (
                      <div
                        className={styles.choices}
                        aria-label="Which source would you check first?"
                      >
                        {["Manual", "Repair log"].map((v, i) => (
                          <button
                            key={v}
                            aria-pressed={source === i + 1}
                            onClick={() => choose(source === i + 1 ? 0 : i + 1)}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    )}
                    <Evidence
                      index={index}
                      cue={index === 4 && source ? 2 : cue}
                      campus={campus}
                      spoken={sentences.slice(0, cue + 1).join(" ")}
                    />
                    <div className={styles.extras}>
                      {auto && (
                        <button onClick={() => setAuto(false)}>
                          Stop auto-advance
                        </button>
                      )}
                      {index === 2 && campus === 0 && (
                        <Link href="/about#perfect-price">2022 capstone ↗</Link>
                      )}
                      {index === 10 && (
                        <Link href="/read/productivity-learning#page-8">
                          How he checked the test set ↗
                        </Link>
                      )}
                      {[0, 1, 2, 6].includes(index) && (
                        <button onClick={activate}>
                          {index === 2
                            ? [
                                "Campus highlights",
                                "TEDx stage",
                                "Campus view",
                              ][campus]
                            : c.action}
                          <ArrowRight />
                        </button>
                      )}
                      {index < 2 && kicked && (
                        <span role="status">Tracking a moving object</span>
                      )}
                      {index === last ? (
                        <>
                          <button onClick={() => map(true)}>
                            Timeline <Atlas />
                          </button>
                          <Link href="/contact">Contact ↗</Link>
                          <button onClick={() => go(-1)}>
                            <RotateCcw /> Replay journey
                          </button>
                        </>
                      ) : (
                        index >= 3 &&
                        index !== 6 && <Link href={c.href}>{c.action} ↗</Link>
                      )}
                    </div>
                  </>
                )}
              </div>
            </section>
          </>
        )}
        {!intro && !overview && (
          <footer className="dock">
            <button className="overview" onClick={() => map(true)}>
              <Atlas />
              World overview
            </button>
            <div className="progress">
              <button
                aria-label="Previous chapter"
                disabled={intro}
                onClick={() => go(index - 1)}
              >
                <ArrowLeft />
              </button>
              <span>
                {intro
                  ? "Scroll to explore"
                  : String(index + 1).padStart(2, "0") +
                    " / " +
                    chapters.length}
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
                  Academic profile <ChevronRight />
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
