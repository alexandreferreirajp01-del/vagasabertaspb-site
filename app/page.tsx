import Link from "next/link";
import { JOBS, isOpen } from "@/lib/jobs";
import { POSTS } from "@/lib/blog";
import { SITE } from "@/lib/site";
import JobExplorer from "@/components/JobExplorer";
import MapJobs from "@/components/MapJobs";

export default function Home() {
  const open = JOBS.filter((j) => isOpen(j));
  const closing = open
    .filter((j) => j.deadline)
    .sort((a, b) => (a.deadline! < b.deadline! ? -1 : 1))
    .slice(0, 5);
  return (
    <>
      <section className="hero">
        <h1>{SITE.slogan}</h1>
        <p>
          A {SITE.name}, de {SITE.author} ({SITE.business}), divulga todos os dias
          vagas de emprego em João Pessoa e na Paraíba, oportunidades home office
          para todo o Brasil, concursos públicos e cursos gratuitos — sempre com o
          prazo de inscrições conferido na fonte oficial e o contato direto da
          empresa, sem cobrar nada do candidato.
        </p>
        <div className="stats">
          <div className="stat"><strong>{open.length}</strong><span>oportunidades abertas</span></div>
          <div className="stat"><strong>{JOBS.filter((j) => j.category === "joao-pessoa").length}</strong><span>vagas em João Pessoa</span></div>
          <div className="stat"><strong>{JOBS.filter((j) => j.remote).length}</strong><span>remotas / online</span></div>
          <div className="stat"><strong>62 mil+</strong><span>seguidores no Instagram</span></div>
        </div>
        <div className="btn-row">
          <a className="btn green" href={SITE.channelUrl} target="_blank" rel="noreferrer">
            Receber vagas no canal do WhatsApp
          </a>
          <Link className="btn light" href="/anuncie">Anuncie sua vaga</Link>
        </div>
      </section>

      <div className="ad-slot">Espaço reservado para publicidade (Google AdSense)</div>

      <h2>Vagas e oportunidades desta semana</h2>
      <JobExplorer jobs={JOBS} />

      <MapJobs jobs={open} />

      {closing.length > 0 && (
        <section>
          <h2>Fechando em breve</h2>
          <ul className="job-list">
            {closing.map((j) => (
              <li key={j.slug} className="job-item">
                <h3><Link href={`/vagas/${j.slug}`}>{j.title}</Link></h3>
                <p className="job-meta">
                  {j.company} · {j.city}/{j.state} ·{" "}
                  <span className="deadline">
                    Inscrições até {j.deadline!.split("-").reverse().join("/")}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2>Dicas de carreira</h2>
        <ul className="job-list">
          {POSTS.slice(0, 3).map((p) => (
            <li key={p.slug} className="job-item">
              <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
              <p>{p.excerpt}</p>
            </li>
          ))}
        </ul>
        <p className="center"><Link href="/blog">Ver todas as dicas</Link></p>
      </section>
    </>
  );
}
