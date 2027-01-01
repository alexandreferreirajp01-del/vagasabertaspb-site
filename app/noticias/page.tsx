import type { Metadata } from "next";
import Link from "next/link";
import { JOBS, formatDeadline, isOpen } from "@/lib/jobs";
export const metadata: Metadata = { title: "Notícias, concursos e cursos", description: "Concursos, seleções e cursos gratuitos com prazos conferidos na fonte oficial.", alternates: { canonical: "/noticias" } };
export default function NoticiasPage() {
  const items = JOBS.filter(j => isOpen(j) && (j.category === "concursos" || j.category === "cursos"));
  return <div className="text-page"><h1>Notícias, concursos e cursos</h1><p>Concursos, seleções e cursos gratuitos reunidos em um só lugar, com prazo e fonte oficial em cada publicação. Vagas de emprego ficam na <Link href="/vagas">aba Vagas</Link>.</p><ul className="job-list">{items.map(j => <li key={j.slug} className="job-item"><h2><Link href={`/vagas/${j.slug}`}>{j.title}</Link></h2><p className="job-meta">{j.company} · {j.city}/{j.state} · <span className="deadline">{formatDeadline(j.deadline)}</span></p><p>{j.description.slice(0,220)}…</p></li>)}</ul>{items.length===0 && <p className="empty">Nenhuma notícia aberta no momento.</p>}</div>;
}
