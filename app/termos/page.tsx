import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Termos de Uso" };

export default function TermosPage() {
  return (
    <div className="text-page">
      <h1>Termos de Uso</h1>
      <p>
        Ao acessar o site {SITE.domain}, operado pela {SITE.name} ({SITE.business}),
        você concorda com estes Termos de Uso. Se não concordar, não utilize o
        site.
      </p>
      <h2>Natureza do serviço</h2>
      <p>
        A {SITE.name} é um veículo de divulgação de vagas de emprego, concursos,
        cursos e conteúdo de carreira. Não somos agência de empregos, não
        participamos dos processos seletivos e não garantimos contratação. As
        informações das vagas são fornecidas pelas empresas anunciantes e
        conferidas quanto a prazo e fonte antes da publicação, mas podem mudar sem
        aviso.
      </p>
      <h2>Responsabilidade do candidato</h2>
      <p>
        O candidato deve verificar os dados da vaga na fonte oficial antes de
        enviar documentos. Nunca pague taxa, curso, kit ou qualquer valor para se
        candidatar: empresas legítimas não cobram do candidato. Desconfie de
        promessas exageradas e confirme a identidade da empresa.
      </p>
      <h2>Responsabilidade do anunciante</h2>
      <p>
        Empresas anunciantes são responsáveis pela veracidade das vagas, pelo
        atendimento aos candidatos e pelo cumprimento da legislação trabalhista e
        de proteção de dados. Reservamo-nos o direito de recusar ou remover
        anúncios que violem a lei ou estes termos.
      </p>
      <h2>Propriedade intelectual</h2>
      <p>
        Textos, marca e identidade visual deste site pertencem à {SITE.name}.
        É proibida a reprodução comercial sem autorização. Marcas de empresas
        citadas pertencem aos seus respectivos donos.
      </p>
      <h2>Alterações</h2>
      <p>
        Estes termos podem ser atualizados a qualquer momento, valendo a versão
        publicada nesta página. Dúvidas:{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </div>
  );
}
