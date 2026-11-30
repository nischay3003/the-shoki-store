"use client";

import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import NetWrap from "@/components/home/NetWrap";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import story from "@/content/hamper-story.json";
import { messages, whatsappLink } from "@/lib/whatsapp";

// Photos and positions live in src/content/hamper-story.json. Boxes are [x, y, width, height] in a
// 400 x 440 space, listed back to front.
const items = story.items;
const ALL = items.map((i) => i.key);

/** Each item flies in from its own side. */
function entry(index: number) {
  const side = index % 2 === 0 ? -1 : 1;
  return { x: side * (150 + (index % 3) * 25), y: -260 + (index % 4) * 45, rotate: side * 60 };
}

function Basket({ picked, wrapped }: { picked: string[]; wrapped: boolean }) {
  const [bx, by, bw, bh] = story.basket.box;
  const names = items.filter((i) => picked.includes(i.key)).map((i) => i.label);
  return (
    <svg
      viewBox="0 0 400 440"
      className="h-full w-full overflow-visible"
      role="img"
      aria-label={`Hamper basket ${names.length ? `holding ${names.join(", ")}` : "that is empty"}${wrapped ? ", wrapped in lilac net with a white bow" : ""}`}
    >
      <ellipse cx="200" cy="426" rx="130" ry="8" fill="#4c1828" opacity="0.14" />
      <image href={story.basket.back} x={bx} y={by} width={bw} height={bh} />
      <AnimatePresence>
        {items.map((item, index) => {
          if (!picked.includes(item.key)) return null;
          const [x, y, width, height] = item.box;
          return (
            <motion.g
              key={item.key}
              initial={{ ...entry(index), opacity: 0 }}
              animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              exit={{ ...entry(index), opacity: 0, transition: { duration: 0.35 } }}
              transition={{ type: "spring", stiffness: 130, damping: 13 }}
            >
              <image
                href={item.image}
                x={x}
                y={y}
                width={width}
                height={height}
                transform={`rotate(${item.rotate} ${x + width / 2} ${y + height / 2})`}
              />
            </motion.g>
          );
        })}
      </AnimatePresence>
      {/* Front of the basket sits over the items, so they look tucked inside. */}
      <image href={story.basket.front} x={bx} y={by} width={bw} height={bh} />
      <AnimatePresence>{wrapped && <NetWrap />}</AnimatePresence>
    </svg>
  );
}

