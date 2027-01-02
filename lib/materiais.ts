export type CategoriaMaterial =
  | "Editais de concursos"
  | "Apostilas"
  | "E-books"
  | "Videoaulas"
  | "Simulados"
  | "Cursos gratuitos PB e Nordeste"
  | "Marketing digital"
  | "Empregabilidade";

export interface MaterialGratuito {
  id: string;
  titulo: string;
  categoria: CategoriaMaterial;
  descricao: string;
  fonte: string;
  url: string;
  regiao: string;
  tipoAcesso: "Link oficial" | "Download oficial" | "Página do site";
}

// Somente conteúdo gratuito de fonte oficial ou autorizado.
// Nunca incluir material pago pirateado, apostila de cursinho sem autorização
// ou arquivo do Telegram sem conferir origem e licença.
export const MATERIAIS: MaterialGratuito[] = [
  {
    id: "concursos-site",
    titulo: "Editais e concursos anunciados na Paraíba e no Nordeste",
    categoria: "Editais de concursos",
    descricao: "Concursos e seleções publicados primeiro aqui no site, com prazo, fonte e link oficial de inscrição dentro de cada página.",
    fonte: "Vagas Abertas PB",
    url: "/categorias/concursos",
    regiao: "PB e Nordeste",
    tipoAcesso: "Página do site",
  },
  {
    id: "cursos-site",
    titulo: "Cursos gratuitos publicados no site",
    categoria: "Cursos gratuitos PB e Nordeste",
    descricao: "Cursos gratuitos da Paraíba, do Nordeste e online para todo o Brasil, conferidos na fonte oficial antes da publicação.",
    fonte: "Vagas Abertas PB",
    url: "/categorias/cursos",
    regiao: "PB, Nordeste e Brasil",
    tipoAcesso: "Página do site",
  },
  {
    id: "instagram-mucambo-ce",
    titulo: "Concurso Prefeitura de Mucambo/CE — 48 vagas na Educação",
    categoria: "Editais de concursos",
    descricao: "Edital extraído do Instagram @vagasabertaspb. Inscrições até 18/01/2027; detalhes e link oficial na página do site.",
    fonte: "Instagram @vagasabertaspb / Instituto CONSULPAM",
    url: "/vagas/concurso-prefeitura-mucambo-ce-48-vagas-educacao",
    regiao: "Mucambo/CE — Nordeste",
    tipoAcesso: "Página do site",
  },
  {
    id: "instagram-marcolandia-pi",
    titulo: "Seleção Prefeitura de Marcolândia/PI — 84 vagas",
    categoria: "Editais de concursos",
    descricao: "Edital extraído do Instagram @vagasabertaspb. Inscrições até 05/01/2027; detalhes e link oficial na página do site.",
    fonte: "Instagram @vagasabertaspb / AGA Serviços",
    url: "/vagas/selecao-prefeitura-marcolandia-pi-84-vagas",
    regiao: "Marcolândia/PI — Nordeste",
    tipoAcesso: "Página do site",
  },
  {
    id: "instagram-pianco-pb",
    titulo: "Residência Médica em Piancó/PB — 15 vagas",
    categoria: "Editais de concursos",
    descricao: "Edital extraído do Instagram @vagasabertaspb. Inscrições até 08/01/2027; detalhes e link oficial na página do site.",
    fonte: "Instagram @vagasabertaspb / Prefeitura de Piancó",
    url: "/vagas/residencia-medica-pianco-pb-2027",
    regiao: "Piancó/PB — Paraíba",
    tipoAcesso: "Página do site",
  },
  {
    id: "instagram-altinho-pe",
    titulo: "Seleção Prefeitura de Altinho/PE — 50 vagas de Cuidador Escolar",
    categoria: "Editais de concursos",
    descricao: "Edital extraído do Instagram @vagasabertaspb. Inscrições até 08/01/2027; detalhes e link oficial na página do site.",
    fonte: "Instagram @vagasabertaspb / Prefeitura de Altinho",
    url: "/vagas/selecao-prefeitura-altinho-pe",
    regiao: "Altinho/PE — Nordeste",
    tipoAcesso: "Página do site",
  },
  {
    id: "instagram-quiterianopolis-ce",
    titulo: "Concurso Prefeitura de Quiterianópolis/CE — 90 vagas",
    categoria: "Editais de concursos",
    descricao: "Edital extraído do Instagram @vagasabertaspb. Inscrições até 10/01/2027; detalhes e link oficial na página do site.",
    fonte: "Instagram @vagasabertaspb / Prefeitura de Quiterianópolis",
    url: "/vagas/concurso-prefeitura-quiterianopolis-ce",
    regiao: "Quiterianópolis/CE — Nordeste",
    tipoAcesso: "Página do site",
  },
  {
    id: "instagram-piracuruca-pi",
    titulo: "Seleção Prefeitura de Piracuruca/PI — 250 vagas de Cuidador Escolar",
    categoria: "Editais de concursos",
    descricao: "Edital extraído do Instagram @vagasabertaspb. Inscrições até 18/01/2027; detalhes e link oficial na página do site.",
    fonte: "Instagram @vagasabertaspb / FUNATEC",
    url: "/vagas/selecao-prefeitura-piracuruca-pi",
    regiao: "Piracuruca/PI — Nordeste",
    tipoAcesso: "Página do site",
  },
  {
    id: "instagram-ufac-probabilidades",
    titulo: "Curso gratuito de Probabilidades para o Enem — Ufac, 200 vagas",
    categoria: "Cursos gratuitos PB e Nordeste",
    descricao: "Curso extraído do Instagram @vagasabertaspb, online e gratuito com certificado. Inscrições até 31/01/2027; link oficial na página do site.",
    fonte: "Instagram @vagasabertaspb / Ufac",
    url: "/vagas/curso-gratuito-probabilidades-enem-ufac-200-vagas",
    regiao: "Online — todo o Brasil",
    tipoAcesso: "Página do site",
  },
  {
    id: "instagram-evg-oratoria",
    titulo: "Curso gratuito de Oratória e Comunicação Assertiva — EV.G/Enap",
    categoria: "Cursos gratuitos PB e Nordeste",
    descricao: "Curso extraído do Instagram @vagasabertaspb, online e gratuito com certificado; link oficial na página do site.",
    fonte: "Instagram @vagasabertaspb / Enap",
    url: "/vagas/curso-comunicacao-assertiva-evg-enap",
    regiao: "Online — todo o Brasil",
    tipoAcesso: "Página do site",
  },
  {
    id: "telegram-empregos-paraiba",
    titulo: "Empregos Paraíba — canal no Telegram",
    categoria: "Empregabilidade",
    descricao: "Canal extraído do Telegram de Alexandre com vagas e oportunidades na Paraíba. Confira sempre a empresa, o prazo e o link oficial de candidatura antes de enviar o currículo; nunca pague taxa para participar de seleção.",
    fonte: "Telegram — Empregos Paraíba",
    url: "https://t.me/empregosparaiba",
    regiao: "Paraíba",
    tipoAcesso: "Link oficial",
  },
  {
    id: "telegram-concursos-joao-pessoa",
    titulo: "Concursos Prefeitura de João Pessoa — canal no Telegram",
    categoria: "Editais de concursos",
    descricao: "Canal extraído do Telegram de Alexandre para acompanhar concursos de João Pessoa/PB. Atenção: o histórico pode ter editais antigos vencidos; confirme o edital, as inscrições abertas e o prazo na fonte oficial antes de se inscrever.",
    fonte: "Telegram — Concursos Prefeitura de João Pessoa",
    url: "https://t.me/concursojp",
    regiao: "João Pessoa/PB — Paraíba",
    tipoAcesso: "Link oficial",
  },
  {
    id: "telegram-vagas-ti",
    titulo: "Vagas de TI para Todos — canal no Telegram",
    categoria: "Empregabilidade",
    descricao: "Canal extraído do Telegram de Alexandre com vagas de tecnologia, incluindo oportunidades remotas. Confira a empresa e candidate-se só pelo link oficial da vaga.",
    fonte: "Telegram — Vagas de TI para Todos",
    url: "https://t.me/vagastibr",
    regiao: "Brasil e remoto",
    tipoAcesso: "Link oficial",
  },
  {
    id: "telegram-conectarh",
    titulo: "Vagas de Emprego no Brasil | ConectaRH — canal no Telegram",
    categoria: "Empregabilidade",
    descricao: "Canal extraído do Telegram de Alexandre com vagas diárias no Brasil e candidatura gratuita segundo a descrição do canal. Nunca pague para enviar currículo ou participar de processo seletivo.",
    fonte: "Telegram — ConectaRH",
    url: "https://t.me/empregos",
    regiao: "Brasil",
    tipoAcesso: "Link oficial",
  },
  {
    id: "telegram-python-brasil",
    titulo: "Python Brasil — cursos, vagas e eventos de programação",
    categoria: "Cursos gratuitos PB e Nordeste",
    descricao: "Canal extraído do Telegram de Alexandre para compartilhamento de links, cursos, vagas e eventos sobre Python. Use para estudar programação e acompanhar a comunidade; confira cada curso na página de origem.",
    fonte: "Telegram — Python Brasil",
    url: "https://t.me/pythonbrasil",
    regiao: "Online — todo o Brasil",
    tipoAcesso: "Link oficial",
  },
  {
    id: "mec-livros",
    titulo: "MEC Livros — e-books gratuitos em domínio público e licenciados",
    categoria: "E-books",
    descricao: "Biblioteca digital pública do Ministério da Educação, gratuita com login gov.br. Reúne obras em domínio público e obras com autorização dos detentores dos direitos; leitura na plataforma oficial, sem baixar material pirata de canais do Telegram.",
    fonte: "Ministério da Educação",
    url: "https://www.gov.br/mec/pt-br/acesso-a-informacao/perguntas-frequentes/mec-livros",
    regiao: "Online — todo o Brasil",
    tipoAcesso: "Link oficial",
  },
  {
    id: "evg-enap",
    titulo: "Escola Virtual de Governo (EV.G) — cursos gratuitos com certificado",
    categoria: "Cursos gratuitos PB e Nordeste",
    descricao: "Catálogo oficial da Enap com cursos online gratuitos e certificado, abertos a qualquer pessoa.",
    fonte: "Enap / Governo Federal",
    url: "https://www.escolavirtual.gov.br/",
    regiao: "Online — todo o Brasil",
    tipoAcesso: "Link oficial",
  },
  {
    id: "fundacao-bradesco",
    titulo: "Escola Virtual Fundação Bradesco — desenvolvimento pessoal e profissional",
    categoria: "Cursos gratuitos PB e Nordeste",
    descricao: "Cursos livres gratuitos a distância em produtividade, tecnologia, finanças, carreira e desenvolvimento profissional.",
    fonte: "Fundação Bradesco",
    url: "https://www.ev.org.br/areas-de-interesse/desenvolvimento-pessoal-e-profissional",
    regiao: "Online — todo o Brasil",
    tipoAcesso: "Link oficial",
  },
  {
    id: "aprenda-mais-mec",
    titulo: "Aprenda Mais (MEC) — cursos online gratuitos da Rede Federal",
    categoria: "Cursos gratuitos PB e Nordeste",
    descricao: "Plataforma oficial do MEC com cursos curtos gratuitos produzidos por institutos federais, com certificado.",
    fonte: "Ministério da Educação",
    url: "https://aprendamais.mec.gov.br",
    regiao: "Online — todo o Brasil",
    tipoAcesso: "Link oficial",
  },
  {
    id: "sebrae-cursos",
    titulo: "Sebrae — cursos online gratuitos de empreendedorismo e marketing",
    categoria: "Marketing digital",
    descricao: "Cursos gratuitos do Sebrae em marketing digital, vendas, finanças, atendimento e gestão de pequenos negócios, com certificado.",
    fonte: "Sebrae",
    url: "https://sebrae.com.br/sites/PortalSebrae/cursosonline",
    regiao: "Online — todo o Brasil",
    tipoAcesso: "Link oficial",
  },
];

export const CATEGORIAS_MATERIAIS: CategoriaMaterial[] = [
  "Editais de concursos",
  "Apostilas",
  "E-books",
  "Videoaulas",
  "Simulados",
  "Cursos gratuitos PB e Nordeste",
  "Marketing digital",
  "Empregabilidade",
];
