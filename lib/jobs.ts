// Vagas publicadas no site. Para publicar uma vaga nova, adicione um item
// nesta lista (copie um existente e troque os dados) e faça commit —
// a Vercel publica automaticamente. Prazos conferidos em 29–30/12/2026.
import { SITE } from "./site";

export type Category =
  | "joao-pessoa"
  | "home-office"
  | "concursos"
  | "cursos"
  | "estagio";

export const CATEGORIES: Record<Category, { label: string; intro: string }> = {
  "joao-pessoa": {
    label: "João Pessoa/PB",
    intro:
      "Vagas presenciais em João Pessoa e região metropolitana, divulgadas por empresas parceiras da Vagas Abertas PB. Cada anúncio traz o contato direto da empresa para envio do currículo, sem intermediários e sem cobrança de qualquer taxa do candidato.",
  },
  "home-office": {
    label: "Home Office",
    intro:
      "Vagas 100% remotas de empresas de todo o Brasil, conferidas na página oficial de candidatura antes da publicação. Verifique o prazo de inscrições de cada vaga e candidate-se somente pelo link oficial indicado no anúncio.",
  },
  concursos: {
    label: "Concursos",
    intro:
      "Concursos públicos e processos seletivos com inscrições abertas, com número de vagas, remuneração e prazo conferidos na fonte oficial. Leia sempre o edital completo antes de se inscrever e nunca pague taxa fora dos canais oficiais do órgão.",
  },
  cursos: {
    label: "Cursos Gratuitos",
    intro:
      "Cursos gratuitos online com certificado, de instituições públicas reconhecidas, para qualificação profissional sem custo. Confira carga horária, pré-requisitos e prazo de matrícula na página oficial de cada curso.",
  },
  estagio: {
    label: "Estágio",
    intro:
      "Vagas de estágio e jovem aprendiz para quem está começando no mercado de trabalho, com candidatura pelo link oficial da empresa. Estágio não é emprego CLT: confira bolsa, carga horária e requisitos de matrícula no anúncio oficial.",
  },
};

export interface Job {
  slug: string;
  title: string;
  company: string;
  city: string;
  state: string;
  category: Category;
  /** Função/área para o filtro, ex.: "Vendas", "Administrativo". */
  role: string;
  contract: string;
  salary?: string;
  /** Prazo final ISO (AAAA-MM-DD). Sem prazo confirmado, deixe vazio. */
  deadline?: string;
  description: string;
  applyUrl?: string;
  applyLabel: string;
  publishedAt: string;
  lat: number;
  lng: number;
  remote?: boolean;
}

const JP = { city: "João Pessoa", state: "PB", lat: -7.1195, lng: -34.845 };
const REMOTO = { city: "Remoto (Brasil)", state: "BR", lat: -14.235, lng: -51.9253 };

