"use client";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";
import times from "@/data/narration.json";
import styles from "./Voice.module.css";

export default function Voice({
  track,
  autoAdvance,
  onCue,
  onFinish,
}: {
  track: number;
  autoAdvance: boolean;
  onFinish: () => void;
  onCue: (cue: number) => void;
}) {
  const next = useEffectEvent(onFinish);
  const wantsNarration = useEffectEvent(() => autoAdvance);
  const previousTrack = useRef(track);
  const audio = useRef<HTMLAudioElement>(null);
  const enabled = useRef(false);
  const [mode, setMode] = useState<
    "off" | "playing" | "paused" | "ready" | "retry"
  >("off");
  useEffect(() => {
    const a = audio.current!;
    // Apply the opt-in once when leaving the introduction. A later pause
    // must survive chapter changes, even with auto-advance selected.
    if (previousTrack.current === 0 && track > 0 && wantsNarration())
      enabled.current = true;
    previousTrack.current = track;
    let timer: number | undefined;
    const stop = () => {
      clearTimeout(timer);
      enabled.current = false;
      a.pause();
      setMode("paused");
    };
    const hide = () => {
      if (document.hidden && enabled.current) stop();
    };
    const update = () =>
      !a.paused &&
      onCue(times[track].filter((t) => t <= a.currentTime).length - 1);
    const play = () => {
      setMode("playing");
      update();
    };
    const done = () => {
      setMode("ready");
      timer = window.setTimeout(() => {
        if (enabled.current && a.ended) next();
      }, 1250);
      onCue(-1);
    };
    const pause = () => {
      if (!a.ended) setMode("paused");
    };
    a.addEventListener("timeupdate", update);
    a.addEventListener("playing", play);
    a.addEventListener("ended", done);
    a.addEventListener("pause", pause);
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", stop);
    a.src = "/mj/" + track + ".mp3?v=5";
    onCue(-1);
    let active = true;
    if (enabled.current)
      a.play().catch(() => {
        if (active) {
          enabled.current = false;
          setMode("retry");
        }
      });
    else setMode("off");
    return () => {
      active = false;
      clearTimeout(timer);
      a.removeEventListener("timeupdate", update);
      a.removeEventListener("playing", play);
      a.removeEventListener("pause", pause);
      a.removeEventListener("ended", done);
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", stop);
      a.pause();
    };
  }, [track, onCue]);
  const Icon = mode === "playing" ? Pause : mode === "ready" ? Volume2 : Play;
  return (
    <>
      <audio ref={audio} preload="none" />
      <button
        type="button"
        className={styles.voice}
        onClick={() => {
          const a = audio.current!;
          if (enabled.current) {
            enabled.current = false;
            a.pause();
            if (mode === "ready") setMode("off");
          } else {
            enabled.current = true;
            if (mode === "retry") a.load();
            a.play().catch((e) => {
              if (e.name !== "AbortError") {
                enabled.current = false;
                setMode("retry");
              }
            });
          }
        }}
      >
        <Icon size={16} aria-hidden />
        {
          {
            off: "Listen to MJ",
            playing: "Pause MJ",
            paused: "Resume MJ",
            ready: "Mute MJ",
            retry: "Retry audio",
          }[mode]
        }
      </button>
    </>
  );
}
