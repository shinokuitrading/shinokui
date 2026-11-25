import Image from "next/image";
import Link from "next/link";
import { ContactPanelButton } from "@/components/ContactPanelProvider";
import { JsonLd } from "@/components/JsonLd";
import { getProductBySlug } from "@/lib/products";
import { absoluteUrl, createSeoMetadata } from "@/lib/seo";
import styles from "./gifts.module.css";

export const metadata = createSeoMetadata({
  title: "春節清酒禮盒推薦｜歲和 2027 丁未迎春｜信億尉貿易",
  description: "歲和 2027 新春清酒禮盒，精選日本酒搭配新春限定雙瓶禮盒。認識月雅雙酌、藏韻雙吟、梅香祝福三款方案與企業送禮階梯價格，洽詢節慶合作及合法實體購買管道。",
  path: "/gifts",
  image: "/images/Logo.jpg",
  imageAlt: "信億尉貿易有限公司標誌"
});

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
const faqs = [
  ["三款禮盒有什麼不同？", "A「月雅雙酌」搭配和の月39 生酛生原酒しずく（無盒版）與彥市純米大吟釀，新春禮盒價 NT$5,480；B「藏韻雙吟」搭配彥市純米大吟釀與純米吟釀，NT$2,880；C「梅香祝福」搭配彥市純米大吟釀與戀梅梅酒，NT$2,980。每款皆為兩瓶 720ml，附贈新春限定雙瓶禮盒。"],
  ["是否可以自由混搭？", "可以。A、B、C 三款禮盒可自由混搭，合併計算組數，適用同一數量門檻的每組價格。"],
  ["幾組以上有免運？", "合計 5 組以上，台灣本島單一地址免運。多地址或離島配送請另行洽詢；特殊溫控配送尚待確認。"],
  ["是否提供企業團購優惠？", "有。1～4 組與 5～9 組的每組售價相同，5 組以上另享台灣本島單一地址免運。10～14 組、15～19 組及 20 組以上，適用本頁價格表的階梯優惠；50 組以上歡迎洽詢專案報價。"],
  ["是否提供企業賀卡或客製服務？", "企業賀卡與客製服務可另行洽詢，實際可提供的內容與安排，請透過一般聯絡入口了解。"],
  ["如何了解合法購買管道？", "請透過官網的一般聯絡入口，洽詢禮盒內容、企業合作服務及合法實體購買管道。本網站僅提供商品資訊與合作洽詢，不提供線上酒類訂購、預訂或付款功能，亦不透過 LINE 建立酒類訂單。未滿十八歲禁止飲酒。"]
];
const money = (value: number) => value.toLocaleString("en-US");

function PhotoPlaceholder({ label, hero = false }: { label: string; hero?: boolean }) {
  return <div className={`${styles.placeholder} ${hero ? styles.heroPhoto : ""}`} role="img" aria-label={`${label}，正式照片待補`}>
    <span className={styles.photoMark} aria-hidden="true">歲和</span>
    <span>{label}</span><small>正式照片待補</small>
  </div>;
}