export const JOBS: Job[] = [
  // ---------- Clientes ativos — João Pessoa/PB ----------
  {
    slug: "camareira-pousada-seducao",
    title: "Camareira",
    company: "Pousada Sedução",
    ...JP,
    category: "joao-pessoa",
    role: "Hotelaria",
    contract: "Escala 12x36",
    salary: "Salário compatível",
    description:
      "Vaga de Camareira na Pousada Sedução, no Bairro dos Ipês, em João Pessoa/PB. Atividades de arrumação de quartos, limpeza das áreas comuns e troca de enxoval. A empresa oferece salário compatível com a função, plano odontológico e refeição no local, em escala 12x36. Envie currículo com foto pelo WhatsApp ou e-mail da empresa, ou entregue pessoalmente na Rua Sérgio Gomes Vieira, 171, Bairro dos Ipês. Contatos: https://wa.me/5583989021326 e pousadaseducaojp@hotmail.com.",
    applyUrl: "https://wa.me/5583989021326",
    applyLabel: "Enviar currículo",
    publishedAt: "2026-12-30",
  },
  {
    slug: "vendedor-externo-cartao-de-todos",
    title: "Vendedor Externo",
    company: "Cartão de TODOS",
    ...JP,
    category: "joao-pessoa",
    role: "Vendas",
    contract: "A combinar",
    description:
      "Vaga de Vendedor Externo do Cartão de TODOS em João Pessoa/PB, para prospecção e venda de planos de benefícios de saúde. Perfil comunicativo, com facilidade para abordar clientes e trabalhar com metas. Envie seu currículo pelo WhatsApp da empresa: https://wa.me/5583996490659.",
    applyUrl: "https://wa.me/5583996490659",
    applyLabel: "Enviar currículo",
    publishedAt: "2026-12-30",
  },
  {
    slug: "terapeuta-tantrica-elevare-spa",
    title: "Terapeuta Tântrica",
    company: "Elevare Spa",
    ...JP,
    category: "joao-pessoa",
    role: "Saúde e bem-estar",
    contract: "A combinar",
    description:
      "Vaga de Terapeuta Tântrica no Elevare Spa, em João Pessoa/PB. Atendimento terapêutico em ambiente profissional, com agenda organizada pela casa. Envie seu currículo pelo WhatsApp: https://wa.me/5583993343152.",
    applyUrl: "https://wa.me/5583993343152",
    applyLabel: "Enviar currículo",
    publishedAt: "2026-12-30",
  },
  {
    slug: "operador-de-limpeza-helppy",
    title: "Operador de Limpeza",
    company: "Helppy",
    ...JP,
    category: "joao-pessoa",
    role: "Serviços gerais",
    contract: "A combinar",
    description:
      "Vaga de Operador de Limpeza da Helppy em João Pessoa/PB, para limpeza e conservação de ambientes em clientes da empresa. Envie seu currículo para o e-mail atendimento@helppybrasil.com informando a vaga no assunto.",
    applyUrl: "mailto:atendimento@helppybrasil.com?subject=Operador%20de%20Limpeza",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2026-12-30",
  },
  {
    slug: "manicure-pedicure-alonguista-unhas-cariocas",
    title: "Manicure/Pedicure e Alonguista",
    company: "Unhas Cariocas (Shopping Manaíra)",
    ...JP,
    category: "joao-pessoa",
    role: "Beleza",
    contract: "A combinar",
    description:
      "Vagas de Manicure/Pedicure e de Alonguista na Unhas Cariocas do Shopping Manaíra, em João Pessoa/PB. Atendimento ao público em esmalteria de shopping, com fluxo constante de clientes. Envie seu currículo pelo WhatsApp: https://wa.me/5583999693173.",
    applyUrl: "https://wa.me/5583999693173",
    applyLabel: "Enviar currículo",
    publishedAt: "2026-12-30",
  },
  {
    slug: "vendedor-consorcio-telemarketing-domus",
    title: "Vendedor de Consórcio (4 vagas) e Telemarketing (11 vagas)",
    company: "Domus Unidade da Torre",
    ...JP,
    category: "joao-pessoa",
    role: "Vendas",
    contract: "A combinar",
    description:
      "A Domus Unidade da Torre, em João Pessoa/PB, está com 4 vagas de Vendedor de Consórcio e 11 vagas de Telemarketing. Funções comerciais com contato direto com clientes e trabalho com metas. Envie seu currículo pelo WhatsApp: https://wa.me/5583993811124.",
    applyUrl: "https://wa.me/5583993811124",
    applyLabel: "Enviar currículo",
    publishedAt: "2026-12-30",
  },
  {
    slug: "representante-comercial-vb-vagas",
    title: "Representante Comercial",
    company: "VB Vagas",
    ...JP,
    category: "joao-pessoa",
    role: "Vendas",
    contract: "A combinar",
    description:
      "Vaga de Representante Comercial divulgada pela VB Vagas em João Pessoa/PB. A candidatura é feita pela plataforma oficial da vaga, onde estão os requisitos completos: https://jobs.quickin.io/vanessabrilhante/jobs/6b2146fd5364a40013530979.",
    applyUrl: "https://jobs.quickin.io/vanessabrilhante/jobs/6b2146fd5364a40013530979",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "ramen-chef-izakaya-steward-bartender-yoko",
    title: "Ramen Chef, Izakaya, Steward e Bartender",
    company: "Yoko Ramen (Manaíra)",
    ...JP,
    category: "joao-pessoa",
    role: "Gastronomia",
    contract: "A combinar",
    description:
      "O Yoko Ramen, em Manaíra, João Pessoa/PB, contrata Ramen Chef, profissional de Izakaya, Steward e Bartender. Restaurante japonês com operação noturna e equipe de cozinha e bar. Envie seu currículo pelo WhatsApp https://wa.me/5583991246298 ou pelo e-mail yokoramenjp@gmail.com informando a função pretendida.",
    applyUrl: "https://wa.me/5583991246298",
    applyLabel: "Enviar currículo",
    publishedAt: "2026-12-30",
  },
  {
    slug: "cozinha-asg-garcom-bairro-dos-estados",
    title: "Auxiliar de Cozinha, Chefe de Cozinha, ASG e Garçom",
    company: "Bairro dos Estados",
    ...JP,
    category: "joao-pessoa",
    role: "Gastronomia",
    contract: "A combinar",
    description:
      "Vagas de Auxiliar de Cozinha, Chefe de Cozinha, ASG (auxiliar de serviços gerais) e Garçom no Bairro dos Estados, em João Pessoa/PB. Envie seu currículo pelo WhatsApp informando a função pretendida: https://wa.me/5583998947502.",
    applyUrl: "https://wa.me/5583998947502",
    applyLabel: "Enviar currículo",
    publishedAt: "2026-12-30",
  },
  {
    slug: "consultor-de-vendas-mr-claro-empresas",
    title: "Consultor de Vendas",
    company: "MR Agente Corporativo | Claro Empresas",
    ...JP,
    category: "joao-pessoa",
    role: "Vendas",
    contract: "A combinar",
    description:
      "Vaga de Consultor de Vendas da MR Agente Corporativo, parceira Claro Empresas, em João Pessoa/PB. Vendas corporativas de telefonia e serviços para empresas. A próxima divulgação oficial da vaga está programada para 04/01/2027; acompanhe pelo canal da Vagas Abertas PB para receber o contato de envio do currículo assim que abrir.",
    applyUrl: SITE.channelUrl,
    applyLabel: "Acompanhar no canal",
    publishedAt: "2026-12-30",
  },
  {
    slug: "vendedora-social-selling",
    title: "Vendedora",
    company: "Social Selling",
    ...JP,
    category: "joao-pessoa",
    role: "Vendas",
    contract: "A combinar",
    description:
      "Vaga de Vendedora da Social Selling em João Pessoa/PB, com vendas por canais digitais e atendimento ao cliente. Envie seu currículo pelo WhatsApp: https://wa.me/5583982115484.",
    applyUrl: "https://wa.me/5583982115484",
    applyLabel: "Enviar currículo",
    publishedAt: "2026-12-30",
  },
  {
    slug: "padaria-eldorado-premium",
    title: "Vagas na Padaria Eldorado Premium",
    company: "Padaria Eldorado Premium",
    ...JP,
    category: "joao-pessoa",
    role: "Gastronomia",
    contract: "A combinar",
    description:
      "A Padaria Eldorado Premium, em João Pessoa/PB, está contratando para sua equipe. Envie seu currículo pelo WhatsApp https://wa.me/5583991720617 ou pelo e-mail vagasalfapb@gmail.com.",
    applyUrl: "https://wa.me/5583991720617",
    applyLabel: "Enviar currículo",
    publishedAt: "2026-12-30",
  },

  // ---------- Home office verificadas ----------
  {
    slug: "especialista-monetizacao-digital-grupo-rbs",
    title: "Especialista em Monetização Digital",
    company: "Grupo RBS",
    ...REMOTO,
    category: "home-office",
    role: "Marketing digital",
    contract: "CLT",
    deadline: "2027-02-01",
    remote: true,
    description:
      "Vaga remota de Especialista em Monetização Digital no Grupo RBS, em regime CLT. Inscrições até 01/02/2027 pela página oficial da vaga na Gupy, onde estão requisitos e benefícios completos.",
    applyUrl: "https://gruporbs.gupy.io/jobs/13042404",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "estagio-seo-avanti",
    title: "Estágio de SEO",
    company: "AVANTI",
    ...REMOTO,
    category: "estagio",
    role: "Marketing digital",
    contract: "Estágio",
    deadline: "2027-02-13",
    remote: true,
    description:
      "Estágio remoto de SEO na AVANTI, agência de e-commerce. Inscrições até 13/02/2027 pela página oficial da vaga na Gupy, com requisitos e bolsa detalhados no anúncio.",
    applyUrl: "https://avanti.gupy.io/jobs/13037000",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "estagio-juridico-capemisa",
    title: "Estágio Jurídico – Capitalização",
    company: "CAPEMISA",
    ...REMOTO,
    category: "estagio",
    role: "Jurídico",
    contract: "Estágio",
    deadline: "2027-02-15",
    remote: true,
    description:
      "Estágio jurídico remoto na área de capitalização da CAPEMISA. Inscrições até 15/02/2027 pela página oficial da vaga na Gupy.",
    applyUrl: "https://capemisa.gupy.io/jobs/13031059?jobBoardSource=gupy_public_page",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "analista-estatistica-spread",
    title: "Analista em Estatística",
    company: "Spread Tecnologia",
    ...REMOTO,
    category: "home-office",
    role: "Dados",
    contract: "A combinar",
    deadline: "2027-02-14",
    remote: true,
    description:
      "Vaga remota de Analista em Estatística na Spread Tecnologia. Inscrições até 14/02/2027 pela página oficial da vaga na Gupy.",
    applyUrl: "https://spread.gupy.io/jobs/13042661",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "consultor-seguranca-vivo-vita",
    title: "Consultor de Segurança",
    company: "Vivo Vita",
    ...REMOTO,
    category: "home-office",
    role: "Comercial",
    contract: "A combinar",
    deadline: "2027-02-19",
    remote: true,
    description:
      "Vaga remota de Consultor de Segurança na Vivo Vita. Inscrições até 19/02/2027 pela página oficial da vaga na Gupy.",
    applyUrl: "https://vivovita.gupy.io/jobs/13059102",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "analista-administrativo-comercial-pcd-nube",
    title: "Analista Administrativo Comercial (PcD)",
    company: "Nube",
    ...REMOTO,
    category: "home-office",
    role: "Administrativo",
    contract: "CLT",
    deadline: "2027-03-11",
    remote: true,
    description:
      "Vaga remota CLT de Analista Administrativo Comercial exclusiva para pessoas com deficiência (PcD), divulgada pelo Nube. Inscrições até 11/03/2027 pela página oficial na Gupy.",
    applyUrl: "https://nubevagasefetivas.gupy.io/jobs/13018955",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "analista-ecommerce-pleno-bernoulli",
    title: "Analista E-commerce Pleno",
    company: "Bernoulli Educação",
    ...REMOTO,
    category: "home-office",
    role: "E-commerce",
    contract: "CLT",
    deadline: "2027-01-04",
    remote: true,
    description:
      "Vaga remota CLT de Analista E-commerce Pleno no Bernoulli Educação. Inscrições até 04/01/2027 pela página oficial da vaga na Gupy. Prazo curto: candidate-se o quanto antes.",
    applyUrl: "https://bernoullieducacao.gupy.io/jobs/12843425",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "jovem-aprendiz-faturamento-alper",
    title: "Jovem Aprendiz – Faturamento",
    company: "Alper Seguros",
    ...REMOTO,
    category: "estagio",
    role: "Administrativo",
    contract: "Jovem aprendiz",
    deadline: "2027-01-09",
    remote: true,
    description:
      "Vaga remota de Jovem Aprendiz na área de Faturamento da Alper Seguros. Inscrições até 09/01/2027 pela página oficial da vaga na Gupy.",
    applyUrl:
      "https://alpercarreiras.gupy.io/job/eyJqb2JJZCI6MTI5NTIyMTksInNvdXJjZSI6Imd1cHlfcG9ydGFsIn0=?jobBoardSource=gupy_portal",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "auxiliar-administrativo-faturamento-atlantica",
    title: "Auxiliar Administrativo (Faturamento) Temporário",
    company: "Atlantica Hospitality",
    ...REMOTO,
    category: "home-office",
    role: "Administrativo",
    contract: "Temporário",
    deadline: "2027-01-10",
    remote: true,
    description:
      "Vaga home office temporária de Auxiliar Administrativo de Faturamento na Atlantica Hospitality. Inscrições até 10/01/2027 pela página oficial da vaga na Gupy.",
    applyUrl: "https://vagasahi.gupy.io/jobs/12874107",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "assistente-ecommerce-bernoulli-multitude",
    title: "Assistente de E-commerce",
    company: "Bernoulli Educação / Multitude",
    ...REMOTO,
    category: "home-office",
    role: "E-commerce",
    contract: "CLT",
    deadline: "2027-01-11",
    remote: true,
    description:
      "Vaga remota CLT de Assistente de E-commerce do Bernoulli Educação, via Multitude. Inscrições até 11/01/2027 pela página oficial da vaga na Gupy.",
    applyUrl: "https://multitude.gupy.io/jobs/12881749",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "auxiliar-escritorio-pcd-eurofarma",
    title: "Auxiliar Escritório (PcD)",
    company: "Eurofarma / Momenta Farmacêutica",
    ...REMOTO,
    category: "home-office",
    role: "Administrativo",
    contract: "CLT",
    deadline: "2027-01-12",
    remote: true,
    description:
      "Vaga 100% remota de Auxiliar de Escritório exclusiva para pessoas com deficiência (PcD) na Eurofarma/Momenta Farmacêutica. Inscrições até 12/01/2027 pela página oficial da vaga na Gupy.",
    applyUrl:
      "https://comercialeurofarma.gupy.io/job/eyJqb2JJZCI6MTI5OTY4NjcsInNvdXJjZSI6Imd1cHlfcG9ydGFsIn0=?jobBoardSource=gupy_portal",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },
  {
    slug: "desenvolvedor-ia-rpa-junior-bip-brasil",
    title: "Pessoa Desenvolvedora de IA/RPA Júnior",
    company: "BIP Brasil",
    ...REMOTO,
    category: "home-office",
    role: "Tecnologia",
    contract: "Tempo integral",
    deadline: "2027-01-04",
    remote: true,
    description:
      "Vaga 100% remota de Pessoa Desenvolvedora de IA/RPA Júnior na BIP Brasil, tempo integral, também para PcD. Inscrições até 04/01/2027 pela página oficial da vaga na Gupy. Prazo curto: candidate-se o quanto antes.",
    applyUrl: "https://vemprabip.gupy.io/jobs/12844780",
    applyLabel: "Inscrição na vaga",
    publishedAt: "2026-12-30",
  },

  // ---------- Concursos/seleções verificadas ----------
  {
    slug: "concurso-prefeitura-sambaiba-ma",
    title: "Prefeitura de Sambaíba/MA — 97 vagas + 55 CR",
    company: "Prefeitura de Sambaíba",
    city: "Sambaíba",
    state: "MA",
    lat: -7.1378,
    lng: -45.3539,
    category: "concursos",
    role: "Concurso público",
    contract: "Estatutário",
    salary: "Até R$ 7.298,20",
    deadline: "2027-01-23",
    description:
      "Concurso da Prefeitura de Sambaíba/MA com 97 vagas imediatas e 55 de cadastro de reserva, salários de até R$ 7.298,20. Inscrições até 23/01/2027 pela página oficial da banca organizadora, onde está o edital completo.",
    applyUrl: "https://concursos.icap-to.com.br/informacoes/212/",
    applyLabel: "Inscrição do concurso",
    publishedAt: "2026-12-30",
  },
  {
    slug: "selecao-prefeitura-piracuruca-pi",
    title: "Prefeitura de Piracuruca/PI — 250 vagas Cuidador Escolar + CR",
    company: "Prefeitura de Piracuruca",
    city: "Piracuruca",
    state: "PI",
    lat: -3.9289,
    lng: -41.7114,
    category: "concursos",
    role: "Educação",
    contract: "Temporário",
    salary: "R$ 1.621,00",
    deadline: "2027-01-18",
    description:
      "Processo seletivo da Prefeitura de Piracuruca/PI com 250 vagas de Cuidador Escolar mais cadastro de reserva, remuneração de R$ 1.621,00. Inscrições até 18/01/2027 pela página oficial da FUNATEC.",
    applyUrl:
      "https://www.funatec.org.br/concursos/163/processo-seletivo-prefeitura-municipal-de-piracuruca-pi",
    applyLabel: "Inscrição do concurso",
    publishedAt: "2026-12-30",
  },
  {
    slug: "selecao-prefeitura-caraubas-rn",
    title: "Prefeitura de Caraúbas/RN — 82 vagas + 181 CR (Educação)",
    company: "Prefeitura de Caraúbas",
    city: "Caraúbas",
    state: "RN",
    lat: -5.7894,
    lng: -37.5569,
    category: "concursos",
    role: "Educação",
    contract: "Temporário",
    salary: "R$ 2.565,32",
    deadline: "2027-01-03",
    description:
      "Processo seletivo da Prefeitura de Caraúbas/RN com 82 vagas imediatas e 181 de cadastro de reserva na área da Educação, remuneração de R$ 2.565,32. Inscrições até 03/01/2027 pela página oficial da banca. Prazo curto.",
    applyUrl: "https://funvapi.com.br/index.php/2026/12/15/prefeitura-municipal-de-caraubas-rn/",
    applyLabel: "Inscrição do concurso",
    publishedAt: "2026-12-30",
  },
  {
    slug: "selecao-prefeitura-conceicao-do-caninde-pi",
    title: "Prefeitura de Conceição do Canindé/PI — 65 vagas + CR (Educação)",
    company: "Prefeitura de Conceição do Canindé",
    city: "Conceição do Canindé",
    state: "PI",
    lat: -7.8719,
    lng: -41.5972,
    category: "concursos",
    role: "Educação",
    contract: "Temporário",
    deadline: "2027-01-07",
    description:
      "Processo seletivo da Prefeitura de Conceição do Canindé/PI com 65 vagas mais cadastro de reserva na área da Educação. Inscrições até 07/01/2027 pela página oficial de inscrição do Instituto IBED.",
    applyUrl: "https://inscricao.institutoibed.org/recruitment/show/28",
    applyLabel: "Inscrição do concurso",
    publishedAt: "2026-12-30",
  },
  {
    slug: "selecao-prefeitura-santo-estevao-ba",
    title: "Prefeitura de Santo Estêvão/BA — 167 vagas + CR",
    company: "Prefeitura de Santo Estêvão",
    city: "Santo Estêvão",
    state: "BA",
    lat: -12.4319,
    lng: -39.2519,
    category: "concursos",
    role: "Educação, saúde e assistência social",
    contract: "Temporário",
    deadline: "2027-01-03",
    description:
      "Processo seletivo da Prefeitura de Santo Estêvão/BA com 167 vagas mais cadastro de reserva para Educação, Saúde e Assistência Social. Inscrições até 03/01/2027; detalhes e edital na página oficial da Prefeitura. Prazo curto.",
    applyUrl:
      "https://www.santoestevao.ba.gov.br/noticia/189/prefeitura-de-santo-estevao-abre-processo-seletivo-com-167-vagas-para-educacao-saude-e-assistencia-social",
    applyLabel: "Inscrição do concurso",
    publishedAt: "2026-12-30",
  },
  {
    slug: "concurso-prefeitura-quiterianopolis-ce",
    title: "Prefeitura de Quiterianópolis/CE — 90 vagas + CR",
    company: "Prefeitura de Quiterianópolis",
    city: "Quiterianópolis",
    state: "CE",
    lat: -5.8386,
    lng: -40.7003,
    category: "concursos",
    role: "Concurso público",
    contract: "Estatutário",
    salary: "Até R$ 6.152,15",
    deadline: "2027-01-10",
    description:
      "Concurso da Prefeitura de Quiterianópolis/CE com 90 vagas mais cadastro de reserva, salários de até R$ 6.152,15 e prova prevista para 21/02/2027. Inscrições até 10/01/2027. Consulte o edital oficial da Prefeitura para cargos, requisitos e o link de inscrição.",
    applyLabel: "Inscrição do concurso",
    publishedAt: "2026-12-30",
  },
  {
    slug: "selecao-prefeitura-altinho-pe",
    title: "Prefeitura de Altinho/PE — 50 vagas Cuidador Escolar",
    company: "Prefeitura de Altinho",
    city: "Altinho",
    state: "PE",
    lat: -8.4906,
    lng: -36.0589,
    category: "concursos",
    role: "Educação",
    contract: "Temporário",
    salary: "R$ 1.621,00",
    deadline: "2027-01-08",
    description:
      "Seleção pública da Prefeitura de Altinho/PE para contratação temporária de 50 Cuidadores Escolares (profissional de apoio) para as instituições educacionais municipais, remuneração de R$ 1.621,00. Inscrições até 08/01/2027; edital na página oficial da Prefeitura.",
    applyUrl:
      "https://altinho.pe.gov.br/v1/edital-de-selecao-publica-para-contratacao-temporaria-de-cuidador-escolar-profissional-de-apoio-para-as-instituicoes-educacionais-publicas-municipais-de-altinho-pe/",
    applyLabel: "Inscrição do concurso",
    publishedAt: "2026-12-30",
  },

  // ---------- Cursos gratuitos ----------
  {
    slug: "curso-comunicacao-assertiva-evg-enap",
    title: "Comunicação Assertiva: Oratória, Retórica e Técnicas de Apresentação",
    company: "EV.G / ENAP",
    ...REMOTO,
    category: "cursos",
    role: "Comunicação",
    contract: "Gratuito, 50h online",
    remote: true,
    description:
      "Curso gratuito online de 50 horas com certificado na Escola Virtual de Governo (EV.G/ENAP): Comunicação Assertiva — Oratória, Retórica e Técnicas de Apresentação. Aberto a todo cidadão, sem pré-requisitos. Inscrições abertas, sem prazo final informado na fonte oficial.",
    applyUrl:
      "https://www.escolavirtual.gov.br/cursos/comunicacao-assertiva-oratoria-retorica-e-tecnicas-de-apresentacao",
    applyLabel: "Inscrição no curso",
    publishedAt: "2026-12-30",
  },
  {
    slug: "curso-excel-ifmg",
    title: "Matemática Financeira e Administração Financeira no Excel",
    company: "IFMG Campus Ribeirão das Neves",
    ...REMOTO,
    category: "cursos",
    role: "Informática",
    contract: "Gratuito, 30h EAD",
    deadline: "2026-12-31",
    remote: true,
    description:
      "Curso gratuito EAD de 30 horas com certificado do IFMG Campus Ribeirão das Neves: Matemática Financeira e Administração Financeira no Excel, aberto à comunidade externa a partir de 14 anos. Inscrições até 31/12/2026 pela página oficial do IFMG. Último dia.",
    applyUrl:
      "https://www.ifmg.edu.br/ribeiraodasneves/ifmg-campus-ribeirao-das-neves-abre-inscricoes-para-curso-gratuito-de-matematica-financeira-e-administracao-financeira-no-excel",
    applyLabel: "Inscrição no curso",
    publishedAt: "2026-12-30",
  },
  {
    slug: "residencia-medica-pianco-pb-2027",
    title: "Residência Médica em Piancó/PB — 15 vagas em 4 especialidades",
    company: "Secretaria Municipal de Saúde de Piancó",
    city: "Piancó",
    state: "PB",
    lat: -7.19,
    lng: -37.93,
    category: "concursos",
    role: "Saúde",
    contract: "Residência médica",
    salary: "Bolsa de R$ 4.106,90",
    deadline: "2027-01-08",
    description:
      "A Secretaria Municipal de Saúde de Piancó/PB abriu o Processo Seletivo da Residência Médica 2027 (Edital nº 02/2026), com 15 vagas de acesso direto: Psiquiatria (5 vagas, 3 anos), Medicina de Família e Comunidade (5 vagas, 2 anos), Radiologia e Diagnóstico por Imagem (3 vagas, 3 anos) e Ginecologia e Obstetrícia (2 vagas, 3 anos). Podem se inscrever médicos formados e acadêmicos do último semestre de Medicina com colação de grau até 28/02/2027. A bolsa mensal dos quatro programas é de R$ 4.106,90; em Medicina de Família e Comunidade, bolsa e complementação municipal (incluindo alimentação e moradia) totalizam até R$ 10.000,00 mensais, conforme regulamentação municipal e disponibilidade orçamentária. Inscrições até 08/01/2027, exclusivamente pelo formulário eletrônico oficial: http://form.repsys.com.br/inscricao/residencia-medica-edital-022026-pianco/ — taxa de R$ 400,00 para uma especialidade, com acréscimo de R$ 200,00 por especialidade adicional, paga por transferência ou PIX conforme o edital, com comprovante enviado pelo formulário até 08/01/2027. A prova objetiva (100 questões) será em 24/01/2027, das 8h às 12h, na Escola Municipal Luciano Freire de Farias, em Piancó/PB, seguida de análise curricular. Fonte oficial: Prefeitura de Piancó https://pianco.pb.gov.br/acesso-a-informacao/concurso_publico/p16_sectionid/418 e edital completo https://pianco.pb.gov.br/images/arquivos/documentos/1797947909.pdf — leia o edital inteiro antes de se inscrever e pague a taxa somente pelos dados oficiais que constam nele.",
    applyUrl:
      "http://form.repsys.com.br/inscricao/residencia-medica-edital-022026-pianco/",
    applyLabel: "Inscrição do concurso",
    publishedAt: "2027-01-01",
  },
];

export function formatDeadline(iso?: string): string {
  if (!iso) return "Inscrições abertas";
  const [y, m, d] = iso.split("-");
  return `Inscrições até ${d}/${m}/${y}`;
}

export function isOpen(job: Job, today = new Date()): boolean {
  if (!job.deadline) return true;
  const end = new Date(job.deadline + "T23:59:59-03:00");
  return end.getTime() >= today.getTime();
}

export function getJob(slug: string): Job | undefined {
  return JOBS.find((j) => j.slug === slug);
}

export function jobsByCategory(category: Category): Job[] {
  if (category === "estagio")
    return JOBS.filter((j) => j.category === "estagio");
  return JOBS.filter((j) => j.category === category);
}
