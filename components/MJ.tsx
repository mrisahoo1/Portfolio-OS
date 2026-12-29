"use client";

import { useEffect, useId, useRef } from "react";
import s from "./MJ.module.css";

export default function MJ({ speaking }: { speaking: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const fill = (name: string) => "url(#mj" + id + name + ")";

  useEffect(() => {
    const node = svg.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let px = 0,
      py = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      node.style.removeProperty("--look");
      node.style.removeProperty("--lean");
    };
    const track = (event: PointerEvent) => {
      if (motion.matches || event.pointerType === "touch") return;
      px = event.clientX;
      py = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = node.getBoundingClientRect();
        const x = Math.tanh((px - box.left - box.width / 2) / 220);
        const y = Math.tanh((py - box.top - box.height * 0.42) / 200);
        node.style.setProperty(
          "--look",
          "translate(" + x * 10 + "px," + y * 6 + "px)",
        );
        node.style.setProperty("--lean", x * 5 + "deg");
      });
    };
    window.addEventListener("pointermove", track, { passive: true });
    document.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      reset();
      window.removeEventListener("pointermove", track);
      document.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  const surfaces = {
    shell: ["#fffef9", "#faf8f3", "#d5d5dd", "#8b91a6"],
    red: ["#ffac88", "#ff553e", "#db2838", "#87152e"],
    ink: ["#58647d", "#30394f", "#1c2032", "#0a0f20"],
    glass: ["#33415e", "#151e32", "#0b1022", "#24203c"],
  };

  return (
    <svg
      ref={svg}
      className={s.mj}
      data-speaking={speaking}
      viewBox="0 0 320 320"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {Object.entries(surfaces).map(([name, colors]) => (
          <radialGradient
            key={name}
            id={"mj" + id + name}
            cx="36%"
            cy="14%"
            r="90%"
          >
            {colors.map((color, n) => (
              <stop
                key={color}
                offset={[0, 0.49, 0.83, 1][n]}
                stopColor={color}
              />
            ))}
          </radialGradient>
        ))}
        <radialGradient id={"mj" + id + "shadow"}>
          <stop stopColor="#121024" stopOpacity=".5" />
          <stop offset="1" stopColor="#141126" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        className={s.shadow}
        fill={fill("shadow")}
        cx="160"
        cy="298"
        rx="85"
        ry="11"
      />
      <g className={s.hover}>
        <g className={s.body}>
          <ellipse cx="160" cy="258" rx="27" ry="16" fill={fill("ink")} />
          <ellipse
            cx="160"
            cy="269"
            rx="15"
            ry="3.8"
            fill="#8cfff1"
            className={s.beacon}
          />
          <path
            d="M108 205 C110 177 210 177 212 205 Q210 262 160 264 Q110 262 108 205"
            fill={fill("shell")}
          />
          <ellipse
            cx="160"
            cy="199"
            rx="42"
            ry="13"
            fill="#382d51"
            opacity=".28"
          />
          <rect
            x="127"
            y="218"
            width="66"
            height="30"
            rx="15"
            fill={fill("red")}
          />
          <path
            d="M144 240v-14l7 8 7-8v14m7-4q0 5 6 4 5 0 5-6v-8h-7"
            fill="none"
            stroke="white"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g className={s.hand}>
          <g transform="rotate(25 81 223)">
            <rect
              x="66"
              y="198"
              width="30"
              height="56"
              rx="15"
              fill={fill("shell")}
            />
            <path d="M66 217h30v7H66z" fill={fill("red")} />
          </g>
        </g>
        <g className={s.wave}>
          <g transform="rotate(18 262 202)">
            <rect
              x="251"
              y="172"
              width="14"
              height="34"
              rx="7"
              fill={fill("shell")}
            />
            <rect
              x="267"
              y="168"
              width="14"
              height="38"
              rx="7"
              fill={fill("shell")}
            />
            <ellipse
              cx="253"
              cy="200"
              rx="8"
              ry="14"
              transform="rotate(-40 253 200)"
              fill={fill("shell")}
            />
            <rect
              x="249"
              y="188"
              width="34"
              height="35"
              rx="15"
              fill={fill("shell")}
            />
            <rect
              x="251"
              y="214"
              width="30"
              height="12"
              rx="6"
              fill={fill("red")}
            />
          </g>
        </g>
        <g className={s.head}>
          <g className={s.antenna}>
            <path d="M160 66V34" stroke="#687184" strokeWidth="7" />
            <circle cx="160" cy="29" r="13" fill={fill("red")} />
            <circle
              cx="157"
              cy="25"
              r="4"
              fill="#ffe8bf"
              className={s.beacon}
            />
          </g>
          {[46, 244].map((x) => (
            <g key={x}>
              <rect
                x={x}
                y="98"
                width="30"
                height="60"
                rx="15"
                fill={fill("red")}
              />
              <rect
                x={x + 9}
                y="116"
                width="12"
                height="26"
                rx="6"
                fill={fill("ink")}
              />
            </g>
          ))}
          <rect
            x="60"
            y="53"
            width="200"
            height="147"
            rx="65"
            fill={fill("shell")}
          />
          <path
            d="M83 83Q108 49 193 60"
            stroke="white"
            strokeWidth="4"
            opacity=".82"
            fill="none"
            strokeLinecap="round"
          />
          <rect
            x="76"
            y="76"
            width="168"
            height="108"
            rx="47"
            fill={fill("ink")}
          />
          <rect
            x="81"
            y="81"
            width="158"
            height="98"
            rx="43"
            fill={fill("glass")}
          />
          <path
            d="M92 115 Q98 87 132 88 H181 Q135 93 92 115"
            fill="#eaf7ff"
            opacity=".13"
          />
          <g className={s.look}>
            <g className={s.eyes} fill="#90fff2">
              {[122, 198].map((x) => (
                <rect
                  key={x}
                  x={x - 10}
                  y="106"
                  width="20"
                  height="35"
                  rx="10"
                />
              ))}
            </g>
            <g fill="#ff7868">
              <ellipse cx="110" cy="147" rx="9" ry="3" />
              <ellipse cx="210" cy="147" rx="9" ry="3" />
            </g>
            {speaking ? (
              <g stroke="#a3fff5" strokeLinecap="round" strokeWidth="4">
                {[-2, -1, 0, 1, 2].map((n) => (
                  <path
                    className={s.bar}
                    key={n}
                    d={"M" + (160 + n * 6) + " 143v14"}
                    style={{ animationDelay: n * -0.13 + "s" }}
                  />
                ))}
              </g>
            ) : (
              <path
                d="M147 147q13 14 26 0"
                stroke="#a3fff5"
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
              />
            )}
          </g>
        </g>
      </g>
    </svg>
  );
}