export default function GiftsPage() {
  return <div className={styles.page} lang="zh-Hant-TW">
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "歲和｜2027 新春清酒禮盒", url: absoluteUrl("/gifts"), description: "三款新春日本酒禮盒與企業送禮方案。", inLanguage: "zh-Hant-TW" }} />
    <section className={`${styles.container} ${styles.hero}`} aria-labelledby="gifts-title">
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>2027 丁未迎春 <span aria-hidden="true">✿</span></p>
        <h1 id="gifts-title"><span className={styles.series}>歲和</span><span className="sr-only">｜2027 </span><span className={styles.heroTitle}>新春清酒禮盒</span></h1>
        <p className={styles.subtitle}>歲序更新，願以一份細緻心意，<br className={styles.desktopBreak} />傳遞新春祝福。</p>
        <p className={styles.muted}>精選日本酒搭配專用雙瓶禮盒，適合春節贈禮、節慶送禮與企業往來。</p>
        <div className={styles.actions}><a className={styles.primary} href="#gift-plans">查看禮盒方案</a><ContactPanelButton>企業送禮洽詢</ContactPanelButton></div>
        <p className={styles.minorNotice}>商品資訊展示與合作洽詢 · 未滿十八歲禁止飲酒</p>
      </div>
      <PhotoPlaceholder label="新春雙瓶禮盒全貌" hero />
    </section>

    <section className={`${styles.container} ${styles.concept}`} aria-labelledby="concept-title">
      <p className={styles.eyebrow}>一盒心意，兩份風味</p>
      <h2 id="concept-title">一份適合春節與節慶的雅緻心意</h2>
      <div className={styles.features}>{["嚴選日本酒搭配", "新春限定雙瓶專用禮盒", "適合企業與節慶贈禮"].map(label => <p key={label}><span aria-hidden="true">✧</span>{label}</p>)}</div>
    </section>

    <section id="gift-plans" className={`${styles.container} ${styles.section}`} aria-labelledby="plans-title">
      <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>歲和 · 三款心意</p><h2 id="plans-title">選一份合宜的新春祝福</h2></div><p className={styles.muted}>日本酒禮盒，為不同的心意而選。</p></div>
      <div className={styles.cards}>{gifts.map(gift => <article key={gift.id} className={`${styles.card} ${gift.id === "B" ? styles.featured : ""}`}>
        <div className={styles.cardHeading}><span className={styles.letter}>{gift.id}</span><h3>{gift.name}</h3>{gift.id === "B" && <span className={styles.tag}>企業贈禮之選</span>}</div>
        <div className={styles.bottles}>{gift.bottles.map(bottle => {
          const product = getProductBySlug(bottle.slug);
          return product ? <Image key={bottle.slug} src={encodeURI(product.image)} alt={`${bottle.label} 720ml 正式商品照片`} width={220} height={320} sizes="(min-width: 1024px) 140px, (min-width: 768px) 220px, 36vw" /> : <PhotoPlaceholder key={bottle.slug} label={bottle.label} />;
        })}</div>
        {gift.id === "A" && <p className={styles.photoNote}>和の月39 照片含原單瓶盒；本方案使用無盒版。</p>}
        <ul className={styles.bottleNames}>{gift.bottles.map(bottle => <li key={bottle.slug}><Link href={`/products/${bottle.slug}`}>{bottle.label}</Link><span>{bottle.note}</span></li>)}</ul>
        <p className={styles.included}>附贈新春限定雙瓶禮盒</p>
        <div className={styles.pricing}><p className={styles.original}>單瓶拆買合計 <del>NT${money(gift.total)}</del></p><p className={styles.priceLabel}>新春禮盒價</p><p className={styles.price}><span>NT$</span>{money(gift.price)}</p><p className={styles.saving}>現省 NT${money(gift.saving)}</p></div>
        <p className={styles.occasion}>{gift.occasion}</p>
      </article>)}</div>
    </section>

    <section className={styles.enterprise} aria-labelledby="enterprise-title"><div className={`${styles.container} ${styles.section}`}>
      <p className={styles.eyebrow}>一份心意，多份祝福</p><h2 id="enterprise-title">企業與團體採購</h2>
      <p className={styles.intro}>三款禮盒可自由混搭，合併計算數量，享有階梯式採購優惠。</p>
      <table className={styles.table}><caption>每組新台幣售價（NT$）</caption><thead><tr><th scope="col">數量</th>{gifts.map(g => <th scope="col" key={g.id}>{g.id} {g.name}</th>)}</tr></thead><tbody>{tiers.map(tier => <tr key={tier.quantity}><th scope="row">{tier.quantity}</th>{tier.prices.map((price, i) => <td key={gifts[i].id}>{money(price)}</td>)}</tr>)}</tbody></table>
      <div className={styles.mobilePrices}><p className={styles.muted}>每組新台幣售價（NT$）</p>{tiers.map(tier => <div className={styles.tier} key={tier.quantity}><h3>{tier.quantity}</h3><dl>{tier.prices.map((price, i) => <div key={gifts[i].id}><dt>{gifts[i].id} {gifts[i].name}</dt><dd>{money(price)}</dd></div>)}</dl></div>)}</div>
      <ul className={styles.rules}><li>5 組以上台灣本島單一地址免運。</li><li>A、B、C 可混搭並合計數量門檻。</li><li>多地址或離島配送另行洽詢。</li><li>50 組以上歡迎洽詢專案報價。</li><li>企業賀卡及客製服務可另行洽詢。</li><li>特殊溫控配送尚待確認。</li></ul>
    </div></section>

    <section className={`${styles.container} ${styles.section}`} aria-labelledby="details-title"><p className={styles.eyebrow}>禮盒裡的細節</p><h2 id="details-title">讓心意，好好安放</h2><div className={styles.detailGrid}>
      {[{title:"雙瓶專用包裝",photo:"禮盒開盒與雙瓶配置",body:"以專用雙瓶禮盒，承載兩款精選酒品。"},{title:"日式典雅的設計",photo:"禮盒側面與設計近拍",body:"在細節之間，傳遞安靜而雅緻的節慶心意。"},{title:"精選酒款與節慶祝福",photo:"禮盒包裝細節",body:"為企業往來與親友相聚，準備一份新春祝福。"}].map(item => <article key={item.title}><PhotoPlaceholder label={item.photo}/><h3>{item.title}</h3><p className={styles.muted}>{item.body}</p></article>)}
    </div></section>

    <section className={`${styles.container} ${styles.inquiry}`} aria-labelledby="inquiry-title"><div><p className={styles.eyebrow}>與信億尉聊聊</p><h2 id="inquiry-title">禮盒與企業送禮洽詢</h2><p className={styles.intro}>歡迎了解禮盒內容、企業合作服務及合法實體購買管道。</p><p className={styles.muted}>本頁僅提供商品資訊與合作洽詢，不提供線上酒類訂購、預訂或付款服務。</p></div><ContactPanelButton>一般聯絡與合作洽詢</ContactPanelButton></section>

    <section className={`${styles.container} ${styles.section} ${styles.faq}`} aria-labelledby="faq-title"><p className={styles.eyebrow}>關於這份心意</p><h2 id="faq-title">常見問題</h2><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">＋</span></summary><p>{answer}</p></details>)}</div></section>
    <section className={styles.closing} aria-labelledby="closing-title"><p className={styles.eyebrow}>歲和 · 2027</p><h2 id="closing-title">為新春準備一份有質感的祝福。</h2><p>歡迎洽詢禮盒內容、節慶送禮與企業合作服務。</p><ContactPanelButton>聯絡信億尉貿易</ContactPanelButton><p className={styles.minorNotice}>未滿十八歲禁止飲酒</p></section>
    <aside className={styles.warning} aria-label="酒類廣告警語"><span>禁止酒駕</span><span>飲酒過量，有害健康</span></aside>
  </div>;
}
