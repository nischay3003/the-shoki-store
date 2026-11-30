"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HamperCard } from "@/components/HamperCard";
import story from "@/content/hamper-story.json";
import type { Hamper } from "@/data/types";

// Same net and bow as the hamper builder. Loaded on demand so the animation library stays out of the first load.
const loadNetWrap = () => import("@/components/home/NetWrap");
const NetWrap = dynamic(loadNetWrap, { ssr: false });

const sources = [story.basket.back, story.basket.front, story.topper.image, ...story.items.map((i) => i.image)];

function load(src: string) {
  return new Promise<void>((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
}

// The viewBox lines the basket up with the finished card photo (public/images/hampers/snacks-attack.jpg).
// Re-check it if that photo changes.
function Packing({ playing, onDone }: { playing: boolean; onDone: () => void }) {
  const [bx, by, bw, bh] = story.basket.box;
  const [wrapped, setWrapped] = useState(false);

  // Wrap once the last product has landed.
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setWrapped(true), 1350);
    return () => window.clearTimeout(timer);
  }, [playing]);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 bg-sand ${playing ? "quick-pack" : ""}`}
      onAnimationEnd={(e) => e.target === e.currentTarget && onDone()}
    >
      <svg viewBox="20 27 369 461" className="size-full">
        <ellipse cx="200" cy="426" rx="130" ry="8" fill="#4c1828" opacity="0.14" />
        <image href={story.basket.back} x={bx} y={by} width={bw} height={bh} />
        {story.items.map((item, index) => {
          const [x, y, width, height] = item.box;
          const side = index % 2 === 0 ? -1 : 1;
          const from = {
            "--i": index,
            "--dx": `${side * (190 + (index % 3) * 30)}px`,
            "--dy": `${-280 + (index % 4) * 50}px`,
            "--r": `${side * 70}deg`,
          } as CSSProperties;
          return (
            <g key={item.key} className="quick-pack-item" style={from}>
              <image
                href={item.image}
                x={x}
                y={y}
                width={width}
                height={height}
                transform={`rotate(${item.rotate} ${x + width / 2} ${y + height / 2})`}
              />
            </g>
          );
        })}
        <image href={story.basket.front} x={bx} y={by} width={bw} height={bh} />
        {wrapped && <NetWrap />}
      </svg>
    </div>
  );
}

/**
 * A hamper card that packs itself: products fly into the empty basket, then the finished photo
 * appears. Without JavaScript or with reduced motion it is an ordinary card showing the photo.
 */
export function PackingHamperCard({ hamper }: { hamper: Hamper }) {
  const ref = useRef<HTMLDivElement>(null);
  // photo: finished picture. ready: empty basket waiting to be seen. playing: packing.
  const [stage, setStage] = useState<"photo" | "ready" | "playing">("photo");
  const [run, setRun] = useState(0);
  const [canReplay, setCanReplay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let seen: IntersectionObserver | undefined;

    // Fetch the pictures shortly before the card is reached, so the animation never has gaps.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        Promise.all([loadNetWrap(), ...sources.map(load)]).then(
          () => {
            if (cancelled) return;
            setStage("ready");
            seen = new IntersectionObserver(
              ([e]) => {
                if (!e.isIntersecting) return;
                seen?.disconnect();
                setStage("playing");
              },
              { threshold: 0.6 },
            );
            seen.observe(el);
          },
          () => {}, // A picture failed to load: keep showing the finished photo.
        );
      },
      { rootMargin: "50% 0px" },
    );
    // Watch the whole section: on phones the card itself is off to the side until swiped to.
    near.observe(el.closest("section") ?? el);

    return () => {
      cancelled = true;
      near.disconnect();
      seen?.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <HamperCard
        hamper={hamper}
        overlay={
          stage !== "photo" && (
            <Packing
              key={run}
              playing={stage === "playing"}
              onDone={() => {
                setStage("photo");
                setCanReplay(true);
              }}
            />
          )
        }
      />
      {canReplay && stage === "photo" && (
        <button
          type="button"
          onClick={() => {
            setRun((n) => n + 1);
            setStage("playing");
          }}
          className="absolute left-2.5 top-2.5 min-h-11 rounded-full bg-cream/95 px-4 text-xs font-semibold text-claret shadow-sm hover:bg-cream"
        >
          ↻ Pack again<span className="sr-only">: replay the {hamper.name} animation</span>
        </button>
      )}
    </div>
  );
}
