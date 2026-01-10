"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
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
  { text: '→ bolo: "Arre yaar, ghalat rasta!"', tone: "text-sky-300" },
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
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-[clamp(0.5rem,1.6dvh,0.75rem)] text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

export default function NotFound() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothX = useSpring(tiltX, { stiffness: 120, damping: 18, mass: 0.6 });
  const smoothY = useSpring(tiltY, { stiffness: 120, damping: 18, mass: 0.6 });

  useEffect(() => () => clearTimeout(copyTimer.current), []);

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
          <DelicateAsciiDots gridSize={48} />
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

        <section
          className="relative z-10 flex h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 pb-[2dvh] pt-[clamp(3rem,9dvh,5.5rem)] sm:px-6"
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
            className="relative z-10 flex w-full max-w-3xl flex-col items-center justify-center gap-[clamp(0.375rem,1.8dvh,1.25rem)] text-center"
          >
            <motion.div
              style={{ rotateX: smoothX, rotateY: smoothY, transformPerspective: 1100 }}
              className="relative w-[min(86vw,480px,40dvh)]"
            >
              <Fox404 />
            </motion.div>

            <h1 className="sr-only">404 — page not found</h1>

            <p className="hidden max-w-md text-sm text-slate-300 [@media(min-height:680px)]:block">
              Dekho na yaar, is route ka koi wajood hi nahi. Shayad link purana hai, ya
              phir humne hi kuch tod diya. Ghar chalo — wahan sab chal raha hai.
            </p>

            {/* Terminal */}
            <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/70 text-left shadow-2xl shadow-sky-500/10 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-slate-700/60 bg-slate-800/50 px-4 py-[clamp(0.25rem,1dvh,0.625rem)]">
                <div className="flex items-center gap-2">
                  <div className="flex gap-2" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <RiCodeSSlashLine className="h-3.5 w-3.5 text-sky-400" />
                    <span className="font-mono text-xs">route.yr</span>
                  </div>
                </div>
                <span className="rounded-lg border border-slate-600/40 bg-slate-700/30 px-2 py-0.5 font-mono text-xs uppercase tracking-wider text-slate-400">
                  status 404
                </span>
              </div>

              <div className="space-y-[clamp(0.125rem,0.6dvh,0.375rem)] px-4 py-[clamp(0.375rem,1.5dvh,0.875rem)] font-mono text-xs leading-[clamp(1rem,2.4dvh,1.4rem)] sm:px-5">
                {TERMINAL_LINES.map((line, index) => (
                  <motion.div
                    key={line.text}
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.35 + index * 0.16 }}
                    className="flex items-start gap-2"
                  >
                    <span className="text-slate-500" aria-hidden="true">
                      ›
                    </span>
                    <span className={`min-w-0 break-words ${line.tone}`}>{line.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex w-full flex-row items-center justify-center gap-3">
              <Link
                href="/"
                className={`${ctaBase} bg-linear-to-r from-sky-500 to-sky-700 text-white shadow-lg shadow-sky-500/20 hover:-translate-y-0.5 hover:from-sky-400 hover:to-sky-600 hover:shadow-xl hover:shadow-sky-500/30 active:translate-y-0`}
              >
                <RiHome5Line className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                Go Home
                <kbd className="ml-1 hidden rounded border border-white/25 bg-white/10 px-2 py-0.5 font-mono text-xs font-medium md:inline [@media(hover:none)]:hidden">
                  G
                </kbd>
              </Link>
              <Link
                href="/docs"
                className={`${ctaBase} border border-slate-700 bg-slate-800/80 text-slate-100 hover:-translate-y-0.5 hover:border-sky-500 hover:bg-slate-700 active:translate-y-0`}
              >
                <RiBook2Line className="h-4 w-4 text-sky-400" />
                Read Docs
              </Link>
            </div>

            {/* Utility row */}
            <div className="hidden flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-400 [@media(min-height:620px)]:flex">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="group inline-flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <RiArrowLeftLine className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                Go back
              </button>
              <span className="h-3 w-px bg-slate-700/70" aria-hidden="true" />
              <button
                type="button"
                onClick={copyError}
                className="inline-flex items-center gap-2 rounded-lg px-2 py-1 font-mono transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                {copied ? (
                  <RiCheckLine className="h-3.5 w-3.5 text-emerald-300" />
                ) : (
                  <RiFileCopyLine className="h-3.5 w-3.5" />
                )}
                copy error
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Error copied" : ""}
              </span>
              {copied && (
                <span className="font-mono text-emerald-300" aria-hidden="true">
                  error copied
                </span>
              )}
              <span className="inline-flex items-center gap-2 font-mono [@media(hover:none)]:hidden max-md:hidden">
                <kbd className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 text-xs text-slate-300">
                  G
                </kbd>
                press for home
              </span>
            </div>
          </motion.div>
        </section>
      </main>
    </MotionConfig>
  );
}
