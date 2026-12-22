import type { MetadataRoute } from "next";
import { OFFERS, SITE } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...OFFERS.map(o => "/" + o.slug), "/clinic-growth", "/about", "/contact", "/demo"].map(p => ({ url: SITE.url + p, lastModified: "2026-12-23" }));
}
