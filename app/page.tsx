import type { Metadata } from "next";
import Link from "next/link";
import { JOBS, isOpen } from "@/lib/jobs";
import { SITE } from "@/lib/site";
import MapJobs from "@/components/MapJobs";
export const metadata: Metadata = { title: "Vagas de emprego em João Pessoa, Paraíba e home office", description: "Vagas Abertas PB: vagas em João Pessoa e na Paraíba, home office para todo o Brasil, concursos, cursos e dicas, com prazos conferidos na fonte oficial.", alternates: { canonical: "/" } };
const FAQS: [string,string][] = [["Preciso pagar para me candidatar?","Não. A Vagas Abertas PB não cobra do candidato. Empresa séria também não cobra taxa, curso ou kit para contratar."],["Onde vejo as vagas abertas?","Na aba Vagas, com filtros por cidade, empresa, função, categoria, contrato e prazo."],["Como anuncio uma vaga da minha empresa?","Na página Parcerias você escolhe o pacote, paga online e envia a vaga para divulgação."]];
export default function Home() {
  const open = JOBS.filter(j=>isOpen(j));
  const jsonLd = [
    {"@context":"https://schema.org","@type":"Organization",name:SITE.name,url:SITE.url,email:SITE.email,sameAs:[SITE.instagramUrl,"https://www.tiktok.com/@vagasabertaspb1","https://www.youtube.com/@alexandreferreirafb","https://www.threads.net/@vagasabertaspb","https://x.com/vagasabertaspb","https://www.linkedin.com/in/vagasabertaspb","https://br.pinterest.com/vagasabertaspb/"],founder:{"@type":"Person",name:SITE.author}},
    {"@context":"https://schema.org","@type":"WebSite",name:SITE.name,url:SITE.url,inLanguage:"pt-BR"},
    {"@context":"https://schema.org","@type":"FAQPage",mainEntity:FAQS.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}
  ];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}} />
    <section className="hero-base44"><h1>Sua próxima oportunidade está aqui</h1><p>Vagas atualizadas diariamente em João Pessoa, Campina Grande e toda a Paraíba</p><Link className="hero-search" href="/vagas">🔍&nbsp; Buscar Vagas na PB</Link><Link className="hero-login" href="/anuncie">Parcerias — Anuncie sua vaga</Link>
      <nav className="atalhos" aria-label="Atalhos principais"><Link href="/vagas"><span aria-hidden="true">⌕</span>Vagas na PB</Link><Link href="/dicas"><span aria-hidden="true">💡</span>Dicas</Link><Link href="/noticias"><span aria-hidden="true">▤</span>Notícias</Link><a href={SITE.channelUrl} target="_blank" rel="noreferrer"><span aria-hidden="true">👥</span>Grupos</a></nav>
    </section>
    <section className="home-section" aria-labelledby="quem-somos"><h2 id="quem-somos">Quem somos</h2><p>A <strong>Vagas Abertas PB</strong> aproxima quem procura emprego de quem está contratando. Publicamos vagas de João Pessoa e da Paraíba, oportunidades home office para todo o Brasil, concursos e cursos, sempre indicando a fonte oficial e o prazo de inscrição quando informado.</p>
      <div className="stats"><div className="stat"><strong>63.138</strong><span>seguidores no Instagram em 01/01/2027</span></div><div className="stat"><strong>{open.length}</strong><span>oportunidades abertas no site</span></div><div className="stat"><strong>R$ 0</strong><span>para o candidato se candidatar</span></div></div>
    </section>
    <section className="home-section" aria-labelledby="como-funciona"><h2 id="como-funciona">Como funciona</h2><div className="home-cards">
      <article><h3>1. Encontre</h3><p>Use a aba Vagas e filtre por cidade, empresa, função e prazo.</p><Link href="/vagas">Ver vagas</Link></article>
      <article><h3>2. Confira</h3><p>Leia requisitos, local, contrato e prazo antes de enviar o currículo.</p><Link href="/noticias">Concursos e cursos</Link></article>
      <article><h3>3. Candidate-se</h3><p>Envie pelo canal oficial da empresa. Nunca pague taxa para participar.</p><Link href="/dicas">Dicas de carreira</Link></article>
    </div></section>
    <section aria-labelledby="mapa-resumo"><h2 id="mapa-resumo">Onde estão as oportunidades</h2><MapJobs jobs={open} /></section>
    <section className="insta"><small>SIGA AGORA</small><h2>@vagasabertaspb</h2><p>63.138 seguidores acompanhando vagas novas todos os dias. Quem segue, se candidata primeiro!</p><a className="btn white big" href={SITE.instagramUrl} target="_blank" rel="noreferrer">Seguir no Instagram</a></section>
    <div className="ad-slot" aria-hidden="true">Espaço reservado para publicidade (Google AdSense)</div>
    <section className="home-section"><h2>Para empresas e parcerias</h2><p>Divulgue sua vaga para candidatos da Paraíba e de todo o Brasil no site, Instagram e demais redes. Escolha o pacote, pague online e envie os dados da vaga.</p><p className="center"><Link className="btn" href="/anuncie">Anunciar uma vaga</Link></p></section>
    <section className="home-section"><h2>Perguntas frequentes</h2>{FAQS.map(([q,a])=><details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}<p className="center"><Link href="/faq">Ver todas as perguntas</Link></p></section>
  </>;
}
