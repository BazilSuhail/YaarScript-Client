import { notFound } from "next/navigation";
import docsData from "@/data/docs.json";
import { docSections } from "@/components/docs/docSections";
import DocsSidebar from "@/components/docs/DocsSidebar";
import DocSection from "@/components/docs/DocSection";
import RelatedDocs from "@/components/docs/RelatedDocs";
import Footer from "@/components/Footer";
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
                <div className="flex-1 min-w-0 md:mt-0 mt-5 w-full flex flex-col">
                    <DocSection
                        title={page.title}
                        description={page.description}
                        content={section.content}
                    />
                    <RelatedDocs page={page} pages={docsData.pages} />
                </div>
            </div>
            <Footer />
        </div>
    );
}
