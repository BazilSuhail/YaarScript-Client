import Link from "next/link";
import { RiArrowRightUpLine, RiArrowRightLine } from "react-icons/ri";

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
            className="mx-4 mt-4 mb-12 sm:mx-6 md:mx-8 lg:mx-12 rounded-2xl border border-slate-800/70 bg-slate-900/30 p-5 sm:p-6"
        >
            {prerequisites.length > 0 && (
                <div className="mb-8">
                    <h2 className="mb-3 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
                        <span className="h-4 w-1 rounded-full bg-linear-to-b from-sky-500 to-blue-400" />
                        Before you start
                    </h2>
                    <ul className="flex flex-wrap gap-2">
                        {prerequisites.map((slug) => (
                            <li key={slug}>
                                <Link
                                    href={`/docs/${slug}`}
                                    aria-label={`Prerequisite: ${pages[slug].navLabel}`}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/70 px-3 py-1 text-xs text-slate-300 transition-colors hover:border-sky-500/70 hover:text-white"
                                >
                                    <RiArrowRightLine className="h-3 w-3 text-sky-400" />
                                    {pages[slug].navLabel}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {related.length > 0 && (
                <div>
                    <h2 className="mb-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
                        <span className="h-4 w-1 rounded-full bg-linear-to-b from-sky-500 to-blue-400" />
                        Keep going
                    </h2>
                    <h3 className="mb-4 text-base font-semibold text-slate-50">Continue learning</h3>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {related.map((slug) => {
                            const target = pages[slug];
                            return (
                                <Link
                                    key={slug}
                                    href={`/docs/${slug}`}
                                    aria-label={`Read ${target.navLabel}`}
                                    className="group flex items-start justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition-colors hover:border-sky-500/60 hover:bg-slate-900"
                                >
                                    <span className="min-w-0">
                                        <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.15em] text-sky-400">
                                            {target.category}
                                        </span>
                                        <span className="block truncate text-sm font-semibold text-slate-50">
                                            {target.navLabel}
                                        </span>
                                    </span>
                                    <RiArrowRightUpLine className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-sky-400" />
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
