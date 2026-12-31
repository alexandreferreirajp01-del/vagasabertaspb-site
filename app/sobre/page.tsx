import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { FOTO_ALEXANDRE } from "@/lib/foto";

export const metadata: Metadata = { title: "Sobre nós" };

export default function SobrePage() {
  return (
    <div className="text-page">
      <h1>Sobre a {SITE.name}</h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="profile-photo" src={FOTO_ALEXANDRE} alt={`Foto de ${SITE.author}`} />
      <p>
        A {SITE.name} é um projeto de divulgação de vagas de emprego criado por{" "}
        {SITE.author}, por meio da {SITE.business}, em {SITE.city}. Nascemos no
        Instagram ({SITE.instagram}), onde mais de 62 mil seguidores acompanham
        diariamente vagas de João Pessoa e da Paraíba, oportunidades home office
        para todo o Brasil, concursos públicos e cursos gratuitos.
      </p>
      <p>
        Nosso trabalho é aproximar quem procura emprego de quem está contratando:
        conferimos o prazo de inscrições na fonte oficial antes de publicar,
        mostramos a data de encerramento em cada anúncio e indicamos o contato
        direto da empresa, sem intermediários. Nunca cobramos qualquer valor do
        candidato — quem paga pela divulgação é a empresa anunciante.
      </p>
      <p>
        Além do site {SITE.domain}, estamos no Instagram, Facebook, TikTok,
        YouTube, Threads, X, LinkedIn, Pinterest, Telegram e no canal oficial do
        WhatsApp, onde as vagas chegam todos os dias para milhares de candidatos
        da Paraíba e de todo o Brasil.
      </p>
      <p>
        Empresas que desejam divulgar suas vagas encontram os planos na página{" "}
        <a href="/anuncie">Anuncie sua vaga</a>. Candidatos com dúvidas podem falar
        conosco pela página de <a href="/contato">contato</a> ou pelo WhatsApp{" "}
        {SITE.whatsappDisplay}.
      </p>
    </div>
  );
}
