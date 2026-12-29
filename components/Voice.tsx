"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import styles from "./Voice.module.css";

type Mode = "checking" | "off" | "playing" | "paused" | "ready" | "unavailable";

export default function Voice({
  text,
  onSpeaking,
  onWord,
}: {
  text: string;
  onSpeaking: (active: boolean) => void;
  onWord: (offset: number) => void;
}) {
  const [mode, setMode] = useState<Mode>("checking");
  const notify = useRef(onSpeaking);
  const controller = useRef<{
    toggle: () => void;
    chapter: (script: string) => void;
  } | null>(null);

  useEffect(() => {
    notify.current = onSpeaking;
  }, [onSpeaking]);

  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth || !window.SpeechSynthesisUtterance) {
      queueMicrotask(() => setMode("unavailable"));
      return;
    }

    let current: SpeechSynthesisUtterance | null = null;
    let script = "";
    let enabled = false;
    let started = false;
    let disposed = false;
    let timer: number | undefined;

    function cancel() {
      clearTimeout(timer);
      if (!current) return;
      current.onboundary = null;
      current.onstart = current.onend = current.onerror = null;
      current = null;
      started = false;
      synth.cancel();
      if (synth.paused) synth.resume();
      notify.current(false);
    }

    function failed() {
      enabled = false;
      cancel();
      setMode("unavailable");
    }

    function read() {
      if (!enabled || disposed || document.hidden || !script.trim()) return;
      const line = new SpeechSynthesisUtterance(script);
      line.lang = "en-IN";
      line.onboundary = (e) =>
        onWord(e.charIndex + Math.max(0, e.charLength || 0));
      current = line;
      setMode("playing");
      line.onstart = () => {
        clearTimeout(timer);
        onWord(-1);
        started = true;
        notify.current(enabled);
      };
      line.onend = () => {
        clearTimeout(timer);
        current = null;
        started = false;
        notify.current(false);
        setMode(enabled ? "ready" : "off");
      };
      line.onerror = failed;
      timer = window.setTimeout(failed, 8000);
      try {
        if (synth.paused) synth.resume();
        synth.speak(line);
      } catch {
        failed();
      }
    }

    function stop() {
      if (!enabled && !current) return;
      enabled = false;
      cancel();
      setMode("off");
    }

    function visibility() {
      if (document.hidden) stop();
    }

    controller.current = {
      toggle() {
        clearTimeout(timer);
        enabled = !enabled;
        if (!enabled) {
          if (current && started) {
            synth.pause();
            notify.current(false);
            setMode("paused");
          } else {
            cancel();
            setMode("off");
          }
        } else if (current) {
          synth.resume();
          notify.current(true);
          setMode("playing");
        } else {
          // The first utterance is started directly by a user gesture.
          read();
        }
      },
      chapter(next) {
        if (script === next) return;
        script = next;
        cancel();
        if (enabled) {
          // Skip intermediate chapters during a fast scroll.
          timer = window.setTimeout(read, 250);
        } else {
          setMode("off");
        }
      },
    };
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", stop);
    return () => {
      disposed = true;
      controller.current = null;
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", stop);
      cancel();
    };
  }, [onWord]);

  useEffect(() => {
    controller.current?.chapter(text);
  }, [text]);

  const label = {
    checking: "Listen to MJ",
    off: "Listen to MJ",
    playing: "Pause MJ",
    paused: "Resume MJ",
    ready: "Mute MJ",
    unavailable: "Voice unavailable",
  }[mode];
  const Icon =
    mode === "playing"
      ? Pause
      : mode === "unavailable"
        ? VolumeX
        : mode === "ready"
          ? Volume2
          : Play;

  return (
    <button
      type="button"
      className={styles.voice}
      disabled={!text.trim() || mode === "checking" || mode === "unavailable"}
      onClick={() => controller.current?.toggle()}
      title={
        mode === "ready" ? "MJ will read the next chapter as you scroll" : label
      }
    >
      <Icon aria-hidden="true" size={16} />
      <span aria-live="polite">{label}</span>
    </button>
  );
}
