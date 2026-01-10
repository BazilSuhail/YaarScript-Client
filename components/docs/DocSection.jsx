"use client";

import React from "react";
import { motion } from "motion/react";
import { Poppins } from "next/font/google";
import { useReducedMotion } from "motion/react";
import { RiBracesLine, RiCodeBoxLine, RiSparklingLine, RiStarLine, RiCommandLine } from "react-icons/ri";

// Floating decorative icons + glows, absolutely positioned behind the content.
const FLOATERS = [
    { Icon: RiBracesLine, top: "6%", left: "4%", size: 28, delay: 0, dur: 9 },
    { Icon: RiCodeBoxLine, top: "18%", right: "6%", size: 36, delay: 1.5, dur: 11 },
    { Icon: RiSparklingLine, top: "46%", left: "92%", size: 22, delay: 3, dur: 10 },
    { Icon: RiStarLine, top: "70%", left: "2%", size: 20, delay: 2, dur: 12 },
    { Icon: RiCommandLine, top: "86%", right: "10%", size: 26, delay: 4, dur: 9 },
];

const DocsBackdrop = () => {
    const reduce = useReducedMotion();
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 -left-32 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
            {FLOATERS.map(({ Icon, delay, dur, size, ...pos }, i) => (
                <motion.span
                    key={i}
                    className="absolute text-sky-400/20"
                    style={pos}
                    animate={reduce ? undefined : { y: [0, -14, 0], rotate: [0, 8, 0] }}
                    transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}
                >
                    <Icon style={{ width: size, height: size }} />
                </motion.span>
            ))}
        </div>
    );
};

const poppins = Poppins({
    weight: ['600'],
    subsets: ['latin'],
    display: 'swap',
});

