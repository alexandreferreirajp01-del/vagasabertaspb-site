import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import CheckoutForm from "./CheckoutForm";

export const metadata: Metadata = {
  title: "Anuncie sua vaga",
  description:
    "Divulgue sua vaga para mais de 62 mil seguidores: Instagram, site, grupos e canal do WhatsApp, Facebook, Telegram e destaque. Planos a partir de R$ 50.",
};

export default function AnunciePage() {
  return (
    <div className="text-page">
      <h1>Anuncie sua vaga</h1>
      <p>
        Sua empresa contratando em João Pessoa ou na Paraíba? A {SITE.name} coloca
        sua vaga na frente de mais de 62 mil seguidores no Instagram, com milhões
        de visualizações mensais, além do site {SITE.domain}, 20 grupos próprios
        de WhatsApp, 10 grupos parceiros, canal com mais de 8 mil inscritos,
        Telegram, Facebook, collab e destaque no perfil.
      </p>
      <table className="plans">
        <thead>
          <tr><th>Período</th><th>Investimento</th></tr>
        </thead>
        <tbody>
          <tr><td>1 dia</td><td>R$ 50</td></tr>
          <tr><td>3 dias</td><td>R$ 60</td></tr>
          <tr><td>7 dias</td><td>R$ 80</td></tr>
          <tr><td>15 dias</td><td>R$ 140</td></tr>
          <tr><td>30 dias</td><td>R$ 180</td></tr>
        </tbody>
      </table>
      <p>
        Todos os planos incluem story + feed no Instagram, divulgação nos grupos e
        no canal do WhatsApp, Telegram, Facebook, collab e destaque. Pagamento por
        Pix, cartão ou boleto. A arte da vaga é preparada no nosso modelo
        profissional, com link clicável direto para o WhatsApp da sua empresa
        receber os currículos.
      </p>
      <CheckoutForm />
      <div className="btn-row">
        <a
          className="btn green"
          href={`${SITE.whatsappUrl}?text=${encodeURIComponent("Olá! Quero anunciar uma vaga na Vagas Abertas PB.")}`}
          target="_blank"
          rel="noreferrer"
        >
          Anunciar pelo WhatsApp {SITE.whatsappDisplay}
        </a>
      </div>
    </div>
  );
}
