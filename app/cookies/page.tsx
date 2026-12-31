import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Política de Cookies" };

export default function CookiesPage() {
  return (
    <div className="text-page">
      <h1>Política de Cookies</h1>
      <p>
        Cookies são pequenos arquivos gravados no seu navegador. O site{" "}
        {SITE.domain} usa cookies próprios para lembrar preferências (como o
        aceite deste aviso e vagas favoritadas) e cookies de terceiros para
        estatísticas e publicidade.
      </p>
      <h2>Cookies de publicidade (Google AdSense)</h2>
      <p>
        O Google e seus parceiros usam cookies para exibir anúncios com base nas
        suas visitas a este e a outros sites. Você pode desativar a publicidade
        personalizada nas{" "}
        <a href="https://www.google.com/settings/ads" target="_blank" rel="noreferrer">
          Configurações de anúncios do Google
        </a>{" "}
        e saber mais em{" "}
        <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer">
          policies.google.com/technologies/ads
        </a>.
      </p>
      <h2>Como gerenciar</h2>
      <p>
        Você pode bloquear ou apagar cookies nas configurações do seu navegador.
        Ao bloquear cookies, algumas funções (como favoritar vagas) podem não
        funcionar, mas a leitura das vagas continua disponível normalmente.
      </p>
      <p>
        Veja também nossa <a href="/privacidade">Política de Privacidade</a>.
      </p>
    </div>
  );
}
