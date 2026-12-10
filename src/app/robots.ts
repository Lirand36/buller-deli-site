import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    rules: indexable ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    ...(indexable && base ? { sitemap: `${base}/sitemap.xml` } : {}),
  };
}
