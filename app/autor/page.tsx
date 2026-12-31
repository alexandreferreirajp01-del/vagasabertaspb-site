import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { FOTO_ALEXANDRE } from "@/lib/foto";

export const metadata: Metadata = { title: "Autor" };

export default function AutorPage() {
  return (
    <div className="text-page">
      <h1>{SITE.author}</h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="profile-photo" src={FOTO_ALEXANDRE} alt={`Foto de ${SITE.author}`} />
      <p className="center muted">
        Fundador da {SITE.name} · {SITE.business} · {SITE.city}
      </p>
      <p>
        {SITE.author} é o responsável pela {SITE.name} ({SITE.instagram}) e pela{" "}
        {SITE.business}. É ele quem seleciona, confere e publica as vagas,
        concursos e cursos divulgados no site e nas redes sociais, atendendo
        empresas anunciantes e orientando candidatos de João Pessoa, da Paraíba e
        de todo o Brasil.
      </p>
      <p>
        Contato profissional: <a href={`mailto:${SITE.email}`}>{SITE.email}</a> ·
        WhatsApp {SITE.whatsappDisplay} · Instagram{" "}
        <a href={SITE.instagramUrl} target="_blank" rel="noreferrer">{SITE.instagram}</a>.
      </p>
    </div>
  );
}
