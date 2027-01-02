import type { MetadataRoute } from "next";
import { JOBS, CATEGORIES, isOpen } from "@/lib/jobs";
import { POSTS } from "@/lib/blog";
import { SITE } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
 const now=new Date();
 const pages:[string,number,MetadataRoute.Sitemap[number]["changeFrequency"]][]=[["",1,"daily"],["/vagas",0.95,"daily"],["/noticias",0.85,"daily"],["/dicas",0.8,"weekly"],["/blog",0.8,"weekly"],["/forum",0.7,"daily"],["/grupos",0.85,"weekly"],["/materiais-gratuitos",0.85,"daily"],["/sobre",0.6,"monthly"],["/autor",0.5,"monthly"],["/contato",0.5,"monthly"],["/anuncie",0.8,"weekly"],["/links",0.6,"weekly"],["/faq",0.6,"monthly"],["/privacidade",0.3,"yearly"],["/termos",0.3,"yearly"],["/cookies",0.3,"yearly"]];
 return [...pages.map(([path,priority,changeFrequency])=>({url:`${SITE.url}${path}`,lastModified:now,priority,changeFrequency})),...Object.keys(CATEGORIES).map(c=>({url:`${SITE.url}/categorias/${c}`,lastModified:now,priority:0.8,changeFrequency:"daily" as const})),...JOBS.filter(j=>isOpen(j)).map(j=>({url:`${SITE.url}/vagas/${j.slug}`,lastModified:new Date(j.publishedAt),priority:0.9,changeFrequency:"daily" as const})),...POSTS.map(post=>({url:`${SITE.url}/blog/${post.slug}`,lastModified:new Date(post.date),priority:0.7,changeFrequency:"monthly" as const}))];
}
