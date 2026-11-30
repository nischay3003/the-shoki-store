"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Headings and cards rise in as they come into view, on every page.
// Uses the Web Animations API, so nothing is ever left hidden: if this script does not run,
// the page is simply shown as normal.
export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    // After the first load there is no splash to wait for.
    const intro = window.setTimeout(() => document.documentElement.style.setProperty("--intro", "0s"), 2500);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.clearTimeout(intro);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            observer.unobserve(e.target);
            e.target.animate(
              [
                { opacity: 0, transform: "translateY(60px) scale(0.94)" },
                { opacity: 1, transform: "translateY(0) scale(1)" },
              ],
              {
                duration: 700,
                delay: Math.min(i, 5) * 120,
                easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
                fill: "backwards",
              },
            );
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    // Wait a moment for the new page's content to be in place.
    const start = window.setTimeout(() => {
      document.querySelectorAll("main h2, main section li, main ul.grid > li").forEach((el) => observer.observe(el));
    }, 120);

    return () => {
      window.clearTimeout(intro);
      window.clearTimeout(start);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
