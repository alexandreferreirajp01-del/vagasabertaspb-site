// Vagas publicadas no site. Para publicar uma vaga nova, adicione um item
// nesta lista (copie um existente e troque os dados) e faça commit —
// a Vercel publica automaticamente. Prazos conferidos em 01/01/2027.
import { SITE } from "./site";

export type Category =
  | "joao-pessoa"
  | "home-office"
  | "concursos"
  | "cursos"
  | "estagio"
  | "nordeste";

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
  nordeste: {
    label: "Nordeste",
    intro:
      "Vagas presenciais em outras cidades do Nordeste (RN, PE, PI e região), divulgadas a pedido de empresas e consultorias de recrutamento. Confira a cidade de cada vaga antes de se candidatar e envie o currículo somente pelo contato indicado no anúncio, sem cobrança de qualquer taxa do candidato.",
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
  // ---------- Vagas enviadas por Alexandre em 01/01/2027 (só site) ----------
  {
    slug: "entregador-tecnico-geely-redencao-natal",
    title: "Entregador Técnico",
    company: "Geely Redenção",
    city: "Natal", state: "RN", lat: -5.7945, lng: -35.211,
    category: "nordeste",
    role: "Automotivo",
    contract: "Escala 5x2 (folga aos domingos)",
    salary: "Salário comercial + premiação + VA + VT",
    description: "Vaga de Entregador Técnico na Geely Redenção, em Natal/RN. Requisitos: ensino médio completo, experiência com atendimento ao cliente, conhecimento do Pacote Office e CNH B. Habilidades: atenção, gestão de tempo, detalhismo, foco no cliente e visão sistêmica. Atividades: realizar a entrega técnica dos veículos, garantindo que os clientes recebam todas as explicações sobre o veículo, acessórios instalados, manual de garantia e documentos. Jornada em escala 5x2, com folga aos domingos. Benefícios: salário comercial, premiação, vale-alimentação e vale-transporte. Envie seu currículo com o título da vaga para recrutamento@redencao.com.br.",
    applyUrl: "mailto:recrutamento@redencao.com.br?subject=Entregador%20T%C3%A9cnico",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
  {
    slug: "auxiliar-de-estoque-redencao-natal",
    title: "Auxiliar de Estoque",
    company: "Redenção",
    city: "Natal", state: "RN", lat: -5.7945, lng: -35.211,
    category: "nordeste",
    role: "Logística",
    contract: "Escala 5x2 (folga aos domingos)",
    salary: "Salário comercial + bonificação + VA + VT",
    description: "Vaga de Auxiliar de Estoque na Redenção, em Natal/RN. Requisitos: ensino médio completo, conhecimento do Pacote Office e experiência na função como diferencial. Competências: proatividade, atenção, trabalho em equipe e comprometimento. Atividades: receber, armazenar e disponibilizar as peças com agilidade, manter o estoque organizado e o sistema atualizado com a quantidade correta de itens físicos. Jornada em escala 5x2, com folga aos domingos. Benefícios: salário comercial, bonificação, vale-alimentação e vale-transporte. Envie seu currículo com o título da vaga para recrutamento@redencao.com.br.",
    applyUrl: "mailto:recrutamento@redencao.com.br?subject=Auxiliar%20de%20Estoque",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
  {
    slug: "estagio-pedagogia-ats-camaragibe",
    title: "Estágio em Pedagogia",
    company: "ATS — American Trilingual School",
    city: "Camaragibe (Aldeia)", state: "PE", lat: -7.95, lng: -35.0,
    category: "estagio",
    role: "Educação",
    contract: "Estágio presencial (manhã ou tarde)",
    description: "Estágio em Pedagogia na ATS (American Trilingual School), em Aldeia, Camaragibe/PE, apoiando a rotina dentro de sala de aula. Atividades: auxiliar na rotina infantil, acompanhar o professor regente, gestão do espaço, condução de dinâmicas em sala de aula, organização de materiais e apoio na rotina das salas. Requisitos: estar regularmente matriculado em curso superior de Pedagogia e ter disponibilidade para estágio presencial nos turnos da manhã ou tarde. Envie seu currículo com o título da vaga para selecao@atsaldeia.com.",
    applyUrl: "mailto:selecao@atsaldeia.com?subject=Est%C3%A1gio%20em%20Pedagogia",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
  {
    slug: "estagio-medicina-veterinaria-ats-camaragibe",
    title: "Estágio em Medicina Veterinária",
    company: "ATS — American Trilingual School",
    city: "Camaragibe (Aldeia)", state: "PE", lat: -7.95, lng: -35.0,
    category: "estagio",
    role: "Saúde animal",
    contract: "Estágio presencial (manhã ou tarde)",
    description: "Estágio em Medicina Veterinária na ATS (American Trilingual School), em Aldeia, Camaragibe/PE, para atuar no setor Mini Zoo, apoiando a rotina dos animais e mascotes. Atividades: auxiliar nos cuidados com a mascote Ivy, apresentação dos animais para os alunos, manejo alimentar, fiscalização dos recintos e do bem-estar dos animais e atividades de enriquecimento ambiental conforme cada espécie. Requisitos: estar regularmente matriculado em curso superior de Medicina Veterinária e ter disponibilidade para estágio presencial nos turnos da manhã ou tarde. Envie seu currículo com o título da vaga para selecao@atsaldeia.com.",
    applyUrl: "mailto:selecao@atsaldeia.com?subject=Est%C3%A1gio%20em%20Medicina%20Veterin%C3%A1ria",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
  {
    slug: "estagio-administrativo-ats-camaragibe",
    title: "Estágio Administrativo",
    company: "ATS — American Trilingual School",
    city: "Camaragibe (Aldeia)", state: "PE", lat: -7.95, lng: -35.0,
    category: "estagio",
    role: "Administrativo",
    contract: "Estágio presencial (manhã ou tarde)",
    description: "Estágio Administrativo na ATS (American Trilingual School), em Aldeia, Camaragibe/PE, apoiando a rotina da escola. Atividades: recepção de famílias, alunos e fornecedores, apoio em reuniões e eventos, organização de documentos e alimentação e atualização de planilhas de sistemas internos. Requisitos: estar regularmente matriculado em curso superior de Administração, Recursos Humanos ou Psicologia e ter disponibilidade para estágio presencial nos turnos da manhã ou tarde. Envie seu currículo com o título da vaga para selecao@atsaldeia.com.",
    applyUrl: "mailto:selecao@atsaldeia.com?subject=Est%C3%A1gio%20Administrativo",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
  {
    slug: "estagio-cozinha-ats-camaragibe",
    title: "Estágio em Cozinha",
    company: "ATS — American Trilingual School",
    city: "Camaragibe (Aldeia)", state: "PE", lat: -7.95, lng: -35.0,
    category: "estagio",
    role: "Alimentação",
    contract: "Estágio presencial (manhã ou tarde)",
    description: "Estágio em Cozinha na ATS (American Trilingual School), em Aldeia, Camaragibe/PE, apoiando os processos de alimentação da escola. Atividades: auxiliar na cozinha e na copa, acompanhar o nutricionista na gestão dos alimentos, apoiar na separação, armazenamento e conservação dos alimentos e cumprir normas de higiene alimentar. Requisitos: estar regularmente matriculado em curso superior de Gastronomia ou Nutrição e ter disponibilidade para estágio presencial nos turnos da manhã ou tarde. Envie seu currículo com o título da vaga para selecao@atsaldeia.com.",
    applyUrl: "mailto:selecao@atsaldeia.com?subject=Est%C3%A1gio%20em%20Cozinha",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
  {
    slug: "coordenador-de-operacoes-grupo-jb-teresina",
    title: "Coordenador de Operações II",
    company: "Grupo JB Transporte e Logística",
    city: "Teresina", state: "PI", lat: -5.0892, lng: -42.8016,
    category: "nordeste",
    role: "Logística",
    contract: "PJ",
    description: "Vaga de Coordenador de Operações II no Grupo JB Transporte e Logística, na Avenida Prefeito Wall Ferraz, 4951, Esplanada, Teresina/PI. Modalidade de contratação PJ, com 12 notas fiscais ao ano, gestão estratégica de operações logísticas e atuação em uma empresa em expansão. Inscreva-se pelo link oficial da vaga.",
    applyUrl: "https://grupojbtransporte.vagas.solides.com.br/vaga/971967",
    applyLabel: "Inscrever-se na vaga",
    publishedAt: "2027-01-01",
  },
  {
    slug: "atendente-lagoa-nova-natal",
    title: "Atendente",
    company: "Empresa de alimentação (recrutamento via Natal RH Consultoria)",
    city: "Natal", state: "RN", lat: -5.7945, lng: -35.211,
    category: "nordeste",
    role: "Alimentação",
    contract: "CLT, 42h semanais",
    salary: "Salário comercial",
    description: "Vaga de Atendente em Lagoa Nova, Natal/RN (empresa não nomeada na arte; recrutamento pelo e-mail da consultoria). Requisitos: ensino médio completo, boa comunicação verbal, simpatia e trabalho em equipe; vivência em atendimento ao cliente, lanchonetes, bares ou restaurantes é diferencial; disponibilidade para horários flexíveis em escala, incluindo finais de semana e feriados; facilidade com informática, sistemas de pedidos e redes sociais; agilidade em horários de pico. Atividades: registrar pedidos, conferir notas fiscais e itens antes de lacrar a embalagem, organizar rotas e despachar pedidos com entregadores, processar pagamentos e fechamento de caixa e tratar reclamações e cancelamentos. Contrato CLT, 42h semanais, salário comercial, vale-transporte/ajuda de custo, alimentação na empresa e plano odontológico. Envie seu currículo com o título ATENDENTE para natalrhconsultoria@gmail.com.",
    applyUrl: "mailto:natalrhconsultoria@gmail.com?subject=ATENDENTE",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
  {
    slug: "atendente-realeza-do-careca-joao-pessoa",
    title: "Atendente",
    company: "Realeza do Careca",
    city: "João Pessoa", state: "PB", lat: -7.1195, lng: -34.845,
    category: "joao-pessoa",
    role: "Alimentação",
    contract: "15h30 às 01h00",
    description: "Vaga de Atendente na Realeza do Careca, no bairro Jaguaribe, em João Pessoa/PB. Horário: 15h30 às 01h00. Vaga preferencialmente para homens, conforme o anúncio. Envie seu currículo para realezacareca@gmail.com.",
    applyUrl: "mailto:realezacareca@gmail.com?subject=Atendente",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
  {
    slug: "vagas-marfim-joao-pessoa",
    title: "Ajudante de Motorista, Motorista de Caminhão (Cat. D), Ajudante de Logística/Interno, Assistente Adm/Financeiro e Assistente de Faturamento",
    company: "Marfim",
    city: "João Pessoa", state: "PB", lat: -7.1195, lng: -34.845,
    category: "joao-pessoa",
    role: "Logística e Administrativo",
    contract: "A combinar",
    description: "Vagas na Marfim, unidade Paraíba, no Bairro das Indústrias, em João Pessoa/PB: Ajudante de Motorista (disponível para viagens); Motorista de Caminhão categoria D (disponível para viagens); Ajudante de Logística/Interno (disponível no horário de 12h00 às 22h00); Assistente Administrativo/Financeiro; e Assistente de Faturamento. Candidate-se pelo WhatsApp (81) 99952-0016 informando a vaga de interesse.",
    applyUrl: "https://wa.me/5581999520016",
    applyLabel: "Enviar currículo",
    publishedAt: "2027-01-01",
  },
  {
    slug: "faturista-menor-preco",
    title: "Faturista",
    company: "Menor Preço",
    city: "Cidade não informada na arte (DDD 83)", state: "PB", lat: -7.24, lng: -36.78,
    category: "joao-pessoa",
    role: "Administrativo",
    contract: "A combinar",
    description: "Vaga de Faturista no grupo Menor Preço (a arte não informa a cidade; contato com DDD 83/PB). Responsabilidades: pré-lançamento e recebimento de notas fiscais, análise de quantidade e preço das mercadorias, conferência de status, forma e tributação do faturamento, retorno de divergências para correção, liberação e autorização de notas e correção/devolução de produtos. Requisitos: ensino médio completo (desejável técnico ou superior em Administração ou Ciências Contábeis), experiência em faturamento, fiscal ou administrativo, conhecimento em emissão e conferência de notas fiscais, noções de legislação fiscal e tributária, CFOP, NCM e CST, informática básica e Excel; desejável experiência com ERP, preferencialmente Consinco. Envie seu currículo para o RH pelo WhatsApp (83) 99182-3962 ou cadastre-se em menorpreco.vagas.solides.com.br.",
    applyUrl: "https://menorpreco.vagas.solides.com.br",
    applyLabel: "Cadastrar currículo",
    publishedAt: "2027-01-01",
  },
  {
    slug: "jovem-aprendiz-marketing-sistema-correio",
    title: "Jovem Aprendiz — Marketing e Mídias Sociais",
    company: "Sistema Correio",
    city: "João Pessoa", state: "PB", lat: -7.1195, lng: -34.845,
    category: "estagio",
    role: "Marketing",
    contract: "Jovem aprendiz, 6h30 às 12h30",
    salary: "Salário mínimo proporcional",
    description: "Vaga de Jovem Aprendiz no setor de Marketing e Mídias Sociais do Sistema Correio, em João Pessoa/PB. Horário: 6h30 às 12h30. Benefícios: salário mínimo proporcional, direito a plano de saúde, passagem e plano odontológico com condições especiais. Requisitos: ter até 22 anos e 7 meses, nunca ter tido a carteira assinada e preferência por estudantes de cursos de comunicação. Envie seu currículo para matheus@sistemacorreio.com.br.",
    applyUrl: "mailto:matheus@sistemacorreio.com.br?subject=Jovem%20Aprendiz%20-%20Marketing%20e%20M%C3%ADdias%20Sociais",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
  {
    slug: "controlador-de-programacao-jr-rede-paraiba",
    title: "Controlador de Programação Jr",
    company: "Rede Paraíba de Comunicação",
    city: "João Pessoa", state: "PB", lat: -7.1195, lng: -34.845,
    category: "joao-pessoa",
    role: "Comunicação",
    contract: "Regime de escala",
    deadline: "2027-01-07",
    description: "Vaga de Controlador de Programação Jr na Rede Paraíba de Comunicação, em João Pessoa/PB. Requisitos: ensino médio completo, conhecimento do Pacote Office, conhecimento em operação de sistemas de exibição e automação de grade de programação, experiência anterior na função e disponibilidade para atuar em regime de escala. Atividades: operar a mesa de exibição da programação, elaborar roteiros comerciais para exibição na TV, gravar materiais promocionais e acompanhar a otimização do fluxo de exibição. Inscrições até 07/01/2027 pelo link bit.ly/inscricaoRedePB.",
    applyUrl: "https://bit.ly/inscricaoRedePB",
    applyLabel: "Inscrever-se na vaga",
    publishedAt: "2027-01-01",
  },
  {
    slug: "mecanico-jr-brastex-santa-rita",
    title: "Mecânico Jr. — 02 vagas",
    company: "Brastex",
    city: "Santa Rita", state: "PB", lat: -7.1136, lng: -34.977,
    category: "joao-pessoa",
    role: "Indústria",
    contract: "Recrutamento interno",
    deadline: "2027-01-07",
    description: "02 vagas de Mecânico Jr. na Brastex, em Santa Rita/PB (recrutamento interno, vaga inclusiva à pessoa com deficiência). Requisitos: ensino médio completo, curso em Mecânica e disponibilidade de horário. Atribuições: atuar nos serviços de manutenção corretiva e preventiva em máquinas e dispositivos industriais no setor de manutenção industrial, em montagens e ajustes nos componentes mecânicos. Benefícios: transporte fretado, alimentação no local, plano de saúde e plano odontológico. Inscrições até 07/01/2027: deixe seu currículo no RH ou envie para oportunidades.brastex@gso.com.br com o assunto Mecânico Jr. A arte também traz um WhatsApp do RH impresso como 83 91128871 (número aparentemente incompleto na arte).",
    applyUrl: "mailto:oportunidades.brastex@gso.com.br?subject=Mec%C3%A2nico%20Jr.",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
  {
    slug: "assistente-de-dp-nordil-bayeux",
    title: "Assistente de DP",
    company: "Nordil Paraíba",
    city: "Bayeux", state: "PB", lat: -7.125, lng: -34.933,
    category: "joao-pessoa",
    role: "Recursos Humanos",
    contract: "A combinar",
    description: "Vaga de Assistente de Departamento Pessoal na Nordil Paraíba, em Bayeux/PB. Responsabilidades: rotinas de admissão, demissão, férias, rescisões, afastamentos e controle de ponto; folha de pagamento e encargos sociais (INSS, FGTS, IRRF) e eSocial; conformidade com a legislação trabalhista; convenções e acordos coletivos; relatórios gerenciais; controle de benefícios; apoio a auditorias e fiscalizações. Requisitos: ensino superior completo ou cursando em Administração, RH, Contabilidade ou áreas correlatas, experiência prévia em Departamento Pessoal, conhecimento prático em eSocial, legislação trabalhista e cálculos trabalhistas, domínio em sistemas de folha (Persona) e Excel intermediário. Benefícios: vale-alimentação, vale-transporte, plano odontológico e acesso a plano de saúde. Envie seu currículo pelo WhatsApp (83) 99126-9152.",
    applyUrl: "https://wa.me/5583991269152",
    applyLabel: "Enviar currículo",
    publishedAt: "2027-01-01",
  },
  {
    slug: "auxiliar-de-servicos-gerais-grupo-morada",
    title: "Auxiliar de Serviços Gerais",
    company: "Grupo Morada",
    city: "João Pessoa", state: "PB", lat: -7.1195, lng: -34.845,
    category: "joao-pessoa",
    role: "Serviços Gerais",
    contract: "Carteira assinada",
    salary: "Salário fixo",
    description: "Vaga de Auxiliar de Serviços Gerais no Grupo Morada, em João Pessoa/PB. A empresa oferece carteira assinada, plano de saúde, plano odontológico, vale-alimentação, vale-transporte e salário fixo. Envie seu currículo para curriculosjp@moradadapaz.com.br ou pelo WhatsApp (83) 99373-5805. Mais informações em www.moradadapaz.com.br/trabalhe-conosco.",
    applyUrl: "mailto:curriculosjp@moradadapaz.com.br?subject=Auxiliar%20de%20Servi%C3%A7os%20Gerais",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
  {
    slug: "auxiliar-de-servicos-gerais-e-copa-mia-imobiliaria",
    title: "Auxiliar de Serviços Gerais e Copa",
    company: "Mia Imobiliária",
    city: "João Pessoa", state: "PB", lat: -7.1195, lng: -34.845,
    category: "joao-pessoa",
    role: "Serviços Gerais",
    contract: "CLT, 42h semanais, segunda a sexta",
    description: "Vaga de Auxiliar de Serviços Gerais e Copa na Mia Imobiliária, em Manaíra, João Pessoa/PB. Contrato CLT, 42 horas semanais, de segunda a sexta-feira. Atividades: limpeza e organização dos ambientes, preparo e serviço de café e apoio à recepção. Perfil: organização, proatividade, cordialidade e discrição. Envie seu currículo pelo WhatsApp (83) 98736-6535.",
    applyUrl: "https://wa.me/5583987366535",
    applyLabel: "Enviar currículo",
    publishedAt: "2027-01-01",
  },
  {
    slug: "auxiliar-de-loja-iap-cosmeticos-mangabeira",
    title: "Auxiliar de Loja",
    company: "IAP Cosméticos",
    city: "João Pessoa", state: "PB", lat: -7.1195, lng: -34.845,
    category: "joao-pessoa",
    role: "Varejo",
    contract: "A combinar",
    description: "Vaga de Auxiliar de Loja na IAP Cosméticos, no Mangabeira Shopping, em João Pessoa/PB, para quem gosta de trabalhar em ambiente organizado, dinâmico e em equipe. Benefícios: vale-transporte (opcional), vale-alimentação, plano de saúde (opcional), plano odontológico (opcional), convênio SESC, convênio farmácia, incentivos educacionais e TotalPass. Envie seu currículo informando a localidade pelo WhatsApp (85) 99155-2765 ou cadastre-se na página de carreiras vagasiap.gupy.io.",
    applyUrl: "https://wa.me/5585991552765",
    applyLabel: "Enviar currículo",
    publishedAt: "2027-01-01",
  },
  // ---------- Clientes ativos — João Pessoa/PB ----------
  {
    slug: "operador-caixa-delivery-arboreo-restaurante",
    title: "Operador(a) de Caixa/Delivery",
    company: "Arbóreo Restaurante",
    ...JP,
    category: "joao-pessoa",
    role: "Alimentação",
    contract: "Turno manhã/tarde",
    deadline: "2027-01-07",
    description:
      "Vaga de Operador(a) de Caixa/Delivery no Arbóreo Restaurante, no Jardim Oceania, em João Pessoa/PB, para turno manhã/tarde. Requisitos: experiência com atendimento e delivery, conhecimento do sistema Linx Menew, boa comunicação, organização e agilidade. Envie seu currículo para o e-mail andreiavcfernandes@gmail.com informando a vaga no assunto. Inscrições até 07/01/2027.",
    applyUrl:
      "mailto:andreiavcfernandes@gmail.com?subject=Operador(a)%20de%20Caixa%2FDelivery%20-%20Arb%C3%B3reo%20Restaurante",
    applyLabel: "Enviar currículo por e-mail",
    publishedAt: "2027-01-01",
  },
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
    slug: "asg-ativa-joao-pessoa", title: "ASG", company: "Ativa", ...JP, category: "joao-pessoa", role: "Serviços Gerais", contract: "A combinar", deadline: "2027-01-06",
    description: "Vaga de ASG na Ativa, em João Pessoa/PB. Requisitos: Ensino Fundamental Completo, experiência na função como diferencial, disponibilidade para trabalhar em equipe, educação, organização, postura, proatividade, comprometimento, responsabilidade e simpatia. Envie o currículo pelo WhatsApp informando que veio do Instagram @vagasabertaspb ou pelo e-mail selecao.rhativa@gmail.com. Inscrições até 06/01/2027.",
    applyUrl: "https://wa.me/5583993376660?text=Ol%C3%A1!%20Vim%20do%20Instagram%20%40vagasabertaspb%20e%20quero%20enviar%20meu%20curr%C3%ADculo%20para%20a%20vaga%20de%20ASG", applyLabel: "Enviar currículo", publishedAt: "2026-12-31",
  },
  {
    slug: "minerim-culinaria-mineira", title: "Garçom, Auxiliar de Cozinha, Supervisor de Loja e Cozinheiro Chefe", company: "Minerim Culinária Mineira", ...JP, category: "joao-pessoa", role: "Alimentação", contract: "A combinar",
    description: "Vagas na Minerim Culinária Mineira, em João Pessoa/PB, para Garçom, Auxiliar de Cozinha, Supervisor de Loja e Cozinheiro Chefe, divulgadas no Instagram @vagasabertaspb. Envie seu currículo pelo WhatsApp da empresa.",
    applyUrl: "https://wa.me/5583986580767", applyLabel: "Enviar currículo", publishedAt: "2026-12-30",
  },
  {
    slug: "esquina-do-pao", title: "Atendente, Auxiliar de Produção e Operador(a) de Caixa", company: "Esquina do Pão", ...JP, category: "joao-pessoa", role: "Alimentação", contract: "A combinar", deadline: "2027-01-07",
    description: "Vagas na Esquina do Pão, em João Pessoa/PB, para Atendente, Auxiliar de Produção e Operador(a) de Caixa, divulgadas no Instagram @vagasabertaspb até 07/01/2027. Confira os contatos na publicação oficial do perfil.",
    applyUrl: "https://www.instagram.com/vagasabertaspb", applyLabel: "Ver no Instagram", publishedAt: "2026-12-30",
  },
  {
    slug: "unisport-joao-pessoa", title: "Vagas Uni-sport", company: "Uni-sport", ...JP, category: "joao-pessoa", role: "Esporte", contract: "A combinar", deadline: "2027-01-08",
    description: "Oportunidades divulgadas pela Uni-sport (@unisportbr) no Instagram @vagasabertaspb, em João Pessoa/PB, com divulgação até 08/01/2027. Confira a arte e o e-mail de candidatura na publicação oficial do perfil.",
    applyUrl: "https://www.instagram.com/vagasabertaspb", applyLabel: "Ver no Instagram", publishedAt: "2026-12-30",
  },
  {
    slug: "curriculos-profissionais", title: "Currículos Profissionais", company: "Vagas Abertas PB", ...JP, category: "joao-pessoa", role: "Serviços", contract: "Serviço R$ 9,90", deadline: "2027-01-11",
    description: "Serviço de currículos profissionais do Vagas Abertas PB por R$ 9,90, com entrega em até 1 dia, divulgado no Instagram @vagasabertaspb até 11/01/2027. Entre em contato pelo WhatsApp oficial.",
    applyUrl: "https://wa.me/5583998563368", applyLabel: "Entrar em contato", publishedAt: "2026-12-30",
  },
  {
    slug: "selecao-prefeitura-gloria-do-goita-pe", title: "Prefeitura de Glória do Goitá/PE — 279 vagas", company: "Prefeitura de Glória do Goitá", city: "Glória do Goitá", state: "PE", lat: -8.002, lng: -35.294, category: "concursos", role: "Educação", contract: "Temporário", salary: "R$ 1.621,00 a R$ 2.800,00", deadline: "2027-01-08",
    description: "Seleção Pública Simplificada da Prefeitura de Glória do Goitá/PE, Secretaria Municipal de Educação, com 279 vagas temporárias em 21 funções de níveis fundamental, médio e superior. Inscrição gratuita online ou presencial. Inscrições até 08/01/2027 pela página oficial da Prefeitura.",
    applyUrl: "https://forms.gle/RPyxLXDgbj9cwsSm9", applyLabel: "Inscrição do concurso", publishedAt: "2026-12-28",
  },
  {
    slug: "concurso-camara-morrinhos-ce", title: "Câmara Municipal de Morrinhos/CE — 16 vagas", company: "Câmara Municipal de Morrinhos", city: "Morrinhos", state: "CE", lat: -3.229, lng: -40.117, category: "concursos", role: "Administrativo", contract: "Efetivo", salary: "R$ 2.271,13 a R$ 3.900,00", deadline: "2027-01-26",
    description: "Concurso da Câmara Municipal de Morrinhos/CE com 16 vagas efetivas em 12 cargos de nível fundamental e médio, prova objetiva em 14/02/2027. Inscrições até 26/01/2027 às 23h59 pela página oficial da SERCTAM.",
    applyUrl: "https://serctam.viaparticipa.com.br/concursos/camara-morrinhos-2026", applyLabel: "Inscrição do concurso", publishedAt: "2026-12-28",
  },
  {
    slug: "selecao-saude-bonito-pe", title: "Secretaria de Saúde de Bonito/PE — 198 vagas + CR", company: "Prefeitura de Bonito", city: "Bonito", state: "PE", lat: -8.472, lng: -35.728, category: "concursos", role: "Saúde", contract: "Temporário", salary: "R$ 1.621,00 + gratificações", deadline: "2027-01-14",
    description: "Seleção Pública Simplificada da Secretaria Municipal de Saúde de Bonito/PE com 198 vagas e cadastro de reserva em 50 funções de níveis fundamental, médio, técnico e superior, sem prova objetiva. Inscrições até 14/01/2027 às 23h59 pelo Instituto IGEDUC.",
    applyUrl: "https://igeduc.selecao.net.br/informacoes/197/", applyLabel: "Inscrição do concurso", publishedAt: "2026-12-28",
  },
  {
    slug: "selecao-prefeitura-oroco-pe", title: "Prefeitura de Orocó/PE — 107 vagas + CR", company: "Prefeitura de Orocó", city: "Orocó", state: "PE", lat: -8.618, lng: -39.597, category: "concursos", role: "Educação", contract: "Temporário", salary: "R$ 1.621,00 a R$ 2.026,49", deadline: "2027-01-05",
    description: "Seleção Pública Simplificada da Prefeitura de Orocó/PE, Secretaria Municipal de Educação, com 107 vagas temporárias e cadastro de reserva para auxiliar educacional e professores, sem prova. Inscrição gratuita online até 05/01/2027 às 23h59.",
    applyUrl: "https://www.formcadastros.com.br", applyLabel: "Inscrição do concurso", publishedAt: "2026-12-28",
  },
  {
    slug: "concurso-camara-pendencias-rn", title: "Câmara Municipal de Pendências/RN — 11 vagas + CR", company: "Câmara Municipal de Pendências", city: "Pendências", state: "RN", lat: -5.256, lng: -36.717, category: "concursos", role: "Administrativo", contract: "Efetivo", salary: "R$ 1.621,00 a R$ 3.500,00", deadline: "2027-02-07",
    description: "Concurso da Câmara Municipal de Pendências/RN com 11 vagas imediatas e cadastro de reserva em 9 cargos efetivos de níveis fundamental, médio e superior. Edital republicado em 30/12/2026: inscrições de 07/01/2027 a 07/02/2027 e prova objetiva em 21/02/2027, pela página oficial da FUNVAPI.",
    applyUrl: "https://funvapi.com.br/index.php/2026/12/23/prefeitura-municipal-de-pendencias-rn/", applyLabel: "Inscrição do concurso", publishedAt: "2026-12-28",
  },
  {
    slug: "selecao-prefeitura-marcolandia-pi-84-vagas", title: "Prefeitura de Marcolândia/PI — 84 vagas + cadastro de reserva", company: "Prefeitura Municipal de Marcolândia", city: "Marcolândia", state: "PI", lat: -7.442, lng: -40.665, category: "concursos", role: "Educação, Saúde e Serviços Urbanos", contract: "Temporário", salary: "R$ 1.621,00 a R$ 4.750,00", deadline: "2027-01-05",
    description: "Processo Seletivo Simplificado da Prefeitura de Marcolândia/PI (Edital nº 001/2026, banca AGA Serviços) com 84 vagas temporárias e cadastro de reserva em 16 funções de níveis fundamental incompleto, médio, técnico e superior: professor de educação infantil (12), professor dos anos iniciais (12), auxiliar de sala (25), professores de língua portuguesa, matemática, ciências, geografia, história e educação física, agente comunitário de saúde (5), agente de endemias (2), técnico de enfermagem (3), enfermeiro (1), dentista (1), auxiliar de saúde bucal (2) e gari (10). Remuneração de R$ 1.621,00 a R$ 4.750,00, jornada de 30h semanais para professores e 40h para as demais funções. Inscrições abertas de 22/12/2026 a 05/01/2027 às 23h59 (horário de Brasília), exclusivamente pelo site oficial da banca AGA Serviços, taxa de R$ 100,00 com pagamento por Pix ou boleto até o mesmo prazo. Prova objetiva e redação em 24/01/2027 em Marcolândia (gari faz apenas prova objetiva). Contratação temporária, validade de um ano da homologação. Leia o edital completo e inscreva-se somente pelo link oficial abaixo.",
    applyUrl: "https://agaservicosbr.net/Publicacao.aspx?id=718968", applyLabel: "Inscrição do concurso", publishedAt: "2027-01-01",
  },
  {
    slug: "residencia-medica-pianco-pb-2027", title: "Residência Médica em Piancó/PB — 15 vagas", company: "Secretaria Municipal de Saúde de Piancó", city: "Piancó", state: "PB", lat: -7.195, lng: -37.926, category: "concursos", role: "Saúde", contract: "Residência médica", salary: "Bolsa de R$ 4.106,90", deadline: "2027-01-08",
    description: "Residência Médica da Secretaria Municipal de Saúde de Piancó/PB (Edital nº 02/2026) com 15 vagas de acesso direto: Psiquiatria (5), Medicina de Família e Comunidade (5), Radiologia e Diagnóstico por Imagem (3) e Ginecologia e Obstetrícia (2). Bolsa de R$ 4.106,90, com complementação municipal para Medicina de Família e Comunidade de até R$ 10.000,00. Inscrições abertas até 08/01/2027 pelo formulário oficial e prova em 24/01/2027. Leia o edital completo no site oficial da Prefeitura de Piancó e inscreva-se somente pelo link oficial abaixo.",
    applyUrl: "http://form.repsys.com.br/inscricao/residencia-medica-edital-022026-pianco/", applyLabel: "Inscrição do concurso", publishedAt: "2027-01-01",
  },
  {
    slug: "sine-jp-vagas-sem-experiencia-joao-pessoa", title: "Sem experiência em João Pessoa/PB — 853 vagas no Sine-JP", company: "Sine-JP (Prefeitura de João Pessoa)", city: "João Pessoa", state: "PB", lat: -7.1195, lng: -34.845, category: "joao-pessoa", role: "Primeiro emprego e diversas áreas", contract: "CLT (conforme a empresa)", salary: "Até R$ 3.648,59 conforme a função", deadline: "2027-01-08",
    description: "O Sine-JP (Sistema Nacional de Emprego de João Pessoa) está com 853 vagas de trabalho abertas até 08/01/2027, para diferentes níveis de escolaridade e áreas, incluindo funções para quem não tem experiência profissional registrada em carteira. Para o primeiro emprego, a Prefeitura de João Pessoa cita oportunidades de operador de caixa, cozinheiro, atendente, vendedor externo, auxiliar de produção, serviços gerais, copeiro, operador de máquinas e ajudante de carga e descarga. Entre os destaques gerais estão assistente de operações (100 vagas), pedreiro (33), auxiliar de logística (30), armador (20), servente de obras (19) e auxiliar operacional (15), além de áreas técnicas e administrativas como advogado, analista de qualidade, técnico de segurança do trabalho, técnico em edificações, auxiliar contábil, assistente administrativo e educador social. Os salários variam conforme a função e podem chegar a R$ 3.648,59, para líder de treinamento. Para se candidatar, procure o Sine-JP pessoalmente na Avenida João Suassuna, nº 49, primeiro casarão da Villa Sanhauá, Praça Antenor Navarro, bairro do Varadouro, de segunda a sexta-feira, das 8h às 14h, levando RG, CPF, carteira de trabalho, comprovante de residência e currículo atualizado. Confira os detalhes e os requisitos de cada vaga na página oficial da Prefeitura de João Pessoa, no link abaixo. Nunca pague por vaga de emprego.",
    applyUrl: "https://www.joaopessoa.pb.gov.br/noticias/secretarias-e-orgaos/sedest/sine-jp/sine-jp-divulga-853-vagas-de-emprego-ofertadas-ate-8-de-janeiro/", applyLabel: "Ver fonte oficial", publishedAt: "2027-01-01",
  },
  {
    slug: "concurso-prefeitura-mucambo-ce-48-vagas-educacao", title: "Prefeitura de Mucambo/CE — 48 vagas na Educação + cadastro de reserva", company: "Prefeitura Municipal de Mucambo", city: "Mucambo", state: "CE", lat: -3.897, lng: -40.763, category: "concursos", role: "Educação", contract: "Efetivo (estatutário)", salary: "R$ 1.621,00 a R$ 2.565,31", deadline: "2027-01-18",
    description: "Concurso público da Prefeitura Municipal de Mucambo/CE para a área da Educação (Edital nº 001/2026, banca Instituto CONSULPAM) com 48 vagas imediatas e 26 de cadastro de reserva em 12 cargos de níveis fundamental, médio e superior: Professor de Educação Básica I – Anos Iniciais (10), Professor de Educação Básica I – Educação Infantil (10), Professor de Educação Básica II – Língua Portuguesa (7), Matemática (7), Ciências (2), Educação Física (2), Geografia (2), História (2) e Inglês (1), Professor de Libras (1), Auxiliar de Educação Infantil (2, ensino médio completo) e Merendeira (2, ensino fundamental incompleto). Professores têm jornada de 20h semanais e remuneração de R$ 2.565,31; auxiliar de educação infantil e merendeira têm jornada de 40h semanais e remuneração de R$ 1.621,00. Inscrições reabertas de 30/12/2026 a 18/01/2027, exclusivamente pelo site oficial do Instituto CONSULPAM, com taxa de R$ 70,00 (fundamental), R$ 100,00 (médio) ou R$ 130,00 (superior). Prova objetiva prevista para 21/02/2027 em Mucambo/CE (portões fecham às 8h40 e a prova começa às 9h); cargos de nível superior também têm prova discursiva e avaliação de títulos. Contratação pelo regime estatutário, validade de dois anos da homologação, prorrogável uma vez por igual período. Leia o edital completo e inscreva-se somente pelo link oficial abaixo.",
    applyUrl: "https://consulpam.com.br/index.php?menu=concursos&acao=ver&id=900", applyLabel: "Inscrição do concurso", publishedAt: "2027-01-01",
  },
  {
    slug: "ambev-desenvolvedor-pleno-pcd-home-office", title: "Desenvolvedor Pleno (vaga afirmativa PcD) — home office", company: "Ambev", ...REMOTO, category: "home-office", role: "Tecnologia", contract: "Tempo integral", deadline: "2027-01-08", remote: true,
    description: "A Ambev está com vaga afirmativa para pessoas com deficiência (PcD) de Desenvolvedor Pleno em modelo 100% remoto (home office), tempo integral, para atuar no time de engenharia backend da plataforma global de comércio B2B BEES. O trabalho envolve desenvolver e evoluir microsserviços em Java com Spring Boot, APIs REST e sistemas orientados a eventos, integrações com mensageria (RabbitMQ), persistência em MongoDB, cache com Redis, testes automatizados (JUnit/Mockito), code review com princípios SOLID e Clean Code, observabilidade e documentação técnica (ADRs). Requisitos informados na página oficial: Git (feature branches, pull requests e code review), Java 17 ou superior com Spring Boot (Spring Web, Spring Data e Spring AMQP), sistemas de mensageria (RabbitMQ, Kafka, SQS ou similares), Redis, fundamentos de DevOps (Docker, Kubernetes e pipelines CI/CD), plataformas de nuvem (Azure, AWS ou similares), padrões de integração REST e documentação técnica (UML, ADRs). Salário e benefícios não foram informados na página oficial da vaga. Inscrições até 08/01/2027, somente pela página oficial da vaga na Gupy, no link abaixo. Nunca pague para se candidatar a uma vaga de emprego.",
    applyUrl: "https://ambev.gupy.io/jobs/12860026", applyLabel: "Inscrição na vaga", publishedAt: "2027-01-01",
  },
  // ---------- Vagas enviadas por Alexandre no WhatsApp em 01/01/2027 (só site) ----------
  { slug:"jovem-aprendiz-auxiliar-loja-iap-cosmeticos-joao-pessoa", title:"Jovem Aprendiz — Auxiliar de Loja", company:"IAP Cosméticos", ...JP, category:"estagio", role:"Varejo", contract:"Jovem aprendiz", description:"Vaga de Jovem Aprendiz Auxiliar de Loja na IAP Cosméticos, no Mangabeira Shopping, em João Pessoa/PB, para quem gosta de ambiente organizado, dinâmico e trabalho em equipe. Benefícios: vale-transporte (opcional), convênio Sesc e TotalPass. Envie currículo informando a localidade pelo WhatsApp (85) 99155-2765 ou cadastre-se na página de carreira vagasiap.gupy.io. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"https://wa.me/5585991552765", applyLabel:"Enviar currículo", publishedAt:"2027-01-01" },
  { slug:"eletricista-consolis-touros-rn", title:"Eletricista", company:"Consolis Soluções Inteligentes", city:"Touros", state:"RN", lat:-5.199, lng:-35.461, category:"nordeste", role:"Energia", contract:"A combinar", salary:"Salário compatível com o mercado", description:"Vagas de Eletricista na Consolis Soluções Inteligentes para Touros/RN. Atividades: suspensão de fornecimento em instalações inadimplentes, ligações novas, religações, regularização de ligações clandestinas, aferição e substituição de medidores e baixa de ordens de serviço. Requisitos: ensino médio completo e cursos de Redes e Linhas (300h), NR10 (40h), NR10-SEP (40h), NR35 (16h) e direção defensiva (8h). Benefícios: plano de saúde, vale-alimentação, seguro de vida, TotalPass e parcerias de lazer. Envie currículo com o nome ELETRICISTA - TOUROS para recrutamento.rn@consolis.com.br. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:recrutamento.rn@consolis.com.br?subject=ELETRICISTA%20-%20TOUROS", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"analista-trade-marketing-noronha-pescados-recife", title:"Analista de Trade Marketing", company:"Noronha Pescados", city:"Recife", state:"PE", lat:-8.054, lng:-34.881, category:"nordeste", role:"Marketing", contract:"CLT", salary:"Salário a combinar", description:"Vaga de Analista de Trade Marketing na Noronha Pescados, unidade de Recife/PE. Responsabilidades: apoiar o planejamento de Trade, monitorar indicadores, elaborar relatórios e dashboards, acompanhar ações promocionais e agências, controlar despesas e ROI e analisar mercado e execução no PDV. Requisitos: ensino superior completo ou cursando Marketing, Administração ou áreas correlatas, experiência em Trade Marketing, Excel intermediário ou avançado e perfil analítico; vivência na indústria de alimentos e Power BI são diferenciais. Benefícios: assistência médica e odontológica, PLR, refeitório no local e convênios SESI, Selfit, Open English e Veneza Water Park. Envie currículo para vagas@noronhapescados.com.br e recrutamento.jwdm@gmail.com com Analista de Trade Marketing no assunto. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:vagas@noronhapescados.com.br?subject=Analista%20de%20Trade%20Marketing", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"ajudante-producao-dmk-dinamika-vitoria-santo-antao", title:"Ajudante de Produção", company:"DMK Dinamika Soluções", city:"Vitória de Santo Antão", state:"PE", lat:-8.126, lng:-35.292, category:"nordeste", role:"Produção", contract:"Escala 5x2", salary:"Compatível com o mercado", description:"Vaga de Ajudante de Produção pela DMK Dinamika Soluções na fábrica de Vitória de Santo Antão/PE, horário 07:15 às 16:36 com intervalo, escala 5x2, salário compatível com o mercado e transporte da empresa para moradores de Moreno, Camaragibe, Vitória e Pombos. Requisitos: ensino médio completo, pontualidade, proatividade e noções de trabalho com máquinas e vivência em indústria. Atividades: carga e descarga, organização, suporte às áreas da fábrica e manuseio de máquinas sob orientação. Envie currículo pelo WhatsApp 081-99769-3135. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"https://wa.me/5581997693135", applyLabel:"Enviar currículo", publishedAt:"2027-01-01" },
  { slug:"conferente-grupo-frutaria", title:"Conferente", company:"Grupo Frutaria", city:"Não informado na arte", state:"BR", lat:-14.235, lng:-51.925, category:"nordeste", role:"Logística", contract:"A combinar", description:"Vaga de Conferente no Grupo Frutaria. Formação: ensino médio completo e experiência necessária. Atribuições: assistência a operações de carga e descarga, identificar, contar e conferir pesagens prevenindo danos, receber e conferir produtos do almoxarifado verificando quantidade e qualidade. Local não informado na arte. Envie currículo para rh@grupofrutaria.com.br. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:rh@grupofrutaria.com.br?subject=Conferente", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"jovem-aprendiz-ferreira-costa-imbiribeira-recife", title:"Jovem Aprendiz", company:"Ferreira Costa", city:"Recife", state:"PE", lat:-8.054, lng:-34.881, category:"estagio", role:"Administrativo", contract:"Jovem aprendiz", deadline:"2027-01-05", description:"Vaga de Jovem Aprendiz na Ferreira Costa, Corporativo PE, Imbiribeira, Recife/PE. Atividades: apoio às rotinas administrativas, organização de documentos, atendimento ao cliente interno e externo, suporte à equipe, lançamento de informações em sistemas e treinamentos do programa. Requisitos: boa comunicação, organização, proatividade, trabalho em equipe, estar cursando ou ter concluído o ensino médio e disponibilidade para a carga horária; informática/Pacote Office é diferencial. Inscrições até 05/01/2027 pelo e-mail carreiras@ferreiracosta.com.br com JOVEM APRENDIZ no assunto.", applyUrl:"mailto:carreiras@ferreiracosta.com.br?subject=JOVEM%20APRENDIZ", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"meio-oficial-manutencao-verzani-sandrini-recife", title:"Meio Oficial de Manutenção", company:"Verzani & Sandrini", city:"Recife", state:"PE", lat:-8.054, lng:-34.881, category:"nordeste", role:"Manutenção", contract:"A combinar", salary:"Ganho mensal médio de R$ 1.810,00", description:"Vagas de Meio Oficial de Manutenção na Verzani & Sandrini em Recife/PE, ganho mensal médio de R$ 1.810,00. Benefícios: plano de saúde, odontológico, Wellhub, vale-alimentação, vale-transporte e parcerias com instituições de ensino. Requisitos: ensino médio completo, experiência básica em manutenção hidráulica e conhecimento em ferramentas manuais e equipamentos hidráulicos. Atividades: auxiliar na identificação e correção de vazamentos, manutenção de redes hidráulicas, tubulações, bombas, válvulas e conexões e reparos hidráulicos. Vagas também abertas para PcDs. Envie currículo para vagasadmneno@gmail.com ou pelo telefone (81) 99625-0537. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:vagasadmneno@gmail.com?subject=Meio%20Oficial%20de%20Manuten%C3%A7%C3%A3o%20-%20Recife", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"oficial-manutencao-verzani-sandrini-recife", title:"Oficial de Manutenção", company:"Verzani & Sandrini", city:"Recife", state:"PE", lat:-8.054, lng:-34.881, category:"nordeste", role:"Manutenção", contract:"A combinar", salary:"Ganho mensal médio de R$ 2.406,80", description:"Vagas de Oficial de Manutenção na Verzani & Sandrini em Recife/PE, ganho mensal médio de R$ 2.406,80. Benefícios: Well Hub, vale-refeição, vale-transporte e parcerias com instituição de ensino. Requisitos: ensino médio completo, Eletrotécnica, Eletromecânica ou Eletroeletrônica, NR-10, NR-35 e Sistemas Elétricos de Potência (SEP). Atividades: inspeções técnicas em subestações, painéis, transformadores, disjuntores e sistemas auxiliares, testes, medições e diagnósticos de falhas. Vagas também abertas para PcDs. Envie currículo para vagasadmneno@gmail.com ou pelo telefone (81) 99625-0537. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:vagasadmneno@gmail.com?subject=Oficial%20de%20Manuten%C3%A7%C3%A3o%20-%20Recife", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"auxiliar-lavanderia-neopolis-natal-rn", title:"Auxiliar de Lavanderia — Setor de Lavagem", company:"People Mais Consultoria (seleção)", city:"Natal", state:"RN", lat:-5.795, lng:-35.209, category:"nordeste", role:"Serviços Gerais", contract:"Escala 5x2", salary:"R$ 1.702,05", description:"Vaga de Auxiliar de Lavanderia, setor de lavagem, em Neópolis, Natal/RN. Jornada 5x2, das 09h48 às 19h12, folgas por escala. Salário de R$ 1.702,05, auxílio cesta básica de R$ 80,00 no cartão VR, vale-transporte e assistência saúde pelo sindicato. Requisitos: organização, agilidade, atenção, responsabilidade e facilidade para trabalhar em equipe; experiência em lavanderia é diferencial. Envie currículo para peoplemaisconsultoria@gmail.com. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:peoplemaisconsultoria@gmail.com?subject=Auxiliar%20de%20Lavanderia%20-%20Natal", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"auxiliar-administrativo-neopolis-natal-rn", title:"Auxiliar Administrativo", company:"Empresa do comércio (seleção Rapha Brites)", city:"Natal", state:"RN", lat:-5.795, lng:-35.209, category:"nordeste", role:"Administrativo", contract:"Segunda a sexta, horário comercial", salary:"Salário comercial + vale-transporte", deadline:"2027-01-10", description:"Vaga de Auxiliar Administrativo em empresa do comércio em Neópolis, Natal/RN, seleção Rapha Brites Psicologia e Desenvolvimento. Atividades: atendimento inicial aos clientes, recebimento e conferência de produtos, emissão de recibos e recebimento de pagamentos, apoio em notas fiscais e organização de documentos e rotinas administrativas. Requisitos: ensino médio completo, informática básica, organização, boa comunicação, atenção aos detalhes e disponibilidade de segunda a sexta em horário comercial. Remuneração: salário comercial, vale-transporte e bonificação após o período de experiência. Envie currículo até 10/01/2027 para administrativo084@gmail.com.", applyUrl:"mailto:administrativo084@gmail.com?subject=Auxiliar%20Administrativo%20-%20Natal", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"analista-pd-pleno-noronha-pescados-recife", title:"Analista de P&D Pleno", company:"Noronha Pescados", city:"Recife", state:"PE", lat:-8.054, lng:-34.881, category:"nordeste", role:"Pesquisa e Desenvolvimento", contract:"CLT", salary:"Salário a combinar", description:"Vaga de Analista de P&D Pleno na Noronha Pescados, unidade de Recife/PE. Responsabilidades: desenvolver produtos e formulações, monitorar fabricação até a embalagem, homologação de insumos e fornecedores, documentos e artes conforme normas legais, análise sensorial, capacitação, projetos e prazos. Requisitos: experiência em P&D, ensino superior completo em Engenharia de Alimentos, Nutrição, Engenharia Química ou afins e residir na Imbiribeira ou proximidades; Protheus e indústria de pescados são diferenciais. Benefícios: assistência médica e odontológica, bônus anual, refeitório no local e convênios SESI, Selfit, Open English e Veneza Water Park. Envie currículo para recrutamento.jwdm@gmail.com com Analista de P&D no assunto. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:recrutamento.jwdm@gmail.com?subject=Analista%20de%20P%26D", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"banco-talentos-grupo-rdo-recife-camaragibe-aldeia-sao-lourenco", title:"Banco de Talentos — Prevenção e Perdas, Padeiro, Pastelaria e Açougue", company:"Grupo RDO", city:"Recife", state:"PE", lat:-8.054, lng:-34.881, category:"nordeste", role:"Supermercado", contract:"Banco de talentos", description:"Banco de Talentos do Grupo RDO para Auxiliar de Prevenção e Perdas, Padeiro, Auxiliar de Pastelaria, Açougueiro e Balconista de Açougue. Locais das vagas: Recife, Camaragibe, Aldeia e São Lourenço da Mata/PE. Envie currículo para recrutamento.grupordo@gmail.com informando a função pretendida. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:recrutamento.grupordo@gmail.com?subject=Banco%20de%20Talentos%20Grupo%20RDO", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"vendedor-interno-brindes-talentos10-imbiribeira-recife", title:"Vendedor(a) Interno(a) — Brindes Personalizados", company:"Talentos 10 RH (seleção)", city:"Recife", state:"PE", lat:-8.054, lng:-34.881, category:"nordeste", role:"Vendas", contract:"A combinar", description:"Vaga de Vendedor(a) Interno(a) de brindes personalizados na Imbiribeira, Recife/PE, seleção Talentos 10 RH. Atividades: atendimento receptivo via WhatsApp com CRM, entendimento das necessidades dos clientes, apresentação e negociação de produtos, registro, acompanhamento e fechamento de pedidos e suporte pós-venda. Requisitos: ensino médio completo, boa comunicação verbal e escrita, perfil organizado e proativo e experiência com vendas; experiência no segmento de brindes é diferencial. Envie currículo para talentos10.rh@gmail.com ou pelo WhatsApp (81) 98740-3936. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:talentos10.rh@gmail.com?subject=Vendedor(a)%20Interno(a)%20-%20Brindes%20Personalizados", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"coordenador-trade-marketing-noronha-pescados-recife", title:"Coordenador(a) de Trade Marketing", company:"Noronha Pescados", city:"Recife", state:"PE", lat:-8.054, lng:-34.881, category:"nordeste", role:"Marketing", contract:"CLT", salary:"Salário a combinar + premiação por resultados", description:"Vaga de Coordenador(a) de Trade Marketing na Noronha Pescados, unidade de Recife/PE, para coordenar o Trade Marketing nacional, estratégias por canal, região, cliente e categoria, lideranças, metas, orçamento, investimentos, ROI, cobertura, expansão, agências terceirizadas e planos de ação. Requisitos: graduação em Gestão Comercial, Marketing, Administração ou correlatos, experiência em liderança de equipes de campo, disponibilidade para viagens, CNH e carro próprio; pós-graduação e indústria de alimentos são diferenciais. Benefícios: assistência médica e odontológica, PLR, refeitório no local e convênios SESI, Selfit, Open English e Veneza Water Park. Envie currículo para vagas@noronhapescados.com.br e recrutamento.jwdm@gmail.com com Coordenador/a de Trade Marketing no assunto. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:vagas@noronhapescados.com.br?subject=Coordenador%2Fa%20de%20Trade%20Marketing", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"atendente-padaria-unipao-joao-pessoa", title:"Atendente de Padaria — 1º emprego", company:"Unipão", ...JP, category:"joao-pessoa", role:"Alimentação", contract:"A combinar", description:"Vaga de Atendente de Padaria na Unipão em João Pessoa/PB, oportunidade de primeiro emprego. Pré-requisitos: ensino médio completo, boa comunicação e simpatia, agilidade e atenção aos detalhes, disponibilidade de horário, proatividade e trabalho em equipe. Envie currículo para selecaounipao@gmail.com. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:selecaounipao@gmail.com?subject=Atendente%20de%20Padaria", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"auxiliar-producao-embalagem-noturna-unipao-joao-pessoa", title:"Auxiliar de Produção — Embalagem Noturna", company:"Unipão", ...JP, category:"joao-pessoa", role:"Produção", contract:"Setor de embalagem noturna", description:"Vaga de Auxiliar de Produção na Unipão, setor de embalagem noturna, no Distrito Industrial de João Pessoa/PB. Pré-requisitos: ensino médio completo, boa comunicação, disponibilidade de horário e trabalho em equipe. Envie currículo para selecaounipao@gmail.com. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:selecaounipao@gmail.com?subject=Auxiliar%20de%20Produ%C3%A7%C3%A3o%20-%20Embalagem%20Noturna", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"vendedor-loja-carros-seminovos-natal-rn", title:"Vendedor(a) — Loja de Carros Seminovos", company:"Loja de carro seminovos (seleção NRH Natal Recursos Humanos)", city:"Natal", state:"RN", lat:-5.795, lng:-35.209, category:"nordeste", role:"Vendas", contract:"CLT, segunda a sábado", salary:"Salário mínimo + comissão", description:"Vaga de Vendedor(a) em loja de carros seminovos no Barro Vermelho, Natal/RN, seleção NRH Natal Recursos Humanos. Contrato CLT, segunda a sábado, remuneração de salário mínimo mais comissão e ajuda de custo. Requisitos: ensino médio completo, experiência prévia com vendas no varejo, preferencialmente automotivo, CNH válida categoria B ou AB, excelente comunicação para negociações presenciais e via WhatsApp e conhecimento básico de marcas, modelos, indicadores e CRM. Atividades: atendimento, prospecção e fechamento de vendas de seminovos multimarcas, simulação de financiamento, captação de veículos, pós-venda e CRM. Envie currículo com o título VENDEDOR(A) para natalrhconsultoria@gmail.com. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:natalrhconsultoria@gmail.com?subject=VENDEDOR(A)", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },
  { slug:"closer-escola-negocios-natal-rn", title:"Closer — Escola de Negócios", company:"Escola de Negócios (seleção NRH Natal Recursos Humanos)", city:"Natal", state:"RN", lat:-5.795, lng:-35.209, category:"nordeste", role:"Vendas", contract:"CLT, 42h semanais, segunda a sexta", salary:"R$ 2.000,00 + comissão", description:"Vaga de Closer em Escola de Negócios em Natal/RN, seleção NRH Natal Recursos Humanos. Contrato CLT, 42 horas semanais de segunda a sexta, remuneração de R$ 2.000,00 mais comissão e vale-transporte. Requisitos: ensino médio completo, experiência em vendas, negociação ou atendimento comercial e vivência com vendas consultivas e fechamento; ensino superior em Administração, Marketing, Gestão Comercial, Comunicação ou afins e experiência com cursos, treinamentos, mentorias e vendas B2B/B2C são diferenciais. Atividades: conversão de potenciais clientes, prospecção, qualificação de leads, reuniões presenciais e online, follow-up, CRM e indicadores comerciais. Envie currículo com o título CLOSER para natalrhconsultoria@gmail.com. Inscrições abertas, sem prazo final informado na arte.", applyUrl:"mailto:natalrhconsultoria@gmail.com?subject=CLOSER", applyLabel:"Enviar currículo por e-mail", publishedAt:"2027-01-01" },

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
