import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { AlcoholWarning } from "@/components/AlcoholWarning";
import Image from "next/image";
import Link from "next/link";
import { ContactPanelButton } from "@/components/ContactPanelProvider";
import { JsonLd } from "@/components/JsonLd";
import { getProductBySlug } from "@/lib/products";
import { absoluteUrl, createSeoMetadata } from "@/lib/seo";
import styles from "./gifts.module.css";
import stage from "./gifts-stage-one.module.css";

const seoTitle = "2027 春節送禮推薦｜歲和日本清酒禮盒｜信億尉貿易";
const seoDescription = "2027 羊年新春清酒禮盒，精選日本月之井酒造店酒款，三種雙瓶搭配 NT$2,880 起。適合過年送禮、商務贈禮及企業送禮，提供混搭與階梯式採購優惠。";
const shareTitle = "歲和｜2027 新春清酒禮盒";
const shareDescription = "來自日本月之井酒造店的三種精選酒款搭配，為春節、商務與企業送禮傳遞雅緻心意。";
const shareImage = "/images/gifts/suiwa-2027-og.jpg";
const baseMetadata = createSeoMetadata({
  title: seoTitle,
  description: seoDescription,
  path: "/gifts",
  image: shareImage,
  imageAlt: "歲和2027新春清酒雙瓶禮盒與酒類警語"
});

// The shared cookie-based URL keeps Traditional Chinese as its primary index/share version.
export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    type: "website",
    title: shareTitle,
    description: shareDescription,
    images: [{ url: absoluteUrl(shareImage), width: 1200, height: 630, type: "image/jpeg", alt: "歲和2027新春清酒雙瓶禮盒與酒類警語" }]
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: [absoluteUrl(shareImage)]
  }
};

const gifts = [
  { id: "A", name: "月雅雙酌", total: 5780, price: 5480, saving: 300, occasion: "適合高端商務贈禮與重要客戶。", bottles: [
    { slug: "wano-tsuki-39", label: "和の月39 生酛生原酒しずく", note: "720ml（無盒版）" },
    { slug: "hikoichi-junmai-daiginjo", label: "彥市純米大吟釀", note: "720ml" }
  ] },
  { id: "B", name: "藏韻雙吟", total: 3080, price: 2880, saving: 200, occasion: "適合企業送禮及喜愛日本酒的對象。", bottles: [
    { slug: "hikoichi-junmai-daiginjo", label: "彥市純米大吟釀", note: "720ml" },
    { slug: "hikoichi-junmai-ginjo", label: "彥市純米吟釀", note: "720ml" }
  ] },
  { id: "C", name: "梅香祝福", total: 3150, price: 2980, saving: 170, occasion: "適合親友贈禮與節慶聚會。", bottles: [
    { slug: "hikoichi-junmai-daiginjo", label: "彥市純米大吟釀", note: "720ml" },
    { slug: "umeshu-sake-base", label: "戀梅 梅酒", note: "720ml" }
  ] }
];
const tiers = [
  { quantity: "1～4組", prices: [5480, 2880, 2980] },
  { quantity: "5～9組", prices: [5480, 2880, 2980] },
  { quantity: "10～14組", prices: [5320, 2790, 2890] },
  { quantity: "15～19組", prices: [5200, 2740, 2830] },
  { quantity: "20組以上", prices: [5100, 2680, 2770] }
];
type GiftFaqAnswer = string | string[] | {
  intro: string;
  plans: { title: string; bottles: string; audience: string }[];
  closing: string;
};