export default function HamperPack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.45 });
  const reduced = useReducedMotion();
  const [picked, setPicked] = useState<string[]>([]);
  const [wrapped, setWrapped] = useState(false);
  // idle: nothing yet. demo: packing itself. done: demo finished. user: the visitor is in charge.
  const [mode, setMode] = useState<"idle" | "demo" | "done" | "user">("idle");
  const timers = useRef<number[]>([]);
  const mine = mode === "user";

  const stopDemo = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  // If nobody taps within 3 seconds of seeing it, show how it works.
  useEffect(() => {
    if (!inView || reduced || mine || mode === "demo" || mode === "done") return;
    const wait = window.setTimeout(() => {
      setMode("demo");
      ALL.forEach((key, i) => {
        timers.current.push(window.setTimeout(() => setPicked((p) => [...p, key]), i * 500));
      });
      timers.current.push(
        window.setTimeout(() => setWrapped(true), ALL.length * 500 + 900),
        window.setTimeout(() => setMode("done"), ALL.length * 500 + 2600),
      );
    }, 3000);
    return () => window.clearTimeout(wait);
  }, [inView, reduced, mine, mode]);

  useEffect(() => stopDemo, []);

  // Phones: the floating WhatsApp bar would cover these buttons, so hide it while building.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-packing", inView);
    return () => document.documentElement.removeAttribute("data-packing");
  }, [inView]);

  function toggle(key: string) {
    setWrapped(false);
    if (!mine) {
      // First tap takes over from the demo and starts a fresh basket.
      stopDemo();
      setMode("user");
      setPicked([key]);
      return;
    }
    setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]));
  }

  function replay() {
    stopDemo();
    setPicked([]);
    setWrapped(false);
    setMode("idle");
  }

  const chosen = mine ? picked : [];
  const list = items.filter((i) => chosen.includes(i.key)).map((i) => i.label);
  const link = whatsappLink(messages.custom(`I packed this on your website: ${list.join(", ")}. Can you make it?`));
  const caption = mine
    ? wrapped
      ? story.captions.wrapped
      : picked.length
        ? story.captions.packing
        : story.captions.empty
    : mode === "demo"
      ? story.captions.demo
      : mode === "done"
        ? story.captions.demoDone
        : story.captions.empty;
  const btn =
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-sm font-semibold tracking-wide transition-colors";

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className="mx-auto flex w-full max-w-[1100px] flex-col items-center gap-3 px-4 md:gap-5 md:px-8 lg:flex-row lg:gap-14">
        <div className="aspect-[400/440] w-full max-w-[250px] pt-2 md:max-w-[420px] md:pt-6 lg:order-2 lg:flex-1">
          <Basket picked={picked} wrapped={wrapped} />
        </div>

        <div className="flex w-full flex-col items-center gap-3 md:gap-5 lg:flex-1 lg:items-start">
          <div className="flex flex-col items-center gap-1 text-center md:gap-2 lg:items-start lg:text-left">
            <h2 className="font-serif text-3xl font-semibold leading-[1.02] md:text-6xl">{story.title}</h2>
            <p className="min-h-12 text-[15px] leading-relaxed text-claret-2 md:text-lg" aria-live="polite">
              {caption}
            </p>
          </div>

          <div className="grid w-full max-w-md grid-cols-4 gap-1.5 sm:gap-2" role="group" aria-label="Add items to your hamper">
            {items.map((item) => {
              const on = chosen.includes(item.key);
              return (
                <motion.button
                  key={item.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(item.key)}
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ y: -4 }}
                  className={`flex min-h-[84px] min-w-0 flex-col items-center justify-between gap-1 rounded-2xl border-[1.5px] px-1 py-2 text-[10px] font-semibold transition-colors sm:min-h-[100px] sm:text-xs ${
                    on ? "border-claret bg-claret text-cream" : "border-claret/40 bg-sand/60 text-claret hover:bg-sand"
                  }`}
                >
                  <Image src={item.image} alt="" width={104} height={104} sizes="52px" className="h-10 w-full object-contain sm:h-12" />
                  <span className="leading-tight">{item.label}</span>
                </motion.button>
              );
            })}
          </div>

          <div className="flex min-h-12 flex-wrap justify-center gap-3 lg:justify-start">
            <button
              type="button"
              disabled={!mine || picked.length === 0 || wrapped}
              onClick={() => setWrapped(true)}
              className={`${btn} border-[1.5px] border-claret text-claret enabled:hover:bg-claret enabled:hover:text-cream disabled:opacity-40`}
            >
              {wrapped && mine ? "Wrapped" : "Wrap it"}
            </button>
            {list.length > 0 && (
              <a href={link} target="_blank" rel="noopener noreferrer" className={`${btn} bg-claret text-cream hover:bg-claret-2`}>
                <WhatsAppIcon /> Send my hamper
              </a>
            )}
          </div>

          <p className="flex flex-wrap items-center justify-center gap-x-5 text-[13px] font-semibold">
            {wrapped && mine && (
              <button type="button" onClick={() => setWrapped(false)} className="min-h-11 underline underline-offset-4">
                Back to my basket
              </button>
            )}
            <Link href="/custom-hamper" className="inline-flex min-h-11 items-center underline underline-offset-4">
              Add budget and occasion
            </Link>
            {mode !== "idle" && (
              <button type="button" onClick={replay} className="min-h-11 underline underline-offset-4">
                Start again
              </button>
            )}
          </p>
        </div>
      </div>
    </MotionConfig>
  );
}
