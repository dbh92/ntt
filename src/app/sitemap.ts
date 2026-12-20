import type { MetadataRoute } from "next";
import { allLessons, allStories } from "@/content";
import { siteUrl } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages = ["/", "/hoc", "/pinyin", "/luyen-thanh", "/tu-vung", "/thi-thu", "/truyen", "/kiem-tra-dau-vao", "/cach-hoc", "/bang-gia", "/dang-ky", "/dieu-khoan", "/chinh-sach-bao-mat"].map((p) => ({
    url: base + p,
    changeFrequency: "weekly" as const,
    priority: p === "/" ? 1 : 0.8,
  }));
  const lessons = allLessons.map((l) => ({ url: `${base}/hoc/${l.slug}`, changeFrequency: "monthly" as const, priority: 0.6 }));
  const stories = allStories.map((s) => ({ url: `${base}/truyen/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.6 }));
  return [...pages, ...lessons, ...stories];
}