const DocSection = ({ title, description, content }) => {
    return (
        <motion.main
            key={title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative flex-1 w-full min-w-0 py-0 sm:py-6 lg:py-12"
        >
            <DocsBackdrop />
            <article className="relative z-10 prose prose-slate prose-invert max-w-none">
                <div className="relative">
                    {/* decorative corner: dotted grid + braces */}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 96 64"
                        className="pointer-events-none absolute -top-2 right-0 h-16 w-24 text-sky-400 opacity-[0.12]"
                    >
                        <defs>
                            <pattern id="doc-dots" width="8" height="8" patternUnits="userSpaceOnUse">
                                <circle cx="1" cy="1" r="1" fill="currentColor" />
                            </pattern>
                        </defs>
                        <rect width="96" height="64" fill="url(#doc-dots)" />
                        <path
                            d="M38 14c-6 0-6 4-6 8s0 8-5 10c5 2 5 6 5 10s0 8 6 8M58 14c6 0 6 4 6 8s0 8 5 10c-5 2-5 6-5 10s0 8-6 8"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                    <h1 className={`relative font-display font-bold tracking-tight leading-[1.15] text-2xl sm:text-3xl lg:text-4xl text-slate-50 mb-3 break-words ${poppins.className}`}>
                        {title}
                    </h1>
                </div>
                <p className="text-base sm:text-lg text-slate-400 mb-8 pb-6 border-b border-slate-800">
                    {description}
                </p>
                <div className="doc-content">
                    {content}
                </div>
            </article>

            <style jsx global>{`
                /* Hairline divider with diamond node between blocks */
                .doc-content > * + * {
                    margin-top: 2rem;
                }

                .doc-content > * + h3 {
                    position: relative;
                    margin-top: 4rem;
                }

                .doc-content > * + h3::before {
                    content: "";
                    position: absolute;
                    left: 0;
                    right: 0;
                    top: -2rem;
                    height: 1px;
                    background: linear-gradient(to right, transparent, rgb(30 41 59) 30%, rgb(30 41 59) 70%, transparent);
                }

                .doc-content > * + h3::after {
                    content: "";
                    position: absolute;
                    left: 50%;
                    top: calc(-2rem - 4px);
                    width: 8px;
                    height: 8px;
                    transform: translateX(-50%) rotate(45deg);
                    background: rgb(14 165 233 / 0.6);
                }

                /* Base prose styling */
                .doc-content h3 {
                    font-size: 1.25rem;
                    line-height: 1.3;
                    font-weight: 700;
                    color: rgb(241 245 249);
                    margin-bottom: 1.25rem;
                    padding-left: 1rem;
                    border-left: 3px solid rgb(56 189 248);
                }

                @media (min-width: 640px) {
                    .doc-content h3 {
                        font-size: 1.375rem;
                    }
                }

                @media (min-width: 1024px) {
                    .doc-content h3 {
                        font-size: 1.5rem;
                    }
                }

                .doc-content p {
                    color: rgb(148 163 184);
                    line-height: 1.75;
                    margin: 1.25rem 0;
                    font-size: 1rem;
                }

                /* Inline code */
                .doc-content code {
                    background: rgb(30 41 59);
                    color: rgb(56 189 248);
                    padding: 0.125rem 0.375rem;
                    border-radius: 0.375rem;
                    font-family: var(--font-jetbrains), ui-monospace, monospace;
                    font-size: 0.875em;
                    font-weight: 600;
                    word-break: break-word;
                    border: 1px solid rgb(51 65 85);
                }

                /* code inside CodeBlock pre is not inline code */
                .doc-content pre code {
                    background: none;
                    border: 0;
                    padding: 0;
                    color: inherit;
                    font-weight: inherit;
                    font-size: inherit;
                }

                /* Links */
                .doc-content a {
                    color: rgb(56 189 248);
                    text-decoration: none;
                    font-weight: 500;
                    word-break: break-word;
                    transition: all 0.2s;
                }

                .doc-content a:hover {
                    color: rgb(125 211 252);
                    text-decoration: underline;
                }

                /* Strong text */
                .doc-content strong {
                    color: rgb(241 245 249);
                    font-weight: 700;
                }

                /* Lists */
                .doc-content ul {
                    list-style-type: none;
                    padding-left: 0;
                    margin: 1.5rem 0;
                    color: rgb(148 163 184);
                }

                .doc-content ul li {
                    position: relative;
                    padding-left: 1.5rem;
                }

                .doc-content ul li::before {
                    content: "▹";
                    position: absolute;
                    left: 0;
                    color: rgb(56 189 248);
                    font-weight: bold;
                }

                .doc-content ol {
                    list-style-type: decimal;
                    padding-left: 1.75rem;
                    margin: 1.5rem 0;
                    color: rgb(148 163 184);
                }

                .doc-content ol li {
                    padding-left: 0.5rem;
                }

                .doc-content ol li::marker {
                    color: rgb(56 189 248);
                    font-weight: bold;
                }

                .doc-content li {
                    margin: 0.5rem 0;
                    line-height: 1.75;
                    color: rgb(148 163 184);
                }

                /* Tables */
                .doc-content table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 2rem 0;
                    font-size: 0.8rem;
                    display: block;
                    overflow-x: auto;
                    border-radius: 1rem;
                    border: 1px solid rgb(51 65 85);
                }

                @media (min-width: 640px) {
                    .doc-content table {
                        font-size: 0.875rem;
                    }
                }

                @media (min-width: 768px) {
                    .doc-content table {
                        font-size: 0.9rem;
                    }
                }

                .doc-content thead {
                    background: rgb(15 23 42);
                    border-bottom: 2px solid rgb(56 189 248);
                }

                .doc-content th {
                    padding: 0.75rem 1rem;
                    text-align: left;
                    font-weight: 700;
                    color: rgb(241 245 249);
                    white-space: nowrap;
                }

                @media (min-width: 640px) {
                    .doc-content th {
                        padding: 1rem 1.25rem;
                    }
                }

                .doc-content td {
                    padding: 0.75rem 1rem;
                    border-bottom: 1px solid rgb(51 65 85);
                    color: rgb(148 163 184);
                }

                @media (min-width: 640px) {
                    .doc-content td {
                        padding: 1rem 1.25rem;
                    }
                }

                .doc-content tbody tr:hover {
                    background: rgb(30 41 59);
                }

                .doc-content td code {
                    background: rgb(51 65 85);
                    color: rgb(56 189 248);
                    padding: 0.25rem 0.5rem;
                    border-radius: 0.25rem;
                    font-size: 0.8em;
                    font-weight: 600;
                }

                @media (min-width: 640px) {
                    .doc-content td code {
                        font-size: 0.875em;
                    }
                }

                /* Custom h4 for info boxes */
                .doc-content h4 {
                    font-size: 1.125rem;
                    font-weight: 700;
                    margin-top: 1rem;
                    margin-bottom: 0.75rem;
                }
            `}</style>
        </motion.main>
    );
};

export default DocSection;
