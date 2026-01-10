"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  RiArrowLeftLine,
  RiBook2Line,
  RiCheckLine,
  RiCodeSSlashLine,
  RiFileCopyLine,
  RiHome5Line,
} from "react-icons/ri";
import DelicateAsciiDots from "@/components/animations/DelicateAsciiDots";
import Fox404 from "@/components/not-found/Fox404";

const ERROR_TEXT = [
  "Error: PageNotFoundError",
  "→ route could not be resolved",
  "→ status 404 · NOT_FOUND",
].join("\n");

const TERMINAL_LINES = [
  { text: "Error: PageNotFoundError", tone: "text-rose-400" },
  { text: "→ route could not be resolved", tone: "text-slate-300" },
  { text: "→ status 404 · NOT_FOUND", tone: "text-slate-400" },
  { text: '→ bolo: "Arre yaar, ghalat rasta!"', tone: "text-sky-300", wide: true },
];

const HEADLINES = [
  "Yeh page compile nahi hua",
  "Ghalat rasta, yaar",
  "404 — page not found",
];

const TOKENS = [
  { text: "agar", left: "5%", top: "24%", duration: "26s", delay: "0s" },
  { text: "warna", left: "84%", top: "30%", duration: "31s", delay: "-8s" },
  { text: "bolo", left: "11%", top: "64%", duration: "24s", delay: "-4s" },
  { text: "lafz", left: "83%", top: "68%", duration: "28s", delay: "-14s" },
  { text: "yaar { }", left: "74%", top: "15%", duration: "33s", delay: "-20s" },
  { text: "agar { }", left: "17%", top: "13%", duration: "29s", delay: "-11s" },
];

const PARTICLES = [
  { left: "9%", top: "34%", size: 4, delay: "0s", duration: "7s" },
  { left: "21%", top: "72%", size: 3, delay: "-2s", duration: "9s" },
  { left: "31%", top: "18%", size: 2, delay: "-4s", duration: "6s" },
  { left: "47%", top: "8%", size: 3, delay: "-1s", duration: "8s" },
  { left: "58%", top: "78%", size: 2, delay: "-5s", duration: "7s" },
  { left: "69%", top: "42%", size: 4, delay: "-3s", duration: "10s" },
  { left: "79%", top: "58%", size: 2, delay: "-6s", duration: "6.5s" },
  { left: "91%", top: "22%", size: 3, delay: "-2.5s", duration: "8.5s" },
  { left: "39%", top: "88%", size: 2, delay: "-7s", duration: "9.5s" },
];

const ctaBase =
  "group inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg px-2 py-2.5 text-[11px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:gap-2 sm:rounded-xl sm:px-5 sm:py-3 sm:text-sm";

const headlineVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.085 } },
  exit: { transition: { staggerChildren: 0.035 } },
};

const wordVariants = {
  hidden: { opacity: 0, y: 16, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: "blur(8px)",
    transition: { duration: 0.26, ease: "easeIn" },
  },
};

