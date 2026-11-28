import { MetadataRoute } from "next";
import { siteBaseUrl } from "@/lib/seo";
import { getAllProducts } from "@/lib/products";
import { getAllNews } from "@/lib/news";
import { getPublishedBrands } from "@/data/brands";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteBaseUrl;
  const staticPages: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/brand",
    "/products",
    "/gifts",
    "/news"
  ].map((path) => ({
    url: `${base}${path}`,
    // Actual gifts copy/SEO revision; never use the build date for lastmod.
    ...(path === "/gifts" ? { lastModified: "2026-11-28" } : {}),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.6
  }));

  const productPages = getAllProducts().map((p) => ({
    url: `${base}/products/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.5
  }));

  const brandPages: MetadataRoute.Sitemap = getPublishedBrands().map(({ slug }) => ({
    url: `${base}/brand/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.5
  }));

  const newsItems = await getAllNews();
  const newsPages = newsItems.map((n) => {
    let lastModified = n.dateModified || n.date;
    if (n.dateModified && n.date && n.dateModified < n.date) {
      console.warn(`[sitemap] ${n.slug}: dateModified precedes date; using publication date.`);
      lastModified = n.date;
    }

    return {
      url: `${base}/news/${n.slug}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.5
    };
  });

  return [...staticPages, ...brandPages, ...productPages, ...newsPages];
}
