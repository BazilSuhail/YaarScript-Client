import site from "@/data/site.json";
import { buildEditorJsonLd } from "@/lib/seo";

export const metadata = {
    title: "Online Editor",
    description: "Write, compile, and run YaarScript code directly in your browser with the WebAssembly playground.",
    keywords: [
        "YaarScript online editor",
        "YaarScript playground",
        "Urdu coding playground",
        "browser WebAssembly compiler",
        "write YaarScript online",
    ],
    authors: [{ name: site.author.name, url: site.author.url }],
    creator: site.author.name,
    publisher: site.name,
    category: "DeveloperApplication",
    alternates: {
        canonical: "/editor",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
    openGraph: {
        title: "YaarScript Online Editor",
        description: "Write, compile, and run YaarScript code directly in your browser.",
        url: "/editor",
        siteName: site.name,
        locale: "en_US",
        images: [
            {
                url: site.defaultOgImage.url,
                width: site.defaultOgImage.width,
                height: site.defaultOgImage.height,
                alt: "YaarScript online editor",
            },
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "YaarScript Online Editor",
        description: "Write, compile, and run YaarScript code directly in your browser.",
        images: [site.defaultOgImage.url],
    },
};

export default function EditorLayout({ children }) {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(buildEditorJsonLd()) }}
            />
            {children}
        </>
    );
}
