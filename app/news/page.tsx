import { localizeSeo } from "@/lib/seo-locales";
import { Section } from "@/components/Section";
import { getAllNews } from "@/lib/news";
import { NewsCard } from "@/components/NewsCard";
import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, createSeoMetadata, newsSeo } from "@/lib/seo";


export async function generateMetadata(): Promise<Metadata> {
  return createSeoMetadata(await localizeSeo(await getLocale(), "news", newsSeo));
}

export default async function NewsPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const seo = await localizeSeo(locale, "news", newsSeo);
  const news = await getAllNews(locale);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: seo.title,
          description: seo.description,
          url: absoluteUrl(newsSeo.path),
          inLanguage: locale === "ja" ? "ja-JP" : "zh-Hant-TW",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: news.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(`/news/${item.slug}`),
              name: item.title
            }))
          }
        }}
      />
      <Section>
        <h1 className="text-xl font-serif text-textDark mb-4">
          {t("news.title")}
        </h1>
        <div className="grid md:grid-cols-2 gap-6">
          {news.map((n) => (
            <NewsCard
              key={n.slug}
              item={n}
              labelReadMore={t("news.readMore")}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
