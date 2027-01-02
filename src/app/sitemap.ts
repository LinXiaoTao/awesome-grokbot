import type { MetadataRoute } from "next";
import { bots } from "@/data/bots";
import { getIndexableLocalesForBot } from "@/lib/localized-description";
import { LOCALES, localeUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    const homeLanguages: Record<string, string> = {};
    for (const loc of LOCALES) {
      homeLanguages[loc] = localeUrl(loc, "/");
    }
    homeLanguages["x-default"] = localeUrl("en", "/");

    entries.push({
      url: localeUrl(locale, "/"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: locale === "en" ? 1.0 : 0.9,
      alternates: {
        languages: homeLanguages,
      },
    });
  }

  for (const bot of bots) {
    const indexableLocales = getIndexableLocalesForBot(bot);
    if (indexableLocales.length === 0) continue;

    const botLanguages: Record<string, string> = {};
    for (const loc of indexableLocales) {
      botLanguages[loc] = localeUrl(loc, `/bot/${bot.slug}`);
    }
    botLanguages["x-default"] = localeUrl("en", `/bot/${bot.slug}`);

    for (const locale of indexableLocales) {
      entries.push({
        url: localeUrl(locale, `/bot/${bot.slug}`),
        lastModified: bot.createdAt ? new Date(bot.createdAt) : new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
        alternates: {
          languages: botLanguages,
        },
      });
    }
  }

  return entries;
}
