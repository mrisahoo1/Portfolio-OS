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
  ArrowUpRight,
  Plus,
  Minus,
  SlidersHorizontal,
  X,
  RotateCcw,
  MapPin,
  Mouse,
  ChevronRight,
} from "lucide-react";
import { chapters, academicMemories } from "@/data/journey";
import { studyLinks, workLinks } from "@/lib/career";
import { profile } from "@/data/profile";
import type { Frame } from "./world/render";
const CareerDemo = dynamic(() =>
  import("./CareerDemo").then((m) => m.CareerDemo),
);
const Hub = dynamic(() =>
  import("./LeadershipHub").then((m) => m.LeadershipHub),
);
const last = chapters.length - 1;
const modes = ["Cinematic", "Mobile 3D", "Reading"];
export default function Journey({ landing = false }: { landing?: boolean }) {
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
      if (landing) {
        window.location.assign("/journey#" + chapters[j].id);
        return;
      }
      history.pushState(null, "", "#" + chapters[j].id);
      window.scrollTo({ top: j * window.innerHeight, behavior: "instant" });
      state.current.position = j;
      select(j);
      state.current.zoom = 1;
      kick(false);
    },
    [landing, map],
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
    if (landing) {
      const explore = (e: WheelEvent) => {
        if (!document.querySelector(".theatre")?.matches(":hover")) return;
        if (
          e.deltaY > 12 &&
          !e.ctrlKey &&
          !state.current.overview &&
          innerWidth >= 760 &&
          !document.querySelector(".options")
        )
          window.location.assign("/journey#home");
      };
      window.addEventListener("wheel", explore, { passive: true });
      return () => window.removeEventListener("wheel", explore);
    }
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
  }, [landing, map]);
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
      if (!landing && e.key === "ArrowRight" && index < last) go(index + 1);
      if (!landing && e.key === "ArrowLeft" && index > 0) go(index - 1);
    };
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, [go, index, landing, map]);
  function activate() {
    setHubTab(0);
    if (overview) return;
    if (index < 2) {
      state.current.kick = performance.now();
      kick(true);
      return;
    }
    dialog.current?.showModal();
  }
  const reviewLinks = (
    <div className="social">
      <a href={profile.github}>
        GitHub <ArrowUpRight />
      </a>
      <a href={profile.linkedIn}>
        LinkedIn <ArrowUpRight />
      </a>
      <Link href="/contact">
        Contact <ArrowUpRight />
      </Link>
    </div>
  );
  return (
    <main
      className={"journey " + (landing ? "intro" : "story")}
      style={{ height: landing ? undefined : chapters.length * 100 + "vh" }}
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
            plain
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
                } else activate();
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
          {!overview && !plain && !landing && (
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
            {landing ? (
              <>
                <div className="kicker">
                  <i /> Machine Learning Engineer
                </div>
                <h1>
                  Hi, I’m
                  <br />
                  <em>
                    Mrityunjay<b>.</b>
                  </em>
                </h1>
                <p>
                  Curious about how intelligence
                  <br className="desktop" /> becomes action.
                </p>
                <div className="actions">
                  <Link href="/journey#home" className="button maincta">
                    Explore my journey <ArrowRight />
                  </Link>
                  <Link href="/projects" className="button">
                    View my work <ArrowUpRight />
                  </Link>
                </div>
                {reviewLinks}
              </>
            ) : (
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
                <p>{c.story}</p>
                {index === 0 && academicMemories.map((m) => <p key={m}>{m}</p>)}
                <div className="actions">
                  <button className="maincta" onClick={activate}>
                    {c.action} <ArrowRight />
                  </button>
                  <Link href={c.href}>
                    {index === last
                      ? "Contact me"
                      : index === 10
                        ? "Research"
                        : index === 11
                          ? "Projects"
                          : "Read more"}{" "}
                    ↗
                  </Link>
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
            )}
          </section>
        )}
        {!overview && (
          <footer className="dock">
            <button className="overview" onClick={() => map(true)}>
              <Atlas />
              World overview
            </button>
            {landing ? (
              <>
                <Link href="/journey#home" className="begin">
                  <Mouse />
                  Scroll to explore
                </Link>
                <span className="caption">
                  <MapPin /> Kharghar, India <span>·</span> 2001
                </span>
              </>
            ) : (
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
            )}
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
          {index === 2 ? (
            <>
              <details open>
                <summary>Computer science & AI</summary>I studied Computer
                Science and Engineering at NIIT University, specialising in
                Artificial Intelligence.
              </details>
              <details>
                <summary>Nano-Electronics Premier League · 2019</summary>My team
                won the competition inspired by NIIT University’s Erasmus+
                Nano-Electronics Project.
              </details>
              <details>
                <summary>TEDxNIITUniversity</summary>I joined CEM in 2019 and
                became Lead Curator in 2020. I reviewed each talk with the
                speaker’s intent, the audience and university expectations in
                mind.
              </details>
            </>
          ) : index === 6 ? (
            <Hub
              key={hubTab}
              initial={Math.max(0, hubTab)}
              onLetter={(v) => {
                state.current.letter = v;
                showLetter(v);
              }}
            />
          ) : index === 10 || index === 11 ? (
            <div className="actions">{chaptersLinks(index === 10)}</div>
          ) : index === last ? (
            <>
              <p>
                I want to pursue advanced study in AI and data engineering and
                work with international teams on autonomous agents, language,
                computer vision, multimodal systems and interactive robotics. My
                goal is to help technology companies build trustworthy systems
                that solve real problems.
              </p>
              <h3>The next chapter is still being written.</h3>
              <div className="actions">
                {["Research", "Projects", "CV"].map((n) => (
                  <Link className="button" key={n} href={"/" + n.toLowerCase()}>
                    {n}
                  </Link>
                ))}
              </div>
              {reviewLinks}
            </>
          ) : index > 2 ? (
            <CareerDemo id={c.id} />
          ) : null}
        </dialog>
      </div>
    </main>
  );
}
function chaptersLinks(research: boolean) {
  const paths = research ? studyLinks : workLinks;
  return paths.map(([title, s]) => (
    <Link key={s} className="button" href={s}>
      {title} ↗
    </Link>
  ));
}
