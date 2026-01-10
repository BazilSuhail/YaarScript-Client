import site from "@/data/site.json";

export default function robots() {
    return {
        rules: [{ userAgent: "*", allow: "/" }],
        sitemap: `${site.url.replace(/\/$/, "")}/sitemap.xml`,
        host: site.url.replace(/\/$/, ""),
    };
}
