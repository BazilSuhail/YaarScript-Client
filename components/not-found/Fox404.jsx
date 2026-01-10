"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const BUBBLES = [
  "Arre yaar… 404?",
  "Yeh page toh compile hi nahi hua",
  "Bhai, route hi ghalat hai",
  "Lafz mila, page nahi",
];

const TRANSITION_SPRING = { type: "spring", stiffness: 300, damping: 16 };

export default function Fox404() {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [blink, setBlink] = useState(false);
  const [poke, setPoke] = useState(false);
  const [bubbleIndex, setBubbleIndex] = useState(null);
  const bubble = bubbleIndex === null ? null : BUBBLES[bubbleIndex];
  const timers = useRef([]);

  // The speech bubble appears after 3 seconds and stays until the fox is pressed.
  useEffect(() => {
    timers.current = [setTimeout(() => setBubbleIndex(0), 3000)];
    return () => timers.current.forEach(clearTimeout);
  }, []);

  // Blink every few seconds. Randomized timing lives in the effect, never in markup.
  useEffect(() => {
    if (reduce) return;
    let closeTimer;
    const id = setInterval(() => {
      setBlink(true);
      closeTimer = setTimeout(() => setBlink(false), 150);
    }, 4200);
    return () => {
      clearInterval(id);
      clearTimeout(closeTimer);
    };
  }, [reduce]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Each press moves the bubble to the next line and keeps it visible.
  const pokeFox = () => {
    setBubbleIndex((index) => ((index ?? -1) + 1) % BUBBLES.length);
    setPoke(true);
    timers.current.forEach(clearTimeout);
    timers.current = [setTimeout(() => setPoke(false), 750)];
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      pokeFox();
    }
  };

  const lively = hovered || poke;

  const breathing = poke
    ? { y: [0, -15, 0] }
    : hovered
      ? { y: -4, scale: 1.03 }
      : reduce
        ? { y: 0 }
        : { y: [0, -3, 0] };

  const breathingTransition = poke
    ? { duration: 0.55, times: [0, 0.35, 1], ease: "easeOut" }
    : hovered
      ? TRANSITION_SPRING
      : { duration: 4.2, repeat: Infinity, ease: "easeInOut" };

  const leftEar = hovered
    ? { rotate: -20, y: -2 }
    : reduce
      ? { rotate: 0 }
      : { rotate: [0, -15, 4, 0] };
  const rightEar = hovered
    ? { rotate: 20, y: -2 }
    : reduce
      ? { rotate: 0 }
      : { rotate: [0, 15, -4, 0] };
  const earTransition = hovered
    ? TRANSITION_SPRING
    : { duration: 0.8, repeat: Infinity, repeatDelay: 4.1, times: [0, 0.3, 0.55, 1] };

  const tailAnimate = lively
    ? { rotate: [-3, 9, -3] }
    : reduce
      ? { rotate: 0 }
      : { rotate: [-2, 5, -2] };
  const tailTransition = lively
    ? { duration: 1.15, repeat: Infinity, ease: "easeInOut" }
    : { duration: 3.2, repeat: Infinity, ease: "easeInOut" };

  const headAnimate = hovered
    ? { rotate: 5 }
    : reduce
      ? { rotate: 0 }
      : { rotate: [0, 0, 4, 0, 0, -4, 0] };
  const headTransition = hovered
    ? TRANSITION_SPRING
    : { duration: 9, repeat: Infinity, ease: "easeInOut" };

  const eyeScale = blink && !reduce ? 0.08 : hovered ? 1.14 : 1;

  return (
    <div className="relative w-full">
      <AnimatePresence>
        {bubble && (
          <div
            className="pointer-events-none absolute z-20"
            style={{ left: "48%", top: "10%", transform: "translate(calc(-100% - 0.75rem), -50%)" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="relative max-w-[10rem] rounded-2xl rounded-br-sm border border-sky-400/50 bg-slate-900/95 px-3 py-2 text-center font-mono text-xs font-medium text-sky-200 shadow-xl shadow-sky-500/20 backdrop-blur-md sm:max-w-[13rem]"
            >
              {bubble}
              <span
                aria-hidden="true"
                className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-r border-t border-sky-400/50 bg-slate-900/95"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <svg
        viewBox="0 -60 760 520"
        role="img"
        className="h-auto w-full overflow-visible drop-shadow-[0_0_32px_rgba(56,189,248,0.18)]"
      >
        <title>Sad fox sitting on a 404</title>
        <defs>
          <linearGradient id="nfDigit" x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="45%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
          <radialGradient id="nfHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#0ea5e9" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="nfFur" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="nfFurLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
          <linearGradient id="nfTail" x1="0" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#075985" />
          </linearGradient>
        </defs>

        {/* Backdrop: concentric arcs, plus marks, ground dune and shadow */}
        <g aria-hidden="true" fill="none" stroke="#7dd3fc" strokeWidth="2" opacity="0.15">
          <circle cx="380" cy="250" r="300" strokeDasharray="4 10" />
          <circle cx="380" cy="250" r="340" />
          <circle cx="380" cy="250" r="390" strokeDasharray="2 14" />
          <path d="M60 60 v16 M52 68 h16 M700 40 v16 M692 48 h16 M24 330 v16 M16 338 h16 M736 360 v16 M728 368 h16" strokeLinecap="round" />
          <path d="M-20 440 C 140 410 260 436 380 424 C 500 412 620 438 780 420" />
        </g>
        <ellipse cx="380" cy="430" rx="300" ry="16" fill="#020617" opacity="0.4" aria-hidden="true" />

        {/* Ambient halo behind the lockup */}
        <ellipse cx="380" cy="250" rx="260" ry="215" fill="url(#nfHalo)" aria-hidden="true" />

        {/* 404 numerals */}
        <g
          aria-hidden="true"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g stroke="#020617" strokeWidth="46" opacity="0.85">
            <path d="M160 104 L46 282 L210 282" />
            <path d="M160 104 L160 396" />
            <ellipse cx="380" cy="250" rx="118" ry="148" />
            <path d="M664 104 L550 282 L714 282" />
            <path d="M664 104 L664 396" />
          </g>
          <g stroke="url(#nfDigit)" strokeWidth="30">
            <path d="M160 104 L46 282 L210 282" />
            <path d="M160 104 L160 396" />
            <ellipse cx="380" cy="250" rx="118" ry="148" />
            <path d="M664 104 L550 282 L714 282" />
            <path d="M664 104 L664 396" />
          </g>
          {/* Rim highlights on the zero */}
          <g stroke="#e0f2fe" strokeWidth="5" strokeLinecap="round" opacity="0.55">
            <path d="M286 176 C 302 138 336 112 372 106" />
            <path d="M270 306 C 284 346 320 388 372 394" opacity="0.28" />
          </g>
          <g stroke="#7dd3fc" strokeWidth="3" strokeLinecap="round" opacity="0.5">
            <path d="M476 330 C 462 360 430 388 392 396" />
          </g>
        </g>

        {/* Fox perched on the zero */}
        <g transform="translate(380 -38) scale(1.3)">
          <motion.g
            animate={breathing}
            transition={breathingTransition}
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
          >
            {/* Tail */}
            <motion.g
              animate={tailAnimate}
              transition={tailTransition}
              style={{ transformBox: "fill-box", transformOrigin: "18% 30%" }}
            >
              <path
                d="M26 76 C 56 54 92 58 106 80 C 118 100 112 122 98 134 L 106 146 L 86 138 C 78 130 79 120 88 114 C 72 108 62 96 60 86 C 48 84 36 88 28 96 Z"
                fill="url(#nfTail)"
                stroke="#082f49"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path
                d="M97 130 C 99 134 102 140 106 146 L 86 138 C 90 136 94 133 97 130 Z"
                fill="#f0f9ff"
              />
            </motion.g>

            {/* Body */}
            <path
              d="M0 106 C-22 106 -36 90 -35 68 C-34 44 -20 26 0 26 C20 26 34 44 35 68 C36 90 22 106 0 106 Z"
              fill="url(#nfFur)"
              stroke="#082f49"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Chest */}
            <path
              d="M0 40 C-14 48 -18 70 -14 92 C-8 100 8 100 14 92 C18 70 14 48 0 40 Z"
              fill="url(#nfFurLight)"
              opacity="0.95"
            />
            {/* Front paws */}
            <ellipse cx="-14" cy="100" rx="12" ry="7" fill="#e0f2fe" stroke="#082f49" strokeWidth="3" />
            <ellipse cx="14" cy="100" rx="12" ry="7" fill="#e0f2fe" stroke="#082f49" strokeWidth="3" />

            {/* Head + ears */}
            <motion.g
              animate={headAnimate}
              transition={headTransition}
              style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            >
              <motion.g
                animate={leftEar}
                transition={earTransition}
                style={{ transformBox: "fill-box", transformOrigin: "78% 100%" }}
              >
                <path
                  d="M-30 -12 L-46 -64 L-2 -34 Z"
                  fill="url(#nfFur)"
                  stroke="#082f49"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <path d="M-28 -18 L-38 -52 L-12 -32 Z" fill="#7dd3fc" opacity="0.85" />
                <path d="M-44 -58 L-46 -64 L-38 -59 Z" fill="#075985" />
              </motion.g>
              <motion.g
                animate={rightEar}
                transition={earTransition}
                style={{ transformBox: "fill-box", transformOrigin: "22% 100%" }}
              >
                <path
                  d="M30 -12 L46 -64 L2 -34 Z"
                  fill="url(#nfFur)"
                  stroke="#082f49"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <path d="M28 -18 L38 -52 L12 -32 Z" fill="#7dd3fc" opacity="0.85" />
                <path d="M44 -58 L46 -64 L38 -59 Z" fill="#075985" />
              </motion.g>

              <path
                d="M0 -30 L32 -10 L26 20 L0 34 L-26 20 L-32 -10 Z"
                fill="url(#nfFur)"
                stroke="#082f49"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path d="M0 -28 L6 -12 L0 -4 L-6 -12 Z" fill="#e0f2fe" opacity="0.55" />
              <path d="M-26 6 L-38 12 L-27 14 Z M26 6 L38 12 L27 14 Z" fill="#7dd3fc" opacity="0.75" />

              {/* Muzzle */}
              <path d="M0 8 L11 17 L0 24 L-11 17 Z" fill="#e0f2fe" opacity="0.95" />

              {/* Eyes */}
              {poke ? (
                <g
                  fill="none"
                  stroke="#082f49"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                >
                  <path d="M-18 -1 Q-12 -8 -6 -1" />
                  <path d="M6 -1 Q12 -8 18 -1" />
                </g>
              ) : (
                <motion.g
                  animate={{ scaleY: eyeScale, scaleX: hovered ? 0.92 : 1 }}
                  transition={{ duration: 0.16 }}
                  style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
                >
                  <ellipse cx="-12" cy="-2" rx="4.4" ry="6" fill="#082f49" />
                  <ellipse cx="12" cy="-2" rx="4.4" ry="6" fill="#082f49" />
                  <circle cx="-10.8" cy="-4" r="1.5" fill="#f0f9ff" />
                  <circle cx="13.2" cy="-4" r="1.5" fill="#f0f9ff" />
                </motion.g>
              )}

              {/* Nose + mouth */}
              <path d="M0 11 L5 15.5 L0 20 L-5 15.5 Z" fill="#082f49" />
              <path
                d="M0 20 L0 23 M0 23 Q-5 27 -8.5 22.5 M0 23 Q5 27 8.5 22.5"
                fill="none"
                stroke="#082f49"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Whisker dots */}
              <g fill="#075985" opacity="0.7">
                <circle cx="-16" cy="14" r="1.2" />
                <circle cx="-19" cy="18" r="1.2" />
                <circle cx="-15" cy="21" r="1.2" />
                <circle cx="16" cy="14" r="1.2" />
                <circle cx="19" cy="18" r="1.2" />
                <circle cx="15" cy="21" r="1.2" />
              </g>
            </motion.g>
          </motion.g>

          {poke && (
            <motion.g
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: [0, 1, 0], scale: [0.4, 1.25, 1.5] }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
            >
              <g stroke="#7dd3fc" strokeWidth="3" strokeLinecap="round">
                <path d="M-78 -52 L-78 -34 M-87 -43 L-69 -43" />
                <path d="M76 -68 L76 -50 M67 -59 L85 -59" />
                <circle cx="92" cy="-18" r="2.5" fill="#7dd3fc" stroke="none" />
              </g>
            </motion.g>
          )}

          {/* Focus ring */}
          {focused && (
            <motion.ellipse
              cx="0"
              cy="2"
              rx="100"
              ry="96"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeDasharray="7 8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              aria-hidden="true"
            />
          )}

          {/* Interactive hit target */}
          <motion.g
            role="button"
            tabIndex={0}
            aria-label="Say hello to the YaarScript fox"
            className="cursor-pointer outline-none"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onClick={pokeFox}
            onKeyDown={handleKeyDown}
          >
            <rect x="-110" y="-78" width="230" height="200" fill="transparent" />
          </motion.g>
        </g>
      </svg>
    </div>
  );
}
