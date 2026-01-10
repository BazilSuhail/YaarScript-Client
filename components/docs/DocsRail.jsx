"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const slugify = (s) =>
    s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";

export default function DocsRail({ rail }) {
    const pathname = usePathname();
    const [heads, setHeads] = useState([]);
    const [active, setActive] = useState("");

    useEffect(() => {
        const els = [...document.querySelectorAll(".doc-content h3")];
        const seen = new Set(els.map((el) => el.id).filter(Boolean));
        const list = els.map((el) => {
            if (!el.id) {
                const base = slugify(el.textContent);
                let id = base;
                for (let n = 2; seen.has(id); n++) id = `${base}-${n}`;
                seen.add(id);
                el.id = id;
            }
            return { id: el.id, text: el.textContent };
        });
        setHeads(list);
        setActive(list[0]?.id ?? "");

        const io = new IntersectionObserver(
            (entries) => {
                const hit = entries.find((e) => e.isIntersecting);
                if (hit) setActive(hit.target.id);
            },
            { rootMargin: "0px 0px -70% 0px" }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [pathname]);

    const hasRail = rail && (rail.tip || rail.keyPoints?.length);
    if (!heads.length && !hasRail) return <aside aria-label="On this page" className="hidden xl:block w-60 shrink-0" />;

    return (
        <aside
            aria-label="On this page"
            className="hidden xl:block w-60 shrink-0 border-l border-slate-800/80 bg-slate-900/80 backdrop-blur-xl sticky top-0 h-screen self-start overflow-y-auto pt-8 px-6 pb-8 code-scroll"
        >
            {heads.length > 0 && (
                <nav className="mb-6">
                    <p className="caption mb-3">On this page</p>
                    <ul className="space-y-1.5">
                        {heads.map((h) => (
                            <li key={h.id}>
                                <a
                                    href={`#${h.id}`}
                                    className={`flex items-start gap-2 text-sm transition-colors ${
                                        active === h.id ? "text-sky-300" : "text-slate-400 hover:text-slate-200"
                                    }`}
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                                            active === h.id ? "bg-sky-400" : "bg-transparent"
                                        }`}
                                    />
                                    {h.text}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
            {hasRail && (
                <section>
                    <p className="caption mb-3">Quick facts</p>
                    {rail.tip && (
                        <div className="rounded-lg border border-sky-500/20 bg-sky-500/10 p-3 mb-4">
                            <p className="text-xs leading-relaxed text-slate-300">{rail.tip}</p>
                        </div>
                    )}
                    {rail.keyPoints?.length > 0 && (
                        <ul className="space-y-2">
                            {rail.keyPoints.map((p) => (
                                <li key={p} className="flex items-start gap-2 text-xs leading-relaxed text-slate-400">
                                    <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sky-400" />
                                    {p}
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            )}
        </aside>
    );
}
