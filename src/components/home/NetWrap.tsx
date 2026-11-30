"use client";

import { motion } from "motion/react";
import { useId } from "react";
import story from "@/content/hamper-story.json";

function Confetti() {
  return (
    <g>
      {Array.from({ length: 20 }, (_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const distance = 100 + ((i * 29) % 75);
        return (
          <motion.g
            key={i}
            initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            animate={{ x: Math.cos(angle) * distance, y: Math.sin(angle) * distance * 0.7 + 40, rotate: 240, opacity: 0 }}
            transition={{ duration: 1.4, delay: 0.4, ease: "easeOut" }}
          >
            <rect x="196" y="200" width="9" height="6" rx="2" fill={["#c9a24b", "#f4c9d3", "#d9c6ee", "#4c1828"][i % 4]} />
          </motion.g>
        );
      })}
    </g>
  );
}

/** Lilac net drawn around a basket (400 x 440 space), topped with the real bow. */
export default function NetWrap() {
  // Two copies can be on the page, so each needs its own gradient id.
  const fill = useId();
  const [x, y, width, height] = story.topper.box;
  return (
    <motion.g exit={{ opacity: 0 }}>
      <motion.g
        style={{ originY: 1 }}
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      >
        <linearGradient id={fill} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a566d6" stopOpacity="0.68" />
          <stop offset="0.3" stopColor="#c99bea" stopOpacity="0.4" />
          <stop offset="0.55" stopColor="#b57edc" stopOpacity="0.58" />
          <stop offset="0.8" stopColor="#d3adee" stopOpacity="0.38" />
          <stop offset="1" stopColor="#9d5fd0" stopOpacity="0.68" />
        </linearGradient>
        <path d="M188 106C160 185 108 295 98 418C140 440 262 440 304 418C292 295 242 185 212 106Z" fill={`url(#${fill})`} />
        <g fill="none" stroke="#8e4fc4" strokeOpacity="0.35" strokeWidth="1.2">
          <path d="M193 110C172 200 134 310 124 427" />
          <path d="M198 110C188 220 167 330 164 433" />
          <path d="M202 110C212 220 230 330 234 433" />
          <path d="M207 110C230 200 268 310 278 427" />
        </g>
        <g fill="#fff" fillOpacity="0.85">
          {[
            [172, 262],
            [232, 300],
            [150, 366],
            [205, 392],
            [250, 368],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="3" />
          ))}
        </g>
      </motion.g>
      <motion.g initial={{ scale: 0, rotate: -25 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.55 }}>
        <image href={story.topper.image} x={x} y={y} width={width} height={height} />
      </motion.g>
      <Confetti />
    </motion.g>
  );
}
