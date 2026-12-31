"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

export default function ContatoPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contato pelo site — ${name}`);
    const body = encodeURIComponent(`Nome: ${name}\nE-mail: ${email}\n\n${message}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="text-page">
      <h1>Contato</h1>
      <p>
        Fale com a {SITE.name} ({SITE.business}) pelo formulário abaixo, pelo
        e-mail <a href={`mailto:${SITE.email}`}>{SITE.email}</a> ou pelo WhatsApp
        oficial {SITE.whatsappDisplay}. Empresas interessadas em divulgar vagas
        podem chamar direto no WhatsApp para receber a tabela de planos.
      </p>
      <p>
        Atenção, candidato: currículos devem ser enviados para o contato indicado
        em cada vaga, não para este formulário. Nunca pague taxa para se
        candidatar a nenhuma vaga divulgada aqui.
      </p>
      <form className="contact" onSubmit={submit}>
        <input required placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} />
        <input required type="email" placeholder="Seu e-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
        <textarea required rows={6} placeholder="Sua mensagem" value={message} onChange={(e) => setMessage(e.target.value)} />
        <button className="btn" type="submit">Enviar mensagem</button>
        {sent && (
          <p className="center">
            Seu aplicativo de e-mail foi aberto com a mensagem pronta. É só
            confirmar o envio por lá. Obrigado pelo contato!
          </p>
        )}
      </form>
      <div className="btn-row">
        <a className="btn green" href={SITE.whatsappUrl} target="_blank" rel="noreferrer">
          Chamar no WhatsApp {SITE.whatsappDisplay}
        </a>
      </div>
    </div>
  );
}
