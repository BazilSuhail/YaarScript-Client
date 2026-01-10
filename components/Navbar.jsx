"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { RiGithubFill, RiMenuLine, RiBook2Line, RiPlayCircleLine, RiUser3Line, RiCodeSSlashLine } from "react-icons/ri";
import docsData from "@/data/docs.json";

// Routes (and their children) where the navbar is intentionally hidden.
// Keep this list explicit so new routes show the navbar by default.
const HIDDEN_NAVBAR_ROUTES = ["/editor"];

// Documentation routes are hidden too, but only the real, existing pages.
// Unknown /docs/<slug> URLs render the 404 page and must keep the navbar.
const DOC_ROUTES = new Set(
    Object.keys(docsData.pages).map((slug) => `/docs/${slug}`)
);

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
        { name: "Documentation", href: "/docs" }, 
        { name: "Playground", href: "/editor", active: true },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: 0 }}
                animate={{ y: isVisible ? 0 : -100 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-6xl"
            >
            <div className="backdrop-blur-xl bg-slate-900/80 border-2 border-slate-700/50 rounded-2xl shadow-lg shadow-slate-900/30">
                <div className="flex justify-between items-center px-6 py-3">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 group">
                        <img 
                            src="/yaar-script.webp" 
                            alt="YaarScript Logo" 
                            className="w-10 h-10 rounded-full group-hover:scale-110 transition-transform duration-300"
                        />
                      
                        <div className="hidden sm:block">
                            <h1 className="text-base font-bold text-slate-50 leading-none">
                                YaarScript
                            </h1>
                            <p className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold">
                                Compiler
                            </p>
                        </div>
                    </Link>

                    {/* Navigation */}
                    <div className="hidden md:flex sm:ml-0 md:ml-20 items-center space-x-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                                    link.active
                                        ? "text-sky-400 bg-sky-950/50"
                                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* GitHub Link */}
                    <div className="hidden md:flex justify-center items-center space-x-2">
                        <Link
                            href="https://github.com/BazilSuhail/YaarScript"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center p-2.5 rounded-lg text-slate-100 hover:text-slate-200 hover:bg-slate-800/50 bg-slate-700/80 transition-all duration-200"
                            aria-label="View on GitHub"
                            title="YaarScript on GitHub"
                        >
                            <RiGithubFill className="w-6 h-6" />
                        </Link>
                        <Link
                            href="https://bazilsuhail.dev/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 transition-colors hover:border-sky-300/60 hover:bg-sky-500/20"
                            aria-label="Visit Bazil Suhail's website"
                            title="Bazil Suhail"
                        >
                            <img
                                src="/bazil-suhail.webp"
                                alt="Bazil Suhail"
                                className="h-8 w-8 rounded-full border border-sky-300/50 object-cover"
                            />
                            <div className="leading-tight">
                                <p className="text-[9px] font-medium tracking-[0.16em] text-sky-300/80">Created by</p>
                                <p className="text-sm font-semibold text-slate-100">Bazil Suhail</p>
                            </div>
                        </Link>
                    </div>

                    {/* Mobile Menu Icon */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all duration-200"
                        aria-label="Toggle menu"
                    >
                        <RiMenuLine className="w-5 h-5" />
                    </button>
                </div>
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
                    className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 md:hidden w-[90%] max-w-sm overflow-hidden"
                >
                    <div className="backdrop-blur-xl bg-slate-900/90 border-2 border-slate-700/50 rounded-2xl shadow-2xl shadow-black/50 p-6">
                        <div className="space-y-3">
                            <Link 
                                href="/docs" 
                                onClick={() => setIsMenuOpen(false)} 
                                className="flex items-center space-x-3 px-4 py-3 text-slate-300 hover:text-sky-300 bg-slate-800/30 hover:bg-sky-900/40 border border-sky-500/20 hover:border-sky-400/60 rounded-lg transition-all duration-300 group"
                            >
                                <RiBook2Line className="w-5 h-5 text-sky-400 group-hover:text-sky-300 transition-colors" />
                                <span className="font-medium">Documentation</span>
                            </Link>

                            <Link 
                                href="/editor" 
                                onClick={() => setIsMenuOpen(false)} 
                                className="flex items-center space-x-3 px-4 py-3 text-slate-300 hover:text-sky-300 bg-slate-800/30 hover:bg-sky-900/40 border border-sky-500/20 hover:border-sky-400/60 rounded-lg transition-all duration-300 group"
                            >
                                <RiPlayCircleLine className="w-5 h-5 text-sky-400 group-hover:text-sky-300 transition-colors" />
                                <span className="font-medium">Playground</span>
                            </Link>

                            <Link 
                                href="https://github.com/BazilSuhail/YaarScript" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                onClick={() => setIsMenuOpen(false)} 
                                className="flex items-center justify-center px-4 py-3 text-slate-300 hover:text-sky-300 bg-slate-800/30 hover:bg-sky-900/40 border border-sky-500/20 hover:border-sky-400/60 rounded-lg transition-all duration-300 group"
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
                                className="flex gap-4 rounded-xl border border-sky-400/30 bg-sky-500/10 px-6 py-3 shadow-lg shadow-sky-950/20 transition-colors hover:border-sky-300/60 hover:bg-sky-500/20"
                                aria-label="Visit Bazil Suhail's website"
                            >
                                <img
                                    src="/bazil-suhail.webp"
                                    alt="Bazil Suhail"
                                    className="h-11 w-11 rounded-full border border-sky-300/50 object-cover"
                                />
                                <div>
                                    <p className="text-[10px] tracking-[0.18em] text-sky-300/80">Created by:</p>
                                    <p className="text-lg font-semibold text-slate-100">Bazil Suhail</p>
                                </div>
                            </Link>

                            {/* Footer Links Row */}
                            <div className="flex gap-2">
                                <Link href="https://bazilsuhail.dev" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)} className="flex flex-col items-center space-y-1 px-3 py-3 text-slate-300 hover:text-sky-300 bg-sky-600/20 hover:bg-sky-600/40 border border-sky-500/30 hover:border-sky-400/80 rounded-lg transition-all duration-300 group w-full">
                                    <RiUser3Line className="w-5 h-5 text-sky-400 group-hover:text-sky-300 transition-colors" />
                                    <span className="font-medium text-[10px] text-center">Creator</span>
                                </Link>
                                <Link href="https://github.com/BazilSuhail/YaarScript-Client" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)} className="flex flex-col items-center space-y-1 px-3 py-3 text-slate-300 hover:text-sky-300 bg-sky-600/20 hover:bg-sky-600/40 border border-sky-500/30 hover:border-sky-400/80 rounded-lg transition-all duration-300 group w-full">
                                    <RiGithubFill className="w-5 h-5 text-sky-400 group-hover:text-sky-300 transition-colors" />
                                    <span className="font-medium text-[10px] text-center">Client</span>
                                </Link>
                                <Link href="https://github.com/BazilSuhail/YaarScript" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)} className="flex flex-col items-center space-y-1 px-3 py-3 text-slate-300 hover:text-sky-300 bg-sky-600/20 hover:bg-sky-600/40 border border-sky-500/30 hover:border-sky-400/80 rounded-lg transition-all duration-300 group w-full">
                                    <RiCodeSSlashLine className="w-5 h-5 text-sky-400 group-hover:text-sky-300 transition-colors" />
                                    <span className="font-medium text-[10px] text-center">Compiler</span>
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