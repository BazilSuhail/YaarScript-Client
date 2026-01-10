import site from "@/data/site.json";

export default function manifest() {
    return {
        name: site.name,
        short_name: site.name,
        description: site.description,
        start_url: "/",
        display: "standalone",
        background_color: "#0f172a",
        theme_color: "#38bdf8",
        icons: [{ src: site.logo, sizes: "501x501", type: "image/webp" }],
    };
}
