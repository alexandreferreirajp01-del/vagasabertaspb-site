import type { Metadata } from "next";
import { SITE, SOCIAL_LINKS } from "@/lib/site";
import { FOTO_ALEXANDRE } from "@/lib/foto";

export const metadata: Metadata = {
  title: "Links oficiais",
  description: `Todos os links oficiais da ${SITE.name}: canal e grupo do WhatsApp, Instagram e demais redes.`,
};

export default function LinksPage() {
  return (
    <div className="text-page">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="profile-photo" src={FOTO_ALEXANDRE} alt={`Foto de ${SITE.author}`} />
      <h1>{SITE.name}</h1>
      <p className="center muted">
        {SITE.instagram} · {SITE.slogan}
      </p>
      <div className="link-buttons">
        {SOCIAL_LINKS.map((l) => (
          <a key={l.url + l.label} href={l.url} target="_blank" rel="noreferrer">
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}
