import { useEffect, useRef } from "react";
import levels from "@/data/mouth.json";
import styles from "./Guide.module.css";

// One floating face stays mounted while the chapters change under it.
export default function Surface({
  index,
  track,
}: {
  index: number;
  track: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const audio = canvas.parentElement!.querySelector("audio")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let id = 0,
      last = -100,
      lookX = 0,
      lookY = 0,
      px = 0,
      py = 0,
      sy = scrollY,
      velocity = 0,
      jaw = 0;
    const pointer = (e: PointerEvent) => {
      px = e.clientX / innerWidth - 0.5;
      py = e.clientY / innerHeight - 0.5;
    };
    const { sin, cos, PI } = Math;
    function draw(now: number) {
      id = requestAnimationFrame(draw);
      if (!ctx || now - last < 24) return;
      last = now;
      const quiet = motion.matches,
        t = quiet ? 0 : now * 0.001;
      velocity = quiet
        ? 0
        : Math.max(-1, Math.min(1, velocity * 0.84 + (scrollY - sy) * 0.006));
      sy = scrollY;
      lookX += ((quiet ? 0 : px) - lookX) * 0.15;
      lookY += ((quiet ? 0 : py) - lookY) * 0.15;
      const track = Number(canvas.dataset.track);
      const volume = audio.paused
        ? 0
        : parseInt(
            levels[track][Math.floor(audio.currentTime * 25)] || "0",
            16,
          ) / 15;
      jaw += (volume - jaw) * 0.62;
      ctx.clearRect(0, 0, 320, 320);
      ctx.save();
      ctx.translate(
        160 + sin(t * 1.4) * 6 + lookX * 13,
        160 + sin(t * 2.2) * 9 + lookY * 13 - velocity * 18,
      );
      ctx.rotate(0.07 * sin(t * 1.9) + lookX * 0.25 + velocity * 0.29);
      ctx.scale(1 + velocity * 0.09, 1 - velocity * 0.09);
      ctx.beginPath();
      for (let i = 0; i <= 144; i++) {
        const a = (i * PI) / 72,
          r =
            120 +
            5 * sin(3 * a + t * 2.3) +
            3 * cos(5 * a - t * 1.8) +
            3 * sin(2 * a + t * 3) +
            jaw * 4;
        ctx.lineTo(r * cos(a), r * 0.93 * sin(a));
      }
      ctx.closePath();
      const metal = ctx.createRadialGradient(
        -38 + lookX * 28,
        -43,
        3,
        0,
        0,
        124,
      );
      [
        "#fffdf9",
        "#cacdd5",
        "#7f8495",
        "#e2dede",
        "#f7ece3",
        "#676576",
        "#25273a",
        "#ffa67e",
      ].forEach((v, i) =>
        metal.addColorStop([0, 0.33, 0.55, 0.72, 0.81, 0.93, 0.98, 1][i], v),
      );
      ctx.fillStyle = metal;
      ctx.fill();
      ctx.strokeStyle = "#fff9ef";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.clip();
      // Curved studio reflections wrap around the moving silhouette.
      ctx.save();
      ctx.rotate(0.35 + sin(t) * 0.28 + lookX * 0.6);
      const gloss = ctx.createLinearGradient(0, -106, 0, -26);
      gloss.addColorStop(0, "#fff");
      gloss.addColorStop(0.28, "#494c60");
      gloss.addColorStop(0.76, "#edf0ff");
      gloss.addColorStop(1, "#fff2");
      ctx.fillStyle = gloss;
      ctx.beginPath();
      ctx.moveTo(-124, -14);
      ctx.bezierCurveTo(-52, -162, 15, -10 + 25 * sin(t), 125, -46);
      ctx.lineTo(94, -137);
      ctx.lineTo(-127, -132);
      ctx.fill();
      ctx.restore();
      function oval(x: number, y: number, w: number, h: number, color: string) {
        ctx!.beginPath();
        ctx!.ellipse(x, y, w, h, 0, 0, 2 * PI);
        ctx!.fillStyle = color;
        ctx!.fill();
      }
      ctx.translate(lookX * 50, 6 + lookY * 35);
      const blink = quiet
        ? 1
        : 1 - 0.96 * Math.pow(Math.max(0, cos(t * 1.65 + 2)), 190);
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 39, -12);
        ctx.scale(1, blink);
        oval(0, 0, 21, 31, "#ffffff99");
        oval(0, 1, 19, 29, "#10111b");
        oval(lookX * 11 - 5, lookY * 10 - 10, 6, 8, "white");
        oval(6, 7, 3, 4, "#ffb899");
        ctx.restore();
        oval(side * 62, 24, 12, 4, "#fc905c88");
      }
      ctx.beginPath();
      ctx.moveTo(-17, 31);
      ctx.quadraticCurveTo(0, 44 - jaw * 26, 17, 31);
      ctx.bezierCurveTo(12, 45 + jaw * 27, -12, 45 + jaw * 27, -17, 31);
      ctx.fillStyle = "#141320";
      ctx.fill();
      if (jaw > 0.29) oval(0, 40 + jaw * 14, 8, jaw * 5, "#ff9f81");
      ctx.restore();
    }
    window.addEventListener("pointermove", pointer);
    draw(0);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("pointermove", pointer);
    };
  }, []);
  return (
    <canvas
      className={styles.guideFace}
      data-track={track}
      data-stop={index < 0 ? "intro" : index % 3}
      width="320"
      height="320"
      ref={ref}
      aria-hidden
    />
  );
}
