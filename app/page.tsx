import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { OceanDivider } from "@/components/OceanDivider";
import { ContactPanelButton } from "@/components/ContactPanelProvider";
import { buttonStyles } from "@/components/buttons";
import { getAllProducts } from "@/lib/products";
import { getAllNews } from "@/lib/news";
import { ProductCard } from "@/components/ProductCard";
import { NewsCard } from "@/components/NewsCard";
import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import {
  absoluteUrl,
  createSeoMetadata,
  homeSeo,
  organizationAlternateName,
  organizationName,
  siteBaseUrl
} from "@/lib/seo";
import site from "@/data/site.json";

export const metadata: Metadata = createSeoMetadata(homeSeo);

export default async function HomePage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const products = getAllProducts().slice(0, 6);
  const news = await getAllNews(locale);
  const categoryLabels = t.raw("products.categoryLabels") as Record<
    string,
    string
  >;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${siteBaseUrl}/#organization`,
            name: organizationName,
            alternateName: organizationAlternateName,
            url: absoluteUrl("/"),
            logo: absoluteUrl("/images/Logo.jpg"),
            telephone: "03-668-1311",
            email: site.email,
            sameAs: [site.social.instagram]
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${siteBaseUrl}/#website`,
            url: absoluteUrl("/"),
            name: organizationName,
            alternateName: organizationAlternateName,
            publisher: { "@id": `${siteBaseUrl}/#organization` },
            inLanguage: "zh-Hant-TW"
          }
        ]}
      />
      <Section className="pt-16 md:pt-20">
        <div className="grid md:grid-cols-[3fr,2fr] gap-10 items-center">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-textMuted">
              {t("site.brandUpper")}
            </p>
            <h1 className="font-serif text-2xl md:text-3xl leading-relaxed text-textDark">
              {t("home.heroTitle")}
            </h1>
            <p className="text-sm md:text-base text-textMuted max-w-lg leading-relaxed">
              {t("home.heroSubtitle")}
            </p>
            <div className="flex flex-wrap gap-3">
              <ContactPanelButton>{t("cta.consult")}</ContactPanelButton>
              <a
                href="/downloads/shin-okui-product-catalog.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: "outline", className: "whitespace-nowrap" })}
              >
                {t("cta.catalog")}
              </a>
            </div>
          </div>
          <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden bg-oceanBrown/5">
            <Image
              src="/images/torii.png"
              alt={t("home.heroImageAlt")}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </Section>

      <Section>
        <div lang="zh-Hant-TW" className="border-y border-oceanBrown/20 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <p className="text-sm tracking-[0.18em] text-oceanBrown">2027 丁未迎春 · 歲和</p>
            <h2 className="font-serif text-2xl">為新春準備一份有質感的祝福</h2>
            <p className="text-base text-textMuted">探索新春禮盒內容與企業合作服務。</p>
          </div>
          <Link href="/gifts" className={buttonStyles({ variant: "outline", className: "shrink-0 self-start md:self-auto" })}>禮盒專區</Link>
        </div>
      </Section>

      <OceanDivider />

      <Section>
        <div className="grid md:grid-cols-3 gap-6">
          <HomeCard
            title={t("home.importSupply")}
            body={t("home.importSupplyDesc")}
            imageSrc="/images/import.png"
          />
          <HomeCard
            title={t("home.brandPartnership")}
            body={t("home.brandPartnershipDesc")}
            imageSrc="/images/collab.png"
          />
          <HomeCard
            title={t("home.events")}
            body={t("home.eventsDesc")}
            imageSrc="/images/hosting.png"
          />
        </div>
      </Section>

      <Section>
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-lg font-serif text-textDark tracking-wide">
            {t("home.featuredProducts")}
          </h2>
          <Link
            href="/products"
            className="text-xs text-oceanBrown hover:underline tracking-[0.18em] uppercase"
          >
            {t("common.viewAll")}
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard
              key={p.slug}
              product={p}
              locale={locale}
              categoryLabels={categoryLabels}
              volumeLabel={t("products.volumeLabel")}
              abvLabel={t("products.abvLabel")}
            />
          ))}
        </div>
      </Section>

      <OceanDivider />

      <Section>
        <div className="grid md:grid-cols-[3fr,2fr] gap-10 items-center">
          <div className="space-y-4">
            <h2 className="text-lg font-serif text-textDark">
              {t("home.aboutShortTitle")}
            </h2>
            <p className="text-sm text-textMuted leading-relaxed">
              {t("home.aboutShortBody")}
            </p>
            <Link
              href="/about"
              className={buttonStyles({ variant: "ghost" })}
            >
              {t("home.aboutLink")}
            </Link>
          </div>
          <div className="relative h-56 md:h-72 rounded-3xl overflow-hidden bg-oceanBrown/5">
            <Image
              src="/images/aboutme.jpg"
              alt={t("home.aboutImageAlt")}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="text-lg font-serif text-textDark mb-6">
          {t("home.processTitle")}
        </h2>
        <ol className="grid md:grid-cols-4 gap-6 text-sm text-textMuted">
          {(t.raw("home.processSteps") as Array<{
            step: string;
            title: string;
            body: string;
          }>).map((item) => (
            <ProcessItem
              key={item.step}
              step={item.step}
              title={item.title}
              body={item.body}
            />
          ))}
        </ol>
      </Section>

      <OceanDivider />

      <Section>
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-lg font-serif text-textDark">
            {t("home.newsTitle")}
          </h2>
          <Link
            href="/news"
            className="text-xs text-oceanBrown hover:underline tracking-[0.18em] uppercase"
          >
            {t("common.viewAll")}
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {news.slice(0, 2).map((n) => (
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

function HomeCard({
  title,
  body,
  imageSrc
}: {
  title: string;
  body: string;
  imageSrc: string;
}) {
  return (
    <div className="border border-oceanBrown/10 rounded-2xl px-5 py-6 bg-ivory/70">
      <div className="mb-4">
        <Image
          src={imageSrc}
          alt={title}
          width={720}
          height={420}
          className="w-full h-auto rounded-xl"
        />
      </div>
      <h3 className="text-sm font-semibold text-textDark mb-2">{title}</h3>
      <p className="text-sm text-textMuted leading-relaxed">{body}</p>
    </div>
  );
}

function ProcessItem({
  step,
  title,
  body
}: {
  step: string;
  title: string;
  body: string;
}) {
  return (
    <li className="space-y-2">
      <p className="text-xs uppercase tracking-[0.2em] text-textMuted">
        {step}
      </p>
      <p className="text-sm font-semibold text-textDark">{title}</p>
      <p className="text-sm text-textMuted leading-relaxed">{body}</p>
    </li>
  );
}
