import type { Metadata } from "next";
import { SITE, WHATSAPP_GROUPS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Grupos de vagas no WhatsApp",
  description: `Entre nos grupos e no canal oficial da ${SITE.name} no WhatsApp e receba vagas de emprego todos os dias.`,
  alternates: { canonical: "/grupos" },
};

export default function GruposPage() {
  return (
    <div className="text-page">
      <h1>Grupos de vagas no WhatsApp</h1>
      <p className="center muted">
        Escolha um grupo para entrar. Se um grupo estiver lotado, tente o próximo.
        As vagas são gratuitas: nunca pague taxa para se candidatar.
      </p>
      <div className="link-buttons grupos-buttons">
        {WHATSAPP_GROUPS.map((g) => (
          <a key={g.url} href={g.url} target="_blank" rel="noreferrer">
            {g.label}
          </a>
        ))}
        <a className="canal-button" href={SITE.channelUrl} target="_blank" rel="noreferrer">
          Canal VAGAS ABERTAS PB OFICIAL
        </a>
        <a className="telegram-button" href="https://t.me/vagasabertaspb" target="_blank" rel="noreferrer">
          Telegram — Vagas Abertas PB
        </a>
      </div>
      <p className="center muted">
        Prefere só receber os avisos, sem conversa? Siga o canal oficial acima.
      </p>
    </div>
  );
}
