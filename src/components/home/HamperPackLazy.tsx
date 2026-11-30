"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const HamperPack = dynamic(() => import("./HamperPack"), { ssr: false });

// Downloads the hamper builder only when the visitor gets near it. The box reserves its height so
// nothing below jumps. The banner teaser links to this id.
export function HamperPackLazy() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="pack-your-hamper"
      aria-label="Pack your own hamper"
      className="min-h-[700px] w-full scroll-mt-28 md:min-h-[940px] lg:min-h-[500px] lg:scroll-mt-36"
    >
      {near && <HamperPack />}
    </section>
  );
}
