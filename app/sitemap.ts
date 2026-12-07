import type { MetadataRoute } from "next"
export const dynamic = "force-static"
export default function sitemap(): MetadataRoute.Sitemap {
 const sharedSlugs = ["", "cv", "teaching", "publications", "projects", "applied-projects", "contacts", "border-anthropology", "heritage-anxiety", "museum-anthropology"]
 const pages = [
  ...sharedSlugs.map(slug => ({ ru: slug, en: slug })),
  { ru: "oral-history-about", en: "oral-history" },
 ]
 return pages.flatMap(({ ru, en }) => [
  { locale: "", slug: ru, alternateSlug: en, language: "ru" as const },
  { locale: "/en", slug: en, alternateSlug: ru, language: "en" as const },
 ].map(({ locale, slug, alternateSlug, language }) => ({
  url: "https://katiamelnikova.github.io" + locale + "/" + (slug ? slug + "/" : ""),
  changeFrequency: "monthly" as const,
  priority: slug ? 0.7 : 1,
  alternates: { languages: {
   ru: "https://katiamelnikova.github.io/" + (language === "ru" ? slug : alternateSlug) + (slug || alternateSlug ? "/" : ""),
   en: "https://katiamelnikova.github.io/en/" + (language === "en" ? slug : alternateSlug) + (slug || alternateSlug ? "/" : ""),
  } },
 })))
}