export default function NotFound() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const copyTimer = useRef(null);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothX = useSpring(tiltX, { stiffness: 120, damping: 18, mass: 0.6 });
  const smoothY = useSpring(tiltY, { stiffness: 120, damping: 18, mass: 0.6 });

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  // Looping word-reveal headline: reveal + hold + exit, forever.
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setHeadlineIndex((index) => (index + 1) % HEADLINES.length);
    }, 3100);
    return () => clearInterval(id);
  }, [reduce]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "g" || event.key === "G") router.push("/");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [router]);

  const handleTilt = useCallback(
    (event) => {
      if (reduce || event.pointerType === "touch") return;
      const rect = event.currentTarget.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      tiltY.set(px * 10);
      tiltX.set(-py * 8);
    },
    [reduce, tiltX, tiltY]
  );

  const resetTilt = useCallback(() => {
    tiltX.set(0);
    tiltY.set(0);
  }, [tiltX, tiltY]);

  const copyError = async () => {
    try {
      await navigator.clipboard.writeText(ERROR_TEXT);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const activeLine = reduce ? HEADLINES[0] : HEADLINES[headlineIndex];

  return (
    <MotionConfig reducedMotion="user">
      <style>{`
        @keyframes nf-caret { 0%, 49% { opacity: 1 } 50%, 100% { opacity: 0 } }
        @keyframes nf-drift {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -18px, 0); }
        }
        @keyframes nf-twinkle {
          0%, 100% { opacity: 0.15; transform: scale(0.8); }
          50% { opacity: 0.7; transform: scale(1.15); }
        }
        .nf-caret { animation: nf-caret 1.05s steps(1) infinite; }
        .nf-drift { animation: nf-drift var(--nf-duration, 26s) ease-in-out infinite; }
        .nf-twinkle { animation: nf-twinkle var(--nf-duration, 7s) ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .nf-caret { animation: none; opacity: 1; }
          .nf-drift, .nf-twinkle { animation: none; }
        }
      `}</style>

      <main className="relative h-[100dvh] w-full overflow-hidden bg-slate-950">

        {/* Homepage ASCII background */}
        <div className="fixed inset-0 h-full w-full overflow-hidden" aria-hidden="true">
          <DelicateAsciiDots />
        </div>

        {/* Readability scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 42%, rgba(2,6,23,0.18) 0%, rgba(2,6,23,0.6) 62%, rgba(2,6,23,0.9) 100%)",
          }}
        />

        {/* Faint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[2]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(56,189,248,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.05) 1px, transparent 1px)",
            backgroundSize: "68px 68px",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 38%, #000 10%, transparent 68%)",
            maskImage: "radial-gradient(ellipse at 50% 38%, #000 10%, transparent 68%)",
          }}
        />

        {/* Drifting code tokens */}
        <div className="pointer-events-none fixed inset-0 z-[2] overflow-hidden" aria-hidden="true">
          {TOKENS.map((token) => (
            <span
              key={token.text + token.left}
              className="nf-drift absolute select-none font-mono text-[11px] tracking-[0.25em] text-sky-300/[0.09] sm:text-sm"
              style={{
                left: token.left,
                top: token.top,
                "--nf-duration": token.duration,
                animationDelay: token.delay,
              }}
            >
              {token.text}
            </span>
          ))}
        </div>

        <section
          className="relative z-10 flex h-full flex-col items-center justify-center px-4 pb-3 pt-[5.5rem] sm:px-6 sm:pt-24"
          onPointerMove={handleTilt}
          onPointerLeave={resetTilt}
        >
          {/* Floating particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {PARTICLES.map((particle) => (
              <span
                key={particle.left + particle.top}
                className="nf-twinkle absolute rounded-full bg-sky-400"
                style={{
                  left: particle.left,
                  top: particle.top,
                  width: particle.size,
                  height: particle.size,
                  "--nf-duration": particle.duration,
                  animationDelay: particle.delay,
                  boxShadow: "0 0 10px rgba(56,189,248,0.8)",
                }}
              />
            ))}
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col items-center justify-center text-center"
          >
            <h1 className="sr-only">Yeh page compile nahi hua — 404 page not found</h1>

            <motion.div
              style={{ rotateX: smoothX, rotateY: smoothY, transformPerspective: 1100 }}
              className="relative w-[min(92vw,44vh,500px)]"
            >
              <Fox404 />
            </motion.div>

            <div
              aria-hidden="true"
              className="mt-1 flex min-h-[2.35em] w-full max-w-xl items-center justify-center px-1 text-[1.6rem] font-bold leading-[1.12] text-slate-50 min-[345px]:min-h-[1.35em] sm:mt-2 sm:text-4xl md:text-[2.6rem]"
            >
              {reduce ? (
                <span>{HEADLINES[0]}</span>
              ) : (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={headlineIndex}
                    variants={headlineVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="inline-flex flex-wrap items-center justify-center gap-x-[0.3em] gap-y-0.5"
                  >
                    {activeLine.split(" ").map((word, index) => (
                      <motion.span
                        key={`${word}-${index}`}
                        variants={wordVariants}
                        className="inline-block will-change-transform"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </motion.span>
                </AnimatePresence>
              )}
            </div>

            <p className="mt-2 hidden max-w-lg text-[13px] leading-snug text-slate-400 sm:text-sm [@media(min-height:760px)]:block">
              Dekho na yaar, is route ka koi wajood hi nahi. Shayad link purana hai, ya
              phir humne hi kuch tod diya. Ghar chalo — wahan sab chal raha hai.
            </p>

            {/* Terminal */}
            <div className="mt-3 w-full max-w-lg overflow-hidden rounded-xl border border-slate-700/60 bg-slate-900/70 text-left shadow-2xl shadow-sky-500/10 backdrop-blur-md sm:mt-4 sm:rounded-2xl">
              <div className="flex items-center justify-between border-b border-slate-700/60 bg-slate-800/50 px-3.5 py-2 sm:px-4 sm:py-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-rose-500/80 sm:h-2.5 sm:w-2.5" />
                    <span className="h-2 w-2 rounded-full bg-amber-500/80 sm:h-2.5 sm:w-2.5" />
                    <span className="h-2 w-2 rounded-full bg-emerald-500/80 sm:h-2.5 sm:w-2.5" />
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <RiCodeSSlashLine className="h-3.5 w-3.5 text-sky-400" />
                    <span className="font-mono text-[10px] tracking-wide sm:text-[11px]">route.yr</span>
                  </div>
                </div>
                <span className="rounded-md border border-slate-600/40 bg-slate-700/30 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-slate-400 sm:px-2 sm:text-[10px]">
                  status 404
                </span>
              </div>

              <div className="space-y-1 px-3.5 py-2.5 font-mono text-[10px] leading-relaxed sm:space-y-1.5 sm:px-5 sm:py-3.5 sm:text-[13px]">
                {TERMINAL_LINES.map((line, index) => (
                  <motion.div
                    key={line.text}
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.35 + index * 0.16 }}
                    className={`${line.wide ? "hidden sm:flex" : "flex"} items-start gap-1.5`}
                  >
                    <span className="select-none text-slate-600" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-slate-600" aria-hidden="true">
                      ›
                    </span>
                    <span className={`min-w-0 break-words ${line.tone}`}>{line.text}</span>
                  </motion.div>
                ))}
                <motion.div
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2, delay: 1.1 }}
                  className="flex items-center gap-1.5 pt-0.5"
                  aria-hidden="true"
                >
                  <span className="select-none text-slate-600">04</span>
                  <span className="text-slate-600">›</span>
                  <span className="nf-caret inline-block h-3 w-[6px] bg-sky-400 sm:h-3.5 sm:w-[7px]" />
                </motion.div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-3 flex w-full items-center justify-center gap-2 sm:mt-4 sm:gap-3">
              <Link
                href="/"
                className={`${ctaBase} flex-1 bg-linear-to-r from-sky-500 to-sky-700 text-white shadow-lg shadow-sky-500/20 hover:-translate-y-0.5 hover:from-sky-400 hover:to-sky-600 hover:shadow-xl hover:shadow-sky-500/30 active:translate-y-0 sm:flex-none`}
              >
                <RiHome5Line className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
                Go Home
                <kbd className="ml-0.5 hidden rounded border border-white/25 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-medium md:inline">
                  G
                </kbd>
              </Link>
              <Link
                href="/docs"
                className={`${ctaBase} flex-1 border border-slate-700 bg-slate-800/80 text-slate-100 hover:-translate-y-0.5 hover:border-sky-500 hover:bg-slate-700 active:translate-y-0 sm:flex-none`}
              >
                <RiBook2Line className="h-3.5 w-3.5 text-sky-400 sm:h-4 sm:w-4" />
                Read Docs
              </Link>
              <button
                type="button"
                onClick={() => window.history.back()}
                className={`${ctaBase} flex-1 border border-transparent text-slate-400 hover:-translate-y-0.5 hover:bg-slate-800/60 hover:text-slate-100 active:translate-y-0 sm:flex-none`}
              >
                <RiArrowLeftLine className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5 sm:h-4 sm:w-4" />
                Go Back
              </button>
            </div>

            {/* Utility row */}
            <div className="mt-2 hidden flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10px] text-slate-500 sm:text-xs [@media(min-height:700px)]:flex">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-[9px] text-slate-300 sm:text-[10px]">
                  G
                </kbd>
                press for home
              </span>
              <span className="h-3 w-px bg-slate-700/70" aria-hidden="true" />
              <button
                type="button"
                onClick={copyError}
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                aria-live="polite"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      className="inline-flex items-center gap-1.5 text-emerald-300"
                    >
                      <RiCheckLine className="h-3.5 w-3.5" />
                      error copied
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <RiFileCopyLine className="h-3.5 w-3.5" />
                      copy error
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </motion.div>
        </section>
      </main>
    </MotionConfig>
  );
}
