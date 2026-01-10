import Link from "next/link";
import { RiArrowRightUpLine } from "react-icons/ri";
import { DOC_ICONS, FallbackDocIcon } from "@/constants/docIcons";

const RelatedDocs = ({ page, pages }) => {
    if (!page || !pages) {
        return null;
    }

    const prerequisites = (page.prerequisites || []).filter((slug) => pages[slug]);
    const related = (page.related || []).filter((slug) => pages[slug]);

    if (prerequisites.length === 0 && related.length === 0) {
        return null;
    }

    return (
        <aside
            aria-label="Related documentation"
            className="mt-4 mb-8 rounded-2xl border border-slate-800/70 bg-slate-900/30 p-5 sm:p-6"
        >
            {/* decorative path ending in a finish flag */}
            <div aria-hidden="true" className="mb-6 flex items-center gap-2 text-sky-500">
                <span className="h-px flex-1 border-t border-dashed border-current opacity-40" />
                <svg viewBox="0 0 14 14" className="h-3.5 w-3.5">
                    <path d="M3 1v12M3 2h8l-2 2.5L11 7H3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
                </svg>
            </div>
            {prerequisites.length > 0 && (
                <div className="mb-8">
                    <h2 className="mb-3 flex items-center gap-2 caption">
                        <span className="h-4 w-1 rounded-full bg-linear-to-b from-sky-500 to-blue-400" />
                        Before you start
                    </h2>
                    <ul className="flex flex-wrap gap-2">
                        {prerequisites.map((slug) => (
                            <li key={slug}>
                                <Link
                                    href={`/docs/${slug}`}
                                    aria-label={`Prerequisite: ${pages[slug].navLabel}`}
                                    className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 px-3 py-1 text-xs text-slate-300 transition-colors hover:border-sky-500/70 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400 focus-visible:outline-offset-2"
                                >
                                    {(() => { const Icon = DOC_ICONS[slug] || FallbackDocIcon; return <Icon aria-hidden="true" className="h-3.5 w-3.5 text-sky-400" />; })()}
                                    {pages[slug].navLabel}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {related.length > 0 && (
                <div>
                    <h2 className="mb-4 flex items-center gap-2 caption">
                        <span className="h-4 w-1 rounded-full bg-linear-to-b from-sky-500 to-blue-400" />
                        Keep going
                    </h2>
                    <div className="grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {related.map((slug) => {
                            const target = pages[slug];
                            return (
                                <Link
                                    key={slug}
                                    href={`/docs/${slug}`}
                                    aria-label={`Read ${target.navLabel}`}
                                    className="card group flex items-start justify-between gap-3 !p-4 md:!p-4"
                                >
                                    <span className="min-w-0">
                                        <span className="caption mb-1 flex items-center gap-1.5 !text-sky-400">
                                            {(() => { const Icon = DOC_ICONS[slug] || FallbackDocIcon; return <Icon aria-hidden="true" className="h-3.5 w-3.5" />; })()}
                                            {target.category}
                                        </span>
                                        <span className="block truncate text-sm font-semibold text-slate-50">
                                            {target.navLabel}
                                        </span>
                                    </span>
                                    <RiArrowRightUpLine className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-sky-400" />
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </aside>
    );
};

export default RelatedDocs;
