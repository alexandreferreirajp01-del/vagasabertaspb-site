import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Dicas de carreira",
  description:
    "Dicas práticas de currículo, entrevista, home office, concursos e primeiro emprego, escritas pela equipe da Vagas Abertas PB.", alternates:{canonical:"/dicas"} };

export default function BlogPage() {
  return (
    <div className="text-page">
      <h1>Dicas de carreira</h1>
      <p>
        Conteúdo original da Vagas Abertas PB para ajudar você a montar um bom
        currículo, se sair bem na entrevista, identificar golpes em vagas remotas
        e estudar para concursos. Boa leitura — e boa sorte na busca!
      </p>
      <ul className="job-list">
        {POSTS.map((p) => (
          <li key={p.slug} className="job-item">
            <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
            <p className="job-meta">
              {p.date.split("-").reverse().join("/")} · por Alexandre Ferreira
            </p>
            <p>{p.excerpt}</p>
            <div className="job-links">
              <Link href={`/blog/${p.slug}`}>Ler o artigo</Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
