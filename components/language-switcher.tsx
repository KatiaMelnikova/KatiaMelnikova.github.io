"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function LanguageSwitcher() {
  const pathname = usePathname()
  const normalizedPath = pathname.replace(/\/$/, "") || "/"

  // Check if current path is in English version
  const isEnglish = normalizedPath === "/en" || normalizedPath.startsWith("/en/")

  // These pages use different slugs in the two language versions.
  const oralHistoryPaths = { ru: "/oral-history-about", en: "/oral-history" }
  const localizedPath = isEnglish ? normalizedPath.replace(/^\/en/, "") || "/" : normalizedPath
  const isOralHistory = localizedPath === (isEnglish ? oralHistoryPaths.en : oralHistoryPaths.ru)
  const switchPath = isOralHistory
    ? isEnglish ? oralHistoryPaths.ru : `/en${oralHistoryPaths.en}`
    : isEnglish ? localizedPath : `/en${localizedPath === "/" ? "" : localizedPath}`

  return (
    <Link href={switchPath} hrefLang={isEnglish ? "ru" : "en"} lang={isEnglish ? "ru" : "en"} aria-label={isEnglish ? "Русская версия этой страницы" : "English version of this page"} className="text-sm font-medium hover:text-[#3D6666] px-3 py-2 border-l ml-4">
      {isEnglish ? "РУС" : "ENG"}
    </Link>
  )
}
