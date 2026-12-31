import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Política de Privacidade" };

export default function PrivacidadePage() {
  return (
    <div className="text-page">
      <h1>Política de Privacidade</h1>
      <p>
        Esta Política de Privacidade descreve como a {SITE.name} ({SITE.business},
        responsável {SITE.author}), operadora do site {SITE.domain}, trata dados
        pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD —
        Lei nº 13.709/2018).
      </p>
      <h2>Dados que coletamos</h2>
      <p>
        Não exigimos cadastro para navegar ou ver vagas. Coletamos apenas os dados
        que você envia voluntariamente ao entrar em contato (nome, e-mail e
        mensagem) e dados técnicos de navegação por meio de cookies, como páginas
        visitadas e tipo de dispositivo, para estatísticas e publicidade.
      </p>
      <h2>Publicidade e cookies do Google</h2>
      <p>
        Este site exibe anúncios do Google AdSense. Fornecedores terceiros,
        incluindo o Google, usam cookies para exibir anúncios com base em visitas
        anteriores do usuário a este e a outros sites. O uso de cookies de
        publicidade pelo Google permite que ele e seus parceiros exibam anúncios
        com base nas visitas do usuário aos sites da rede.
      </p>
      <p>
        Você pode desativar a publicidade personalizada acessando as{" "}
        <a href="https://www.google.com/settings/ads" target="_blank" rel="noreferrer">
          Configurações de anúncios do Google
        </a>{" "}
        e pode gerenciar ou bloquear cookies nas configurações do seu navegador.
        Veja também nossa <a href="/cookies">Política de Cookies</a>.
      </p>
      <h2>Uso e compartilhamento</h2>
      <p>
        Usamos os dados de contato apenas para responder à sua mensagem. Não
        vendemos dados pessoais. Currículos enviados às empresas anunciantes são
        tratados diretamente por elas, conforme a política de cada empresa. Podemos
        compartilhar dados quando exigido por lei ou ordem judicial.
      </p>
      <h2>Seus direitos</h2>
      <p>
        Você pode solicitar acesso, correção ou exclusão dos seus dados pessoais a
        qualquer momento pelo e-mail{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Responderemos dentro do
        prazo previsto na LGPD.
      </p>
      <h2>Links externos</h2>
      <p>
        Nossos anúncios contêm links para páginas de empresas, bancas de concurso
        e instituições de ensino. Não somos responsáveis pelo conteúdo nem pelas
        práticas de privacidade desses sites de terceiros.
      </p>
    </div>
  );
}
