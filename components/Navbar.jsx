"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { RiGithubFill, RiMenuLine, RiBook2Line, RiPlayCircleLine, RiCodeSSlashLine } from "react-icons/ri";
import docsData from "@/data/docs.json";

// Routes (and their children) where the navbar is intentionally hidden.
// Keep this list explicit so new routes show the navbar by default.
const HIDDEN_NAVBAR_ROUTES = ["/editor"];

// Documentation routes are hidden too, but only the real, existing pages.
// Unknown /docs/<slug> URLs render the 404 page and must keep the navbar.
const DOC_ROUTES = new Set(
    Object.keys(docsData.pages).map((slug) => `/docs/${slug}`)
);

// Label that is hidden at rest and expands when its parent group is hovered or focused.
const EXPAND_LABEL =
    "overflow-hidden whitespace-nowrap max-w-0 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:max-w-[10rem] group-hover:opacity-100 group-hover:ml-2 group-focus-visible:max-w-[10rem] group-focus-visible:opacity-100 group-focus-visible:ml-2";

const Navbar = () => {
    const pathname = usePathname();
    const hideNavbar =
        HIDDEN_NAVBAR_ROUTES.some(
            (route) => pathname === route || pathname.startsWith(`${route}/`)
        ) ||
        pathname === "/docs" ||
        DOC_ROUTES.has(pathname);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = React.useRef(null);

    // Click outside to close menu
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };

        if (isMenuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isMenuOpen]);

    // All hooks must stay at the top level!
    useEffect(() => {
        // Don't run scroll logic if we are on the editor page
        if (hideNavbar) return;

        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const currentScrollY = window.scrollY;
                    if (currentScrollY < 10) {
                        setIsVisible(true);
                    } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
                        setIsVisible(false);
                    } else if (currentScrollY < lastScrollY) {
                        setIsVisible(true);
                    }
                    setLastScrollY(currentScrollY);
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY, pathname, hideNavbar]);

    // 1. Check condition here instead of an early return
    if (hideNavbar) {
        return null;
    }

    const navLinks = [
        { name: "Documentation", href: "/docs", Icon: RiBook2Line },
        { name: "Playground", href: "/editor", Icon: RiPlayCircleLine, active: true },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: 0 }}
                animate={{ y: isVisible ? 0 : -100 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="pointer-events-none fixed inset-x-3 top-3 z-50 mx-auto flex max-w-6xl items-center justify-between gap-3 sm:inset-x-4"
            >
                {/* Left tile: logo + name */}
                <div className="pointer-events-auto flex items-center">
                    <Link href="/" className="group flex items-center gap-2.5">
                        <img
                            src="/yaar-script.webp"
                            alt="YaarScript Logo"
                            className="h-10 w-10 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12 group-hover:scale-110"
                        />
                        <span className="hidden font-display text-xl font-bold leading-none tracking-tight sm:block sm:text-2xl">
                            <span className="text-sky-100">Yaar</span>
                            <span className="italic text-sky-400">Script</span>
                        </span>
                    </Link>
                </div>

                {/* Right tile: docs, playground, GitHub, creator, mobile menu */}
                <div className="pointer-events-auto flex items-center gap-1 rounded-xl border border-slate-700/50 bg-slate-900/80 px-2 py-1.5 shadow-lg shadow-slate-900/30 backdrop-blur-xl">
                    {/* Navigation: icon at rest, label expands on hover */}
                    <div className="hidden items-center gap-1 md:flex">
                        {navLinks.map(({ name, href, Icon, active }) => (
                            <Link
                                key={name}
                                href={href}
                                className={`group flex items-center rounded-lg p-2.5 text-sm font-medium transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    active
                                        ? "bg-sky-950/50 text-sky-400"
                                        : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-100"
                                }`}
                                aria-label={name}
                            >
                                <Icon className="h-5 w-5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110" aria-hidden="true" />
                                <span className={active ? "ml-2 max-w-[10rem] overflow-hidden whitespace-nowrap" : EXPAND_LABEL}>
                                    {name}
                                </span>
                            </Link>
                        ))}
                    </div>

                    {/* GitHub + creator: icon/avatar at rest, label expands on hover */}
                    <div className="hidden items-center gap-1.5 md:flex">
                        <Link
                            href="https://github.com/BazilSuhail/YaarScript"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center rounded-lg p-2.5 text-slate-300 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-slate-800/60 hover:text-white"
                            aria-label="View YaarScript on GitHub"
                            title="YaarScript on GitHub"
                        >
                            <RiGithubFill className="h-5 w-5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-12 group-hover:scale-110" aria-hidden="true" />
                            <span className={EXPAND_LABEL}>GitHub</span>
                        </Link>
                        <Link
                            href="https://bazilsuhail.dev/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 p-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-sky-300/60 hover:bg-sky-500/20 hover:pr-4"
                            aria-label="Visit Bazil Suhail's website"
                            title="Bazil Suhail"
                        >
                            <img
                                src="/bazil-suhail.webp"
                                alt=""
                                aria-hidden="true"
                                className="h-8 w-8 shrink-0 rounded-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                            />
                            <span className={EXPAND_LABEL + " text-white"}>Bazil Suhail</span>
                        </Link>
                    </div>

                    {/* Mobile Menu Icon */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="rounded-md p-2 text-slate-400 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-slate-800/50 hover:text-slate-200 active:scale-95 md:hidden"
                        aria-label="Toggle menu"
                    >
                        <RiMenuLine className="h-5 w-5" />
                    </button>
                </div>
            </motion.nav>

        {/* Mobile Bottom Menu */}
        <AnimatePresence>
            {isMenuOpen && (
                <motion.div
                    ref={menuRef}
                    layout
                    initial={{ y: 20, opacity: 0, scale: 0.95 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: 20, opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 md:hidden w-[90%] max-w-xs overflow-hidden"
                >
                    <div className="backdrop-blur-xl bg-slate-900/90 border border-slate-700/50 rounded-xl shadow-2xl shadow-black/50 p-3">
                        <div className="space-y-2">
                            <Link
                                href="/docs"
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center gap-2.5 px-3 py-2 text-sm text-slate-300 hover:text-sky-300 bg-slate-800/30 hover:bg-sky-900/40 border border-sky-500/20 hover:border-sky-400/60 rounded-lg transition-all duration-300 group"
                            >
                                <RiBook2Line className="w-5 h-5 text-sky-400 group-hover:text-sky-300 transition-colors" />
                                <span className="font-medium">Documentation</span>
                            </Link>

                            <Link
                                href="/editor"
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center gap-2.5 px-3 py-2 text-sm text-slate-300 hover:text-sky-300 bg-slate-800/30 hover:bg-sky-900/40 border border-sky-500/20 hover:border-sky-400/60 rounded-lg transition-all duration-300 group"
                            >
                                <RiPlayCircleLine className="w-5 h-5 text-sky-400 group-hover:text-sky-300 transition-colors" />
                                <span className="font-medium">Playground</span>
                            </Link>

                            <Link
                                href="https://github.com/BazilSuhail/YaarScript"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center justify-center px-3 py-2 text-slate-300 hover:text-sky-300 bg-slate-800/30 hover:bg-sky-900/40 border border-sky-500/20 hover:border-sky-400/60 rounded-lg transition-all duration-300 group"
                                aria-label="Open YaarScript on GitHub"
                                title="YaarScript on GitHub"
                            >
                                <RiGithubFill className="w-5 h-5 text-sky-400 group-hover:text-sky-300 transition-colors" />
                            </Link>

                            {/* Divider */}
                            <div className="h-px bg-slate-700/50 my-2"></div>

                            <Link
                                href="https://bazilsuhail.dev/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-2.5 transition-colors hover:border-sky-300/60 hover:bg-sky-500/20"
                                aria-label="Visit Bazil Suhail's website"
                            >
                                <img
                                    src="/bazil-suhail.webp"
                                    alt="Bazil Suhail"
                                    className="h-10 w-10 rounded-full border border-sky-300/50 object-cover"
                                />
                                <div>
                                    <p className="text-xs tracking-wider text-sky-300/80">Created by</p>
                                    <p className="text-base font-semibold text-white">Bazil Suhail</p>
                                </div>
                            </Link>

                            {/* Footer Links Row */}
                            <div className="flex gap-2">
                                <Link href="https://github.com/BazilSuhail/YaarScript-Client" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)} className="flex flex-col items-center gap-1 px-3 py-2.5 text-slate-300 hover:text-sky-300 bg-sky-600/20 hover:bg-sky-600/40 border border-sky-500/30 hover:border-sky-400/80 rounded-lg transition-all duration-300 group w-full">
                                    <RiGithubFill className="w-5 h-5 text-sky-400 group-hover:text-sky-300 transition-colors" />
                                    <span className="font-medium text-xs text-center">Client</span>
                                </Link>
                                <Link href="https://github.com/BazilSuhail/YaarScript" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)} className="flex flex-col items-center gap-1 px-3 py-2.5 text-slate-300 hover:text-sky-300 bg-sky-600/20 hover:bg-sky-600/40 border border-sky-500/30 hover:border-sky-400/80 rounded-lg transition-all duration-300 group w-full">
                                    <RiCodeSSlashLine className="w-5 h-5 text-sky-400 group-hover:text-sky-300 transition-colors" />
                                    <span className="font-medium text-xs text-center">Compiler</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
        </>
    );
};

export default Navbar;
