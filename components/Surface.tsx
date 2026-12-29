import { useEffect, useRef } from "react";

export default function Surface() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const plate = canvas.parentElement!;
    const size = 320,
      frame = ctx.createImageData(size, size);
    let id = 0,
      last = -100,
      x = 0,
      y = 0,
      u = 0,
      v = 0;
    const pointer = (e: PointerEvent) => {
      u = e.clientX / innerWidth - 0.5;
      v = e.clientY / innerHeight - 0.5;
    };
    const draw = (now: number) => {
      if (!quiet) id = requestAnimationFrame(draw);
      if (now - last < 40) return;
      last = now;
      x += (u - x) * 0.12;
      y += (v - y) * 0.12;
      plate.style.transform =
        "perspective(950px) rotateY(" +
        x * 22 +
        "deg) rotateX(" +
        -y * 19 +
        "deg)";
      const t = quiet ? 0 : now * 0.00047;
      const { sin, cos, abs, exp } = Math;
      const a = cos(t) * 0.24 + x * 0.45,
        b = sin(t) * 0.21 + y * 0.45;
      for (let j = 0, k = 0; j < size; j++) {
        const py = j / size - 0.5,
          bend = sin(py * 5 + t) * 0.22;
        for (let i = 0; i < size; i++) {
          const px = i / size - 0.5;
          const d = abs(
            py +
              0.08 +
              0.29 * sin(4 * px + a * 4 + bend) +
              b +
              0.11 * cos(5 * py + px * 3 + t),
          );
          const rim = exp(-d * 32),
            silver = exp(-d * 7),
            glow = exp(-abs(d - 0.046) * 55);
          const base =
            14 + 22 * (0.5 + 0.5 * sin(7 * px - 5 * py + t)) + 190 * silver;
          frame.data[k++] = base + 105 * rim + 72 * glow;
          frame.data[k++] = base + 117 * rim - 14 * glow;
          frame.data[k++] =
            base + 22 + 136 * rim - 83 * glow + 36 * sin(d * 34) * silver;
          frame.data[k++] = 255;
        }
      }
      ctx.putImageData(frame, 0, 0);
    };
    draw(0);
    if (!quiet) window.addEventListener("pointermove", pointer);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("pointermove", pointer);
    };
  }, []);
  return <canvas width={320} height={320} ref={ref} aria-hidden />;
}