function FaqAnswer({ answer }: { answer: GiftFaqAnswer }) {
  if (typeof answer === "string") return <p>{answer}</p>;
  if (Array.isArray(answer)) return <>{answer.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</>;
  return <div className={styles.faqAnswer}>
    <p>{answer.intro}</p>
    <ul className={styles.faqPlans}>
      {answer.plans.map(plan => <li key={plan.title}>
        <h3>{plan.title}</h3>
        <p>{plan.bottles}</p>
        <p>{plan.audience}</p>
      </li>)}
    </ul>
    <p>{answer.closing}</p>
  </div>;
}

const money = (value: number) => value.toLocaleString("en-US");

function GiftIcon({ kind = "gift" }: { kind?: "gift" | "bottle" | "people" }) {
  return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    {kind === "gift" ? <><path d="M8 21h32v20H8zM5 15h38v7H5zM24 15v26"/><path d="M24 15C8 16 9 3 16 6c5 1 8 9 8 9Zm0 0C40 16 39 3 32 6c-5 1-8 9-8 9Z"/></> : kind === "bottle" ? <><path d="M16 5h7v12l5 8v16H11V25l5-8ZM16 10h7M11 29h17M34 25h9v8a4.5 4.5 0 0 1-9 0ZM38.5 38v5M34 43h9"/></> : <><circle cx="24" cy="14" r="6"/><path d="M14 39V29a10 10 0 0 1 20 0v10ZM11 18a5 5 0 1 0-1-10M37 18a5 5 0 1 1 1-10M10 23a8 8 0 0 0-7 8v5h7M38 23a8 8 0 0 1 7 8v5h-7"/></>}
  </svg>;
}

export default async function GiftsPage() {
  const t = await getTranslations("gifts");
  const locale = await getLocale();
  const faqs = t.raw("faqs") as [string, GiftFaqAnswer][];
  return <div className={styles.page} lang={locale === "ja" ? "ja-JP" : "zh-Hant-TW"}>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": absoluteUrl("/gifts#collection"),
      name: locale === "ja" ? "歲和｜2027 新春日本酒ギフト" : shareTitle,
      description: locale === "ja"
        ? "日本・月の井酒造店のお酒を組み合わせた三種類の二本入り新春ギフト。NT$2,880から。新春の贈りものや法人ギフト向けに、セットの組み合わせと数量に応じた価格をご紹介しています。"
        : seoDescription,
      url: absoluteUrl("/gifts"),
      inLanguage: locale === "ja" ? "ja-JP" : "zh-Hant-TW",
      isPartOf: { "@id": absoluteUrl("/#website") },
      publisher: { "@id": absoluteUrl("/#organization") }
    }} />
    <section className={stage.hero} aria-labelledby="gifts-title">
      <picture className={stage.heroArtwork}>
        <source media="(max-width: 599px)" srcSet="/images/gifts/suiwa-v7/hero-v7-mobile.webp" width="1080" height="1770" />
        <source media="(max-width: 768px)" srcSet="/images/gifts/suiwa-v7/hero-v7-tablet.webp" width="1536" height="1280" />
        {/* Art-directed composite; never add another box image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/gifts/suiwa-v7/hero-v7-desktop.webp" alt={t("heroAlt")} width="2400" height="720" fetchPriority="high" />
      </picture>
      <div className={stage.heroInner}>
        <div className={stage.heroCopy}>
          <p className={stage.year}>{t("year")}</p>
          <h1 id="gifts-title"><span className="sr-only">歲和｜2027 </span><Image className={stage.wordmark} src="/images/gifts/suiwa-v7/suiwa-wordmark.svg" alt="" width={220} height={120} priority aria-hidden="true"/><span className={stage.heroTitle}>{t("title")}</span></h1>
          <p className={stage.blessing}>{t("blessingFirst")}<br/>{t("blessingLast")}</p>
          <Image className={stage.goat} src="/images/gifts/suiwa-v7/suiwa-sheep-gold.webp" alt="" width={818} height={694} aria-hidden="true" /><p className={stage.description}>{t("descriptionFirst")}<br/>{t("descriptionLast")}</p>
          <div className={stage.actions}><a href="#gift-plans">{t("viewPlans")}</a><ContactPanelButton>{t("consult")}</ContactPanelButton></div>
        </div>
      </div>
      <p className={stage.heroFootnote}>{t("minor")}</p>
    </section>

    <section className={`${styles.container} ${styles.concept}`} aria-labelledby="concept-title">

      <h2 id="concept-title">{t("conceptTitle")}</h2>
      <div className={styles.features}>{(t.raw("features") as { title: string; body: string; icon: "bottle" | "gift" | "people" }[]).map(item => <div key={item.title}><span className={styles.icon}><GiftIcon kind={item.icon}/></span><div><h3>{item.title}</h3><p>{item.body}</p></div></div>)}</div>
    <p className={styles.brandIntro}>{t("brandIntro")} <Link href="/brand/tsukinoi">{t("brandLink")} ›</Link></p>
    </section>

    <section id="gift-plans" className={stage.plans} aria-labelledby="plans-title">
      <div className={stage.plansHeading}><h2 id="plans-title">{t("plansTitle")}</h2><p>{t("plansIntro")}</p></div>
      <div className={stage.cards}>{gifts.map(gift => <article key={gift.id} className={`${stage.card} ${gift.id === "B" ? stage.featured : ""}`}>
        <header className={stage.cardHeader}><span><i>{gift.id}</i> {t("plan")}</span>{gift.id === "B" && <span className={stage.recommendation}>{t("recommended")}</span>}</header>
        <div className={stage.cardStory}>
          <div className={stage.cardCopy}>
            <h3>{gift.name}</h3>
            <ul className={stage.bottleNames}>{gift.bottles.map(bottle => <li key={bottle.slug}><Link href={`/products/${bottle.slug}`}>{locale === "ja" ? t(`bottles.${bottle.slug}`) : bottle.slug === "wano-tsuki-39" ? <>{bottle.label.split(" ")[0]} <span className={stage.wineName}>{bottle.label.split(" ").slice(1).join(" ")}</span></> : bottle.label}</Link>{" "}<span>{locale === "ja" && bottle.slug === "wano-tsuki-39" ? "720ml（単品箱なし）" : bottle.note}</span></li>)}</ul>
            <p className={stage.occasion}>{t(`occasions.${gift.id}`)}</p>
          </div>
          <div className={stage.bottles}>{gift.bottles.map(bottle => {
            const product = getProductBySlug(bottle.slug);
            const unboxed = bottle.slug === "wano-tsuki-39";
            return product ? <span key={bottle.slug} className={`${stage.bottlePhoto} ${unboxed ? stage.unboxed : ""}`}><Image src={unboxed ? "/images/gifts/wano-tsuki-39-unboxed.png" : encodeURI(product.image)} alt={`${locale === "ja" ? product.name_jp : bottle.label} 720ml${unboxed ? t("unboxed") : ""}`} width={unboxed ? 973 : 220} height={unboxed ? 1616 : 660} sizes="(min-width: 1024px) 180px, 44vw" /></span> : null;
          })}</div>
        </div>
        <div className={stage.cardFooter}>
          <p className={stage.original}>{t("original")} <del>NT${money(gift.total)}</del></p>
          <p className={stage.price}><span>{t("price")}</span><strong><small>NT$</small>{money(gift.price)}</strong></p>
          <p className={stage.saving}>{t("saving")}{money(gift.saving)}</p>
          <p className={stage.included}><GiftIcon />{t("included")}</p>
        </div>
      </article>)}</div>
      <p className={styles.storage}>{t("storage")} {t("storageRequired")} <Link href="/products">{t("productLink")} ›</Link></p>
    </section>

    <section className={styles.enterprise} aria-labelledby="enterprise-title"><div className={`${styles.container} ${styles.section} ${styles.enterpriseGrid}`}>
      <div className={styles.enterpriseCopy}><p className={styles.eyebrow}>{t("enterpriseEyebrow")}</p><h2 id="enterprise-title">{t("enterpriseTitle")}</h2>
      <p className={styles.intro}>{t("enterpriseIntro")}</p><p className={styles.enterpriseNote}>{t("enterpriseNote")}</p><Image className={styles.enterprisePlum} src="/images/gifts/suiwa-v7/ume-branch.svg" alt="" width={185} height={185} aria-hidden="true"/></div>
      <div className={styles.priceTable}><table className={styles.table}><caption>{t("currency")}</caption><thead><tr><th scope="col">{t("quantity")}</th>{gifts.map(g => <th scope="col" key={g.id}>{g.id} {g.name}</th>)}<th scope="col">{t("delivery")}</th></tr></thead><tbody>{tiers.map((tier, tierIndex) => <tr key={tier.quantity}><th scope="row">{t(`tiers.${tierIndex}`)}</th>{tier.prices.map((price, i) => <td key={gifts[i].id}>{money(price)}</td>)}<td className={stage.shipping}>{tierIndex === 0 ? t("shippingExtra") : <span className={styles.freeShipping}>{t("shippingOffer")}</span>}</td></tr>)}</tbody></table>
      <div className={styles.mobilePrices}><p className={styles.muted}>{t("currency")}</p>{tiers.map((tier, tierIndex) => <div className={styles.tier} key={tier.quantity}><h3>{t(`mobileTiers.${tierIndex}`)}</h3><dl>{tier.prices.map((price, i) => <div key={gifts[i].id}><dt>{gifts[i].id} {gifts[i].name}</dt><dd>{money(price)}</dd></div>)}</dl><p className={stage.mobileShipping}>{tierIndex === 0 ? t("shippingExtra") : <span className={styles.freeShipping}>{t("shippingOffer")}</span>}</p></div>)}</div>
      <ul className={styles.rules}>{(t.raw("rules") as string[]).map(rule => <li key={rule}>{rule}</li>)}</ul></div>
    </div></section>

    <section className={`${styles.container} ${styles.section} ${styles.faq}`} aria-labelledby="faq-title"><div className={styles.faqHeading}><p className={styles.eyebrow}>{t("faqEyebrow")}</p><h2 id="faq-title">{t("faqTitle")}</h2><p className={styles.muted}>{t("faqIntro")}</p></div><div className={styles.faqList}>{faqs.map(([question, answer]) => <details key={question}><summary><span className={styles.questionMark} aria-hidden="true">Q</span>{question}<span aria-hidden="true">＋</span></summary><FaqAnswer answer={answer}/></details>)}</div></section>
    <section className={`${styles.closing} ${stage.closing}`} aria-labelledby="closing-title"><div className={`${styles.closingContent} ${stage.closingLayout}`}><div className={stage.closingCopy}><p className={styles.eyebrow}>歲和 · 2027</p><h2 id="closing-title">{t("closingTitle")}</h2><p>{t("closingIntro")}</p></div><ContactPanelButton>{t("closingCta")}</ContactPanelButton><p className={styles.minorNotice}>{t("serviceNotice")}</p></div></section>
    {/* 獨立底部警語；body 為限制高度的捲動區，內容不延伸至警語背後。上線前仍需確認網頁適用的版面占比、字體面積與全程顯示要求。 */}
    <AlcoholWarning />
  </div>;
}
