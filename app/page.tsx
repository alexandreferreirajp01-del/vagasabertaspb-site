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
      <section className="hero-base44">
        <h1>Sua próxima oportunidade está aqui</h1>
        <p>Vagas atualizadas diariamente em João Pessoa, Campina Grande e toda a Paraíba</p>
        <Link className="hero-search" href="/vagas">🔍&nbsp; Buscar Vagas na PB</Link>
        <Link className="hero-login" href="/anuncie">Parcerias — Anuncie sua vaga</Link>
        <div className="atalhos">
          <Link href="/vagas"><span>🔍</span>Vagas na PB</Link>
          <Link href="/blog"><span>💬</span>Feed</Link>
          <Link href="/categorias/concursos"><span>📰</span>Notícias</Link>
          <a href={SITE.channelUrl} target="_blank" rel="noreferrer"><span>👥</span>Grupos</a>
        </div>
      </section>
      <section className="hub"><div className="hub-ico">👥</div><h2>Hub de Comunidades</h2><p>Grupos de vagas, negócios e serviços</p><a className="btn green big" href={SITE.channelUrl} target="_blank" rel="noreferrer">👥 Ver Comunidades</a></section>
      <section className="assistente"><div className="hub-ico">💬</div><h2>Assistente de Vagas</h2><p>Encontre a vaga ideal via WhatsApp</p><a className="btn white big" href="https://wa.me/5583998563368" target="_blank" rel="noreferrer">💬 Falar no WhatsApp</a></section>
      <section className="insta"><div className="hub-ico">📷</div><small>SIGA AGORA</small><h2>@vagasabertaspb</h2><p>Vagas, dicas e novidades direto no seu feed! 🔥</p><a className="btn white big" href="https://www.instagram.com/vagasabertaspb" target="_blank" rel="noreferrer">📷 Seguir no Instagram</a><p>Junte-se a milhares de seguidores!</p></section>
      <section className="curriculos"><h2>📄 Gerador de Currículos</h2><p>Currículo profissional pronto para enviar às empresas.</p><Link className="btn light" href="/anuncie">Pedir meu currículo</Link></section>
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
