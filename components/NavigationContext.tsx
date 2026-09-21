"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";

export const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "Demos", href: "#demo-lab" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#work" },
  { label: "AI Stack", href: "#stack" },
  { label: "Leadership", href: "#leadership" },
  { label: "Beyond Code", href: "#human-layer" },
  { label: "Contact", href: "#contact" },
];
const NavigationContext = createContext("home");
export const useActiveSection = () => useContext(NavigationContext);
export function NavigationProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const marker = Math.min(window.innerHeight * 0.3, 240);
      let current = "home";
      for (const item of navigationItems) {
        const el = document.getElementById(item.href.slice(1));
        if (el && el.getBoundingClientRect().top <= marker) current = el.id;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4
      )
        current = "contact";
      setActive(current);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <NavigationContext.Provider value={active}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </NavigationContext.Provider>
  );
}
