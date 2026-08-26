import { DATA } from "@/data/resume";
import type { MetadataRoute } from "next";

// The blog routes are noindex, so they are deliberately absent here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: DATA.url, priority: 1 }];
}
