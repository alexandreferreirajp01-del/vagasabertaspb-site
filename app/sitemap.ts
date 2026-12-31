import type { MetadataRoute } from "next";
import { JOBS, CATEGORIES } from "@/lib/jobs";
import { POSTS } from "@/lib/blog";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    "", "/vagas", "/blog", "/sobre", "/autor", "/contato", "/anuncie",
    "/links", "/faq", "/privacidade", "/termos", "/cookies",
  ].map((p) => ({ url: `${SITE.url}${p}`, lastModified: now }));
  const categories = Object.keys(CATEGORIES).map((c) => ({
    url: `${SITE.url}/categorias/${c}`,
    lastModified: now,
  }));
  const jobs = JOBS.map((j) => ({
    url: `${SITE.url}/vagas/${j.slug}`,
    lastModified: new Date(j.publishedAt),
  }));
  const posts = POSTS.map((p) => ({
    url: `${SITE.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
  }));
  return [...pages, ...categories, ...jobs, ...posts];
}
