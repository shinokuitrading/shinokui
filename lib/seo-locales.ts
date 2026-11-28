import { getTranslations } from "next-intl/server";

// Keep existing Chinese metadata as the source of truth; localize only opt-in pages.
export async function localizeSeo<T extends { title: string; description: string }>(
  locale: string,
  key: string,
  seo: T
) {
  if (locale !== "ja") return { ...seo, locale };
  const t = await getTranslations({ locale: "ja", namespace: "seo" });
  return { ...seo, title: t(`${key}.title`), description: t(`${key}.description`), locale };
}
