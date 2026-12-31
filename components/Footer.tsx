import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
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
              <li><Link href="/vagas">Todas as vagas</Link></li>
              <li><Link href="/categorias/joao-pessoa">Vagas em João Pessoa</Link></li>
              <li><Link href="/categorias/home-office">Home office</Link></li>
              <li><Link href="/categorias/concursos">Concursos</Link></li>
              <li><Link href="/categorias/cursos">Cursos gratuitos</Link></li>
              <li><Link href="/categorias/estagio">Estágio</Link></li>
              <li><Link href="/blog">Dicas de carreira</Link></li>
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
              <li><a href={SITE.channelUrl} target="_blank" rel="noreferrer">Canal no WhatsApp</a></li>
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
    <nav className="bottom-nav"><Link href="/"><span>🏠</span>Início</Link><Link href="/vagas"><span>💼</span>Vagas</Link><Link href="/categorias/concursos"><span>📰</span>Notícias</Link><a href={SITE.channelUrl} target="_blank" rel="noreferrer"><span>👥</span>Grupos</a><Link href="/blog"><span>💬</span>Feed</Link></nav></footer>
  );
}
