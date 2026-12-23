import { MetadataRoute } from "next";
import { LOCALES } from "@/constants/locales";
import { localizedUrl } from "@/lib/localizedUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => ({
    url: localizedUrl(locale),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
  }));
}
