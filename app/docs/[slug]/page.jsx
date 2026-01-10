import Link from "next/link";
import { notFound } from "next/navigation";
import docsData from "@/data/docs.json";
import { docSections } from "@/components/docs/docSections";
import DocsSidebar from "@/components/docs/DocsSidebar";
import DocsRail from "@/components/docs/DocsRail";
import DocSection from "@/components/docs/DocSection";
import RelatedDocs from "@/components/docs/RelatedDocs";
import { buildDocMetadata, buildDocJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(docsData.pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const page = docsData.pages[slug];

    if (!page) {
        return {};
    }

    return buildDocMetadata(slug, page);
}

export default async function DocPage({ params }) {
    const { slug } = await params;
    const page = docsData.pages[slug];
    const section = docSections[slug];

    if (!page || !section) {
        notFound();
    }

    const jsonLd = buildDocJsonLd(slug, page);
    const order = docsData.categories.flatMap((c) => c.items);
    const i = order.indexOf(slug);
    const prev = order[i - 1];
    const next = order[i + 1];

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd),
                }}
            />
            <div className="flex relative flex-1 min-w-0">
                <DocsSidebar />
                <div className="flex-1 min-w-0 w-full flex flex-col pt-16 lg:pt-0 px-4 sm:px-6 lg:px-10">
                    <div className="w-full flex-1 flex flex-col">
                        <nav aria-label="Breadcrumb" className="lg:hidden caption mb-2">
                            {page.category} &gt; {page.navLabel}
                        </nav>
                        <DocSection
                            slug={slug}
                            title={page.title}
                            description={page.description}
                            content={section.content}
                        />
                        <RelatedDocs page={page} pages={docsData.pages} />
                        {(prev || next) && (
                            <nav aria-label="Pagination" className="mb-12 grid gap-4 sm:grid-cols-2">
                                {prev ? (
                                    <Link href={`/docs/${prev}`} className="card block">
                                        <span className="caption block mb-1">Previous</span>
                                        <span className="font-semibold text-slate-50">&larr; {docsData.pages[prev].navLabel}</span>
                                    </Link>
                                ) : <span />}
                                {next && (
                                    <Link href={`/docs/${next}`} className="card block sm:text-right sm:col-start-2">
                                        <span className="caption block mb-1">Next</span>
                                        <span className="font-semibold text-slate-50">{docsData.pages[next].navLabel} &rarr;</span>
                                    </Link>
                                )}
                            </nav>
                        )}
                    </div>
                </div>
                <DocsRail rail={page.rail} />
            </div>
        </div>
    );
}
