import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Perguntas frequentes" };

const FAQS = [
  {
    q: "Preciso pagar para me candidatar a uma vaga?",
    a: "Não. Nunca. A Vagas Abertas PB não cobra nada do candidato, e empresa séria também não cobra taxa, curso ou kit para contratar. Se alguém cobrar, é golpe: não pague e nos avise.",
  },
  {
    q: "Como envio meu currículo?",
    a: "Abra a vaga que você quer e toque no botão “Enviar currículo” ou “Inscrição na vaga”. Você será direcionado ao WhatsApp, e-mail ou página oficial da empresa. Envie o currículo em PDF com seu nome no arquivo e uma mensagem curta de apresentação.",
  },
  {
    q: "As vagas são conferidas?",
    a: "Sim. Antes de publicar, conferimos na fonte oficial se as inscrições estão abertas e qual é o prazo final, que aparece em destaque em cada anúncio. Mesmo assim, confirme os dados na página oficial antes de enviar documentos.",
  },
  {
    q: "Como recebo as vagas todos os dias?",
    a: "Entre no canal oficial da Vagas Abertas PB no WhatsApp e siga o Instagram @vagasabertaspb. As vagas novas chegam todos os dias, sem custo.",
  },
  {
    q: "Sou empresa. Como anuncio minha vaga?",
    a: `Veja os planos na página “Anuncie sua vaga” e chame no WhatsApp ${SITE.whatsappDisplay}. Sua vaga sai no Instagram, no site, nos grupos e no canal, com arte profissional e link direto para receber currículos.`,
  },
  {
    q: "Vocês fazem currículo?",
    a: `Sim, fazemos currículos profissionais por R$ 9,90. Chame no WhatsApp ${SITE.whatsappDisplay} para pedir o seu.`,
  },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <div className="text-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1>Perguntas frequentes</h1>
      {FAQS.map((f) => (
        <details key={f.q} className="faq">
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
