import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/checkout" },
    sitemap: "https://delhi-2032.vercel.app/sitemap.xml",
  };
}
