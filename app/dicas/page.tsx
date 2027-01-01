import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/blog";
export const metadata: Metadata = { title: "Dicas de carreira", description: "Currículo, entrevista, primeiro emprego, home office e concursos: dicas práticas da Vagas Abertas PB.", alternates: { canonical: "/dicas" } };
export default function DicasPage() {
  return <div className="text-page"><h1>Dicas de carreira</h1><p>Conteúdo original para montar currículo, se preparar para entrevistas, identificar golpes e estudar para concursos.</p><ul className="job-list">{POSTS.map(p => <li key={p.slug} className="job-item"><h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2><p className="job-meta">{p.date.split("-").reverse().join("/")} · por Alexandre Ferreira</p><p>{p.excerpt}</p></li>)}</ul></div>;
}
