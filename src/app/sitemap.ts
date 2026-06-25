import type { MetadataRoute } from "next";
import { LIVE_TOOLS } from "@/lib/tools";

const BASE = "https://cleartools-three.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...LIVE_TOOLS.map((t) => `/${t.slug}`)];
  return paths.map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
