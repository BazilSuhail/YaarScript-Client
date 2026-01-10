import site from "@/data/site.json";
import docsData from "@/data/docs.json";

const SITE_URL = site.url.replace(/\/$/, "");
const DEFAULT_OG = site.defaultOgImage || {
    url: site.logo,
    width: 1200,
    height: 630,
};

const DIFFICULTY_MAP = {
    Beginner: "Beginner",
    Intermediate: "Intermediate",
    Advanced: "Expert",
};

export function absoluteUrl(path = "/") {
    if (/^https?:\/\//i.test(path)) {
        return path;
    }

    return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function toIsoDate(value) {
    if (!value) {
        return undefined;
    }

    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return `${value}T00:00:00.000Z`;
    }

    return value;
}

export function buildDocMetadata(slug, page) {
    const path = `/docs/${slug}`;
    const title = page.metaTitle;
    const description = page.description;

    return {
        title: { absolute: title },
        description,
        keywords: page.keywords,
        authors: [{ name: site.author.name, url: site.author.url }],
        creator: site.author.name,
        publisher: site.name,
        category: page.category,
        alternates: { canonical: path },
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
            type: "article",
            title,
            description,
            url: path,
            siteName: site.name,
            locale: "en_US",
            images: [
                {
                    url: site.logo,
                    width: DEFAULT_OG.width,
                    height: DEFAULT_OG.height,
                    alt: page.ogAlt,
                },
            ],
            publishedTime: toIsoDate(page.publishedAt),
            modifiedTime: toIsoDate(page.updatedAt),
            authors: [site.author.url],
            section: page.category,
            tags: page.keywords,
        },
        twitter: {
            card: "summary",
            title,
            description,
            images: [site.logo],
        },
    };
}

export function buildDocJsonLd(slug, page) {
    const url = absoluteUrl(`/docs/${slug}`);
    const websiteId = `${SITE_URL}/#website`;
    const organizationId = `${SITE_URL}/#organization`;
    const softwareId = `${SITE_URL}/#software`;
    const imageId = `${url}#primaryimage`;
    const webPageId = `${url}#webpage`;
    const articleId = `${url}#article`;
    const breadcrumbId = `${url}#breadcrumb`;

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": webPageId,
                url,
                name: page.title,
                description: page.description,
                inLanguage: site.language,
                isPartOf: { "@id": websiteId },
                primaryImageOfPage: { "@id": imageId },
                breadcrumb: { "@id": breadcrumbId },
            },
            {
                "@type": "ImageObject",
                "@id": imageId,
                url: absoluteUrl(site.logo),
                width: DEFAULT_OG.width,
                height: DEFAULT_OG.height,
                caption: page.ogAlt,
            },
            {
                "@type": "TechArticle",
                "@id": articleId,
                headline: page.title,
                name: page.title,
                description: page.description,
                url,
                mainEntityOfPage: { "@id": webPageId },
                datePublished: toIsoDate(page.publishedAt),
                dateModified: toIsoDate(page.updatedAt),
                articleSection: page.category,
                proficiencyLevel: DIFFICULTY_MAP[page.difficulty] || "Beginner",
                keywords: page.keywords.join(", "),
                inLanguage: site.language,
                author: {
                    "@type": "Person",
                    name: site.author.name,
                    url: site.author.url,
                },
                publisher: { "@id": organizationId },
                isPartOf: { "@id": websiteId },
                about: { "@id": softwareId },
                image: { "@id": imageId },
            },
            {
                "@type": "BreadcrumbList",
                "@id": breadcrumbId,
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: SITE_URL,
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: "Documentation",
                        item: absoluteUrl(`/docs/${docsData.defaultSlug}`),
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: page.title,
                        item: url,
                    },
                ],
            },
        ],
    };
}

export function buildSiteJsonLd() {
    const websiteId = `${SITE_URL}/#website`;
    const organizationId = `${SITE_URL}/#organization`;
    const softwareId = `${SITE_URL}/#software`;
    const personId = `${SITE_URL}/#person`;
    const app = site.application;

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": websiteId,
                name: site.name,
                alternateName: site.alternateName,
                url: SITE_URL,
                description: site.description,
                inLanguage: site.language,
                publisher: { "@id": organizationId },
                creator: { "@id": personId },
            },
            {
                "@type": "Organization",
                "@id": organizationId,
                name: site.name,
                alternateName: site.alternateName,
                url: SITE_URL,
                description: site.description,
                logo: {
                    "@type": "ImageObject",
                    url: absoluteUrl(site.logo),
                    width: DEFAULT_OG.width,
                    height: DEFAULT_OG.height,
                },
                founder: { "@id": personId },
                sameAs: site.sameAs,
            },
            {
                "@type": "Person",
                "@id": personId,
                name: site.author.name,
                url: site.author.url,
                sameAs: [site.author.url, ...site.sameAs],
                knowsAbout: ["YaarScript", "Urdu programming language", "Rust", "WebAssembly"],
            },
            {
                "@type": "SoftwareApplication",
                "@id": softwareId,
                name: app.name,
                alternateName: site.alternateName,
                author: { "@id": personId },
                creator: { "@id": personId },
                applicationCategory: app.applicationCategory,
                operatingSystem: app.operatingSystem,
                browserRequirements: app.browserRequirements,
                url: SITE_URL,
                description: site.description,
                image: absoluteUrl(site.logo),
                isAccessibleForFree: app.isAccessibleForFree,
                offers: {
                    "@type": "Offer",
                    price: app.offers.price,
                    priceCurrency: app.offers.priceCurrency,
                },
            },
        ],
    };
}

export function buildEditorJsonLd() {
    const url = absoluteUrl("/editor");
    const websiteId = `${SITE_URL}/#website`;
    const app = site.application;

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": `${url}#webpage`,
                url,
                name: `${site.name} Online Editor`,
                description: "Write, compile, and run YaarScript code directly in your browser.",
                inLanguage: site.language,
                isPartOf: { "@id": websiteId },
            },
            {
                "@type": "WebApplication",
                "@id": `${url}#app`,
                name: `${site.name} Online Editor`,
                url,
                description:
                    "Write, compile, and run YaarScript code directly in your browser with the WebAssembly playground.",
                applicationCategory: app.applicationCategory,
                operatingSystem: app.operatingSystem,
                browserRequirements: app.browserRequirements,
                isAccessibleForFree: true,
                offers: {
                    "@type": "Offer",
                    price: app.offers.price,
                    priceCurrency: app.offers.priceCurrency,
                },
                featureList: [
                    "In-browser compilation",
                    "Syntax highlighting",
                    "Instant execution",
                ],
                isPartOf: { "@id": websiteId },
                screenshot: absoluteUrl(site.logo),
                image: absoluteUrl(site.logo),
            },
            {
                "@type": "BreadcrumbList",
                "@id": `${url}#breadcrumb`,
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: SITE_URL,
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: "Editor",
                        item: url,
                    },
                ],
            },
        ],
    };
}
