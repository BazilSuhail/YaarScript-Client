import { permanentRedirect } from "next/navigation";
import docsData from "@/data/docs.json";

export default function DocsPage() {
    permanentRedirect(`/docs/${docsData.defaultSlug}`);
}
