import Image from "next/image";
import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import { getProductBySlug } from "@/lib/products";
import styles from "./ArticleGuide.module.css";

export function ArticleGuide({
  title,
  lang,
  date,
  dateModified,
  children
}: {
  title: string;
  lang?: string;
  date: string;
  dateModified?: string;
  children: ReactNode;
}) {
  return (
    <article className={styles.guide} lang={lang}>
      <header className={styles.header}>
        <h1 className="font-serif">{title}</h1>
        {dateModified ? (
          <div className={styles.dates}>
            <span>發布：<time dateTime={date}>{date}</time></span>
            <span>更新：<time dateTime={dateModified}>{dateModified}</time></span>
          </div>
        ) : (
          <time dateTime={date}>{date}</time>
        )}
      </header>
      <div className={styles.content}>{children}</div>
    </article>
  );
}

export function ArticleProductList({ children }: { children: ReactNode }) {
  return <ul className={styles.productList}>{children}</ul>;
}

export async function ArticleProductLink({
  slug,
  children
}: {
  slug: string;
  children?: ReactNode;
}) {
  const product = getProductBySlug(slug);
  const locale = await getLocale();
  if (!product) return null;
  const name = locale === "ja" ? product.name_jp : product.name_zh;

  return (
    <li>
      <a href={`/products/${product.slug}`} className={styles.productLink}>
        <span className={styles.productThumbnail}>
          <Image src={encodeURI(product.image)} alt={name} fill sizes="(max-width: 767px) 96px, 120px" />
        </span>
        <span>{children ?? name}</span>
      </a>
    </li>
  );
}

export function ArticleFigure({
  src,
  alt,
  caption,
  width,
  height
}: {
  src: string;
  alt: string;
  caption: string;
  width: number | `${number}`;
  height: number | `${number}`;
}) {
  return (
    <figure className={styles.figure}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 800px) calc(100vw - 40px), 760px"
        className={styles.figureImage}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export async function ArticleProduct({
  slug,
  imageWidth,
  imageHeight,
  children
}: {
  slug: string;
  imageWidth: number | `${number}`;
  imageHeight: number | `${number}`;
  children: ReactNode;
}) {
  const product = getProductBySlug(slug);
  const locale = await getLocale();

  return (
    <div className={styles.product}>
      {product && (
        <Image
          src={encodeURI(product.image)}
          alt={locale === "ja" ? product.name_jp : product.name_zh}
          width={imageWidth}
          height={imageHeight}
          sizes="128px"
          className={styles.productImage}
        />
      )}
      <div>{children}</div>
    </div>
  );
}
