import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/tai-khoan", "/nang-cap", "/dat-lai-mat-khau", "/offline"] },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
