import docsData from "@/data/docs.json";
import site from "@/data/site.json";

export default function sitemap() {
    const baseUrl = site.url.replace(/\/$/, "");
    const lastModified = new Date(docsData.updatedAt);

    const entries = [
        {
            url: baseUrl,
            lastModified,
            changeFrequency: 'monthly',
            priority: 1,
        },
        {
            url: `${baseUrl}/editor`,
            lastModified,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        ...Object.entries(docsData.pages).map(([slug, page]) => ({
            url: `${baseUrl}/docs/${slug}`,
            lastModified: new Date(page.updatedAt || docsData.updatedAt),
            changeFrequency: 'weekly',
            priority: page.priority,
        })),
    ];

    // Deduplicate by URL, keeping the first occurrence.
    const seen = new Set();
    return entries.filter((entry) => {
        if (seen.has(entry.url)) return false;
        seen.add(entry.url);
        return true;
    });
}
