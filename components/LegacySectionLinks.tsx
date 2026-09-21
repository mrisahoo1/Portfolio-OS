"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

// Keep previously shared section links useful after splitting the long homepage.
const destinations: Record<string, string> = {
  "#projects": "/projects#projects", "#demo-lab": "/projects#demo-lab",
  "#work": "/experience#work", "#stack": "/experience#stack",
  "#leadership": "/about#leadership", "#human-layer": "/about#human-layer",
  "#contact": "/contact", "#impact": "/experience", "#ask": "/contact#ask",
};

export function LegacySectionLinks() {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    const follow = () => {
      if (pathname === "/" && destinations[window.location.hash]) {
        router.replace(destinations[window.location.hash]);
      }
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [pathname, router]);
  return null;
}
