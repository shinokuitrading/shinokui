import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Section } from "./Section";
import styles from "./HomeGiftCampaign.module.css";

export async function HomeGiftCampaign() {
  const t = await getTranslations("homeCampaign");
  return <Section>
    <div className={styles.campaign}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{t("year")}</p>
        <h2 className={styles.heading}><Image className={styles.wordmark} src="/images/gifts/suiwa-v7/suiwa-wordmark.svg" alt="歲和" width={220} height={120}/><span className={styles.subtitle}>{t("title")}</span></h2>
        <p className={styles.description}>{t("descriptionFirst")}<br/>{t("descriptionLast")}</p>
        <Link className={styles.cta} href="/gifts">{t("cta")}　›</Link>
        <p className={styles.minor}>{t("minor")}</p>
      </div>
      <Image className={styles.sheep} src="/images/gifts/suiwa-v7/suiwa-sheep-gold.webp" alt="" width={818} height={694}/>
      <Image className={styles.mobileArt} src="/images/gifts/home-suiwa-mobile.webp" alt={t("alt")} width={1390} height={720} sizes="(max-width: 800px) 90vw, 1px"/>
    </div>
  </Section>;
}
