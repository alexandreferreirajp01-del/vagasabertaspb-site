import Link from "next/link";
import { SITE } from "@/lib/site";
import { FOTO_ALEXANDRE } from "@/lib/foto";
import { JOBS } from "@/lib/jobs";

export default function Header() {
  const today = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });
  return (
    <header className="topbar">
      <div className="container">
        <p className="date-line">
          João Pessoa/PB · {today} · {JOBS.length} vagas e oportunidades publicadas
        </p>
        <div className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FOTO_ALEXANDRE} alt={`Foto de ${SITE.author}`} />
          <p className="site-name">
            <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
              {SITE.name}
            </Link>
          </p>
          <p className="slogan">{SITE.slogan}</p>
        </div>
        <nav className="main-nav" aria-label="Menu principal">
          <Link href="/">Início</Link>
          <Link href="/vagas">Vagas</Link>
          <Link href="/categorias/joao-pessoa">João Pessoa</Link>
          <Link href="/categorias/home-office">Home Office</Link>
          <Link href="/categorias/concursos">Concursos</Link>
          <Link href="/categorias/cursos">Cursos</Link>
          <Link href="/blog">Dicas</Link>
          <Link href="/anuncie">Anuncie sua vaga</Link>
          <Link href="/links">Links oficiais</Link>
        </nav>
      </div>
    </header>
  );
}
