import { localizeSeo } from "@/lib/seo-locales";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { getLocale, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, createSeoMetadata } from "@/lib/seo";
import { getPublishedBrands } from "@/data/brands";

const brandPageSeo = {
  title: "品牌介紹｜月之井酒造店｜信億尉貿易",
  description:
    "認識信億尉貿易正式引進的日本品牌，包括創業於1865年的茨城縣大洗町月之井酒造店，了解其品牌故事、釀造理念與酒款特色。",
  path: "/brand",
  image: "/images/tsukinoi_logo.jpeg",
  imageAlt: "月の井酒造店品牌標誌"
} as const;


export async function generateMetadata(): Promise<Metadata> {
  return createSeoMetadata(await localizeSeo(await getLocale(), "brand", brandPageSeo));
}

export default async function BrandPage() {
  const t = await getTranslations();
  const locale = await getLocale();
  const seo = await localizeSeo(locale, "brand", brandPageSeo);

  const brands = getPublishedBrands().map((brand) => ({
    ...brand,
    title: t(brand.titleKey),
    subtitle: brand.subtitleKey ? t(brand.subtitleKey) : null
  }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: seo.title,
          description: seo.description,
          url: absoluteUrl(brandPageSeo.path),
          inLanguage: locale === "ja" ? "ja-JP" : "zh-Hant-TW"
        }}
      />
      <Section>
      <div className="mb-6">
        <h1 className="text-xl font-serif text-textDark mb-2">
          {t("brandIntro.title")}
        </h1>
        <p className="max-w-2xl text-sm text-textMuted leading-relaxed">
          {seo.description}
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {brands.map((brand) => (
          <Link
            key={brand.slug}
            href={`/brand/${brand.slug}`}
            className="group flex flex-col border border-oceanBrown/10 rounded-xl overflow-hidden bg-ivory/60 hover:bg-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oceanBrown/60"
          >
            <div className="relative aspect-[4/3] bg-oceanBrown/5">
              <Image
                src={brand.image}
                alt={brand.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className={brand.imageClassName}
              />
            </div>
            <div className="px-4 py-4 space-y-1">
              <p className="text-sm font-semibold text-textDark">
                {brand.title}
              </p>
              {brand.subtitle ? (
                <p className="text-xs text-textMuted">{brand.subtitle}</p>
              ) : null}
            </div>
          </Link>
        ))}
      </div>
      </Section>
    </>
  );
}
