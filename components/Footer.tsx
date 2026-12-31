"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() { const path=usePathname(); const cls=(h:string)=>path===h?"active":"";
  return (
    <footer>
      <div className="container">
        <div className="cols">
          <div>
            <h3>{SITE.name}</h3>
            <ul>
              <li><Link href="/sobre">Sobre nós</Link></li>
              <li><Link href="/autor">Autor</Link></li>
              <li><Link href="/contato">Contato</Link></li>
              <li><Link href="/anuncie">Anuncie sua vaga</Link></li>
              <li><Link href="/links">Links oficiais</Link></li>
            </ul>
          </div>
          <div>
            <h3>Oportunidades</h3>
            <ul>
              <li><Link className={cls("/vagas")} href="/vagas">Todas as vagas</Link></li>
              <li><Link href="/categorias/joao-pessoa">Vagas em João Pessoa</Link></li>
              <li><Link href="/categorias/home-office">Home office</Link></li>
              <li><Link href="/categorias/concursos">Concursos</Link></li>
              <li><Link href="/categorias/cursos">Cursos gratuitos</Link></li>
              <li><Link href="/categorias/estagio">Estágio</Link></li>
              <li><Link className={cls("/blog")} href="/blog">Dicas de carreira</Link></li>
            </ul>
          </div>
          <div>
            <h3>Institucional</h3>
            <ul>
              <li><Link href="/privacidade">Política de Privacidade</Link></li>
              <li><Link href="/termos">Termos de Uso</Link></li>
              <li><Link href="/cookies">Política de Cookies</Link></li>
              <li><Link href="/faq">Perguntas frequentes</Link></li>
              <li><Link href="/admin">Área do administrador</Link></li>
            </ul>
          </div>
          <div>
            <h3>Contato</h3>
            <ul>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a href={SITE.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp {SITE.whatsappDisplay}</a></li>
              <li><a href={SITE.channelUrl} target="_blank" rel="noreferrer"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 15.4c1.6.7 2.7 2.2 3 4.6"/></svg></span>Grupos</a></li>
              <li><a href={SITE.instagramUrl} target="_blank" rel="noreferrer">Instagram {SITE.instagram}</a></li>
            </ul>
          </div>
        </div>
        <p className="copy">
          © {new Date().getFullYear()} {SITE.name} — {SITE.business}, por {SITE.author}.{" "}
          {SITE.domain} · {SITE.city}. As vagas são de responsabilidade das empresas
          anunciantes; nunca pague taxa para se candidatar.
        </p>
      </div>
    <nav className="bottom-nav"><Link className={cls("/")} href="/"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z"/></svg></span>Início</Link><Link href="/vagas"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M9 7v13M15 7v13"/></svg></span>Vagas</Link><Link href="/blog"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg></span>Notícias</Link><a href={SITE.channelUrl} target="_blank" rel="noreferrer"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 15.4c1.6.7 2.7 2.2 3 4.6"/></svg></span>Grupos</a><Link className={cls("/forum")} href="/forum"><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/></svg></span>Fórum</Link></nav></footer>
  );
}
