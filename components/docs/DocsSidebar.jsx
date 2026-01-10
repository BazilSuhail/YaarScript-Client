"use client";

import React, { useState, useEffect, useRef } from "react";
import { RiCloseLine, RiMenuLine, RiArrowRightSLine, RiHome4Line, RiPlayCircleLine } from "react-icons/ri";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import docsData from "@/data/docs.json";
import { DOC_ICONS, CATEGORY_ICONS, FallbackDocIcon } from "@/constants/docIcons";

const navItems = docsData.categories.map((cat) => ({
    category: cat.label,
    icon: CATEGORY_ICONS[cat.id] || FallbackDocIcon,
    items: cat.items.map((slug) => ({
        id: slug,
        label: docsData.pages[slug].navLabel,
    })),
}));

const DocsSidebar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const fabRef = useRef(null);

    // Esc closes the drawer, body scroll is locked while open, focus returns to the FAB
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => {
            if (e.key === "Escape") {
                setIsOpen(false);
                fabRef.current?.focus();
            }
        };
        document.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [isOpen]);

    const SidebarContent = ({ drawer = false }) => (
        <>
            {/* Language Header */}
            <div className="relative mb-6">
                {/* subtle radial glow */}
                <div aria-hidden="true" className="pointer-events-none absolute -left-2 -top-2 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.1),transparent_70%)]" />
                <div className="relative flex items-center justify-between gap-2 border-b border-sky-500 pb-4">
                    <div className="flex items-center gap-2">
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 text-sky-400">
                            <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="none" stroke="currentColor" strokeOpacity="0.5" />
                            <path d="M9.5 6.5c-2 0-2 1.5-2 3s0 2.5-1.5 2.5c1.5 0 1.5 1 1.5 2.5s0 3 2 3M14.5 6.5c2 0 2 1.5 2 3s0 2.5 1.5 2.5c-1.5 0-1.5 1-1.5 2.5s0 3-2 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        <p className="text-sm font-semibold text-white/90">Documentation</p>
                    </div>

                    {!drawer && (
                        <div className="flex items-center gap-2">
                            <Link
                                href="/editor"
                                className="p-2 text-sky-50 bg-sky-800 hover:text-sky-500 hover:bg-slate-800 rounded-lg transition-colors"
                                title="Go to Playground"
                                aria-label="Go to Playground"
                            >
                                <RiPlayCircleLine className="w-4 h-4" />
                            </Link>
                            <Link
                                href="/"
                                className="p-2 text-sky-50 bg-sky-800 hover:text-sky-500 hover:bg-slate-800 rounded-lg transition-colors"
                                title="Go Home"
                                aria-label="Go Home"
                            >
                                <RiHome4Line className="w-4 h-4" />
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Navigation */}
            <nav aria-label="Documentation" className="space-y-6">
                {navItems.map((section, idx) => (
                    <motion.div key={idx}>
                        <div className="relative mb-3 px-3">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-linear-to-b from-sky-500 to-blue-400 rounded-full"></div>
                            <h3 className="caption pl-4 flex items-center gap-2">
                                <section.icon aria-hidden="true" className="h-3.5 w-3.5 text-sky-400" />
                                {section.category}
                            </h3>
                        </div>
                        <ul className="space-y-2">
                            {section.items.map((item) => {
                                const href = `/docs/${item.id}`;
                                const isActive = pathname === href;
                                return (
                                    <li key={item.id}>
                                        <Link
                                            href={href}
                                            onClick={() => setIsOpen(false)}
                                            aria-current={isActive ? "page" : undefined}
                                            className={`
                                                w-full text-left px-3 py-2 rounded-lg text-sm font-medium
                                                transition-all duration-200 flex items-center justify-between group
                                                relative overflow-hidden
                                                ${isActive
                                                    ? "text-sky-300"
                                                    : "text-slate-300 hover:text-white"
                                                }
                                            `}
                                        >
                                            {/* Active background with linear */}
                                            {isActive && (
                                                <motion.div
                                                    layoutId="activeSection"
                                                    className="absolute inset-0 bg-sky-500/10 rounded-lg border-l-2 border-sky-400"
                                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                                />
                                            )}

                                            <span className="relative z-10 flex items-center gap-2">
                                                {(() => {
                                                    const Icon = DOC_ICONS[item.id] || FallbackDocIcon;
                                                    return (
                                                        <Icon
                                                            aria-hidden="true"
                                                            className={`h-4 w-4 shrink-0 transition-colors ${isActive ? "text-sky-300" : "text-slate-500 group-hover:text-sky-400"}`}
                                                        />
                                                    );
                                                })()}
                                                <span className={isActive ? "" : "group-hover:translate-x-0.5 transition-transform duration-200"}>
                                                    {item.label}
                                                </span>
                                            </span>

                                            {isActive && (
                                                <div className="relative z-10">
                                                    <RiArrowRightSLine className="w-5 h-5" />
                                                </div>
                                            )}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </motion.div>
                ))}
            </nav>

            {/* Bottom Decorative Element */}
            <div className="mt-6 px-3">
                <div className="h-px bg-linear-to-r from-transparent via-slate-700 to-transparent"></div>
                <p className="text-center text-xs text-slate-400 mt-4 font-medium">
                    v1.0.0
                </p>
            </div>
        </>
    );

    return (
        <div>
            {/* Mobile Navigation Buttons */}
            <AnimatePresence>
                {isOpen && (
                    <div className="lg:hidden fixed bottom-20 right-4 z-70 flex flex-col gap-4">
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Link
                                href="/editor"
                                className="p-4 text-sky-50 bg-sky-700 hover:bg-sky-600 rounded-full shadow-lg transition-all flex items-center justify-center"
                                title="Go to Playground"
                                aria-label="Go to Playground"
                            >
                                <RiPlayCircleLine className="w-5 h-5" />
                            </Link>
                        </motion.div>
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ duration: 0.2, delay: 0.1 }}
                        >
                            <Link
                                href="/"
                                className="p-4 text-sky-50 bg-sky-700 hover:bg-sky-600 rounded-full shadow-lg transition-all flex items-center justify-center"
                                title="Go Home"
                                aria-label="Go Home"
                            >
                                <RiHome4Line className="w-5 h-5" />
                            </Link>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Mobile Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                ref={fabRef}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close documentation menu" : "Open documentation menu"}
                aria-expanded={isOpen}
                aria-controls="docs-drawer"
                className="lg:hidden fixed bottom-4 right-4 z-70 p-4 bg-linear-to-br from-sky-500 to-sky-600 text-white rounded-full shadow-2xl shadow-sky-500/40 focus-visible:outline-2 focus-visible:outline-sky-400 focus-visible:outline-offset-2"
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <RiCloseLine className="w-6 h-6" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="menu"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <RiMenuLine className="w-6 h-6" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-80 border-r border-slate-800/80 bg-slate-900/80 backdrop-blur-xl sticky top-0 h-screen self-start overflow-y-auto shadow-xl code-scroll">
                <div className="p-6 pb-20">
                    <SidebarContent />
                </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="lg:hidden fixed inset-0 z-60 bg-slate-900/70 backdrop-blur-[2px]"
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.aside
                            id="docs-drawer"
                            initial={{ x: -300 }}
                            animate={{ x: 0 }}
                            exit={{ x: -300 }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="lg:hidden fixed left-0 top-0 bottom-0 z-60 w-80 max-w-[75vw] bg-slate-900/95 backdrop-blur-xl border-r border-slate-800 overflow-y-auto shadow-2xl code-scroll"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="p-6 pb-24">
                                <SidebarContent drawer />
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DocsSidebar;
