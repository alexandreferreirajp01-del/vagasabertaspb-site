export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  paragraphs: string[];
}

export const POSTS: Post[] = [
  {
    slug: "erros-que-eliminam-curriculo",
    title: "3 erros que eliminam seu currículo em 10 segundos",
    excerpt:
      "Recrutadores fazem uma primeira leitura muito rápida. Veja os erros mais comuns que tiram candidatos da seleção antes da entrevista.",
    date: "2026-12-30",
    paragraphs: [
      "Quem seleciona currículos em empresas que recebem centenas de candidaturas faz uma primeira triagem em poucos segundos. Nessa leitura rápida, o recrutador procura três coisas: o cargo pretendido, a experiência mais recente e um contato válido. Se qualquer um desses itens estiver escondido, confuso ou errado, o currículo costuma ser descartado sem segunda chance.",
      "O primeiro erro é não deixar claro o cargo pretendido. Currículo genérico, sem título ou com objetivo vago como “busco uma oportunidade”, obriga o recrutador a adivinhar onde você se encaixa — e ele não vai adivinhar. Escreva logo abaixo do nome a função que você procura, por exemplo “Auxiliar Administrativo” ou “Vendedora”, e adapte esse título para cada vaga.",
      "O segundo erro é o contato desatualizado ou incompleto. Número de WhatsApp sem o nono dígito, e-mail com erro de digitação e caixa postal cheia fazem a empresa desistir de chamar. Confira o telefone dígito por dígito, use um e-mail profissional com seu nome e mantenha o WhatsApp com foto e nome identificados.",
      "O terceiro erro é excesso de informação irrelevante: cursos antigos sem relação com a vaga, experiências de dez anos atrás detalhadas e textos longos em fonte pequena. O ideal é uma página, no máximo duas, com experiências recentes descritas em tópicos curtos e resultados concretos. Currículo bom é o que o recrutador entende em dez segundos — e quer continuar lendo.",
    ],
  },
  {
    slug: "como-se-preparar-entrevista-emprego",
    title: "Como se preparar para a entrevista de emprego",
    excerpt:
      "Pesquisa sobre a empresa, respostas ensaiadas e pontualidade: o roteiro simples que aumenta suas chances de aprovação.",
    date: "2026-12-30",
    paragraphs: [
      "A entrevista começa antes de você entrar na sala. Pesquise o que a empresa faz, onde fica, quais produtos ou serviços oferece e, se possível, quem vai entrevistar. Quem demonstra conhecer a empresa passa a impressão de interesse real pela vaga, e não de alguém que enviou currículo para qualquer lugar.",
      "Prepare respostas curtas para as perguntas clássicas: fale sobre você, por que quer esta vaga, quais são seus pontos fortes e um ponto a melhorar. Use exemplos reais da sua experiência em vez de frases prontas. Se não tem experiência formal, fale de trabalhos informais, cursos e responsabilidades que já assumiu — o que conta é mostrar que você sabe fazer ou aprende rápido.",
      "Cuide do básico que muita gente negligencia: chegue com antecedência, leve documento e uma cópia impressa do currículo, desligue o celular e vista-se de forma adequada ao ambiente da empresa. Ao final, agradeça a oportunidade e pergunte quais são os próximos passos do processo. Educação e pontualidade são avaliadas tanto quanto a experiência.",
    ],
  },
  {
    slug: "vaga-home-office-como-identificar-golpe",
    title: "Vaga home office: como identificar golpe antes de cair",
    excerpt:
      "Empresa séria nunca cobra taxa do candidato. Aprenda os sinais de fraude em vagas remotas e proteja seus dados.",
    date: "2026-12-30",
    paragraphs: [
      "Com o crescimento das vagas remotas, cresceram também os golpes que usam o nome de empresas conhecidas. O sinal mais claro de fraude é qualquer cobrança: taxa de cadastro, compra de kit, curso obrigatório pago ou depósito para “liberar o acesso” ao trabalho. Empresa legítima não cobra nada de quem está se candidatando.",
      "Desconfie também de promessas exageradas: salário muito acima do mercado para função simples, contratação imediata sem entrevista e contato apenas por números pessoais de WhatsApp com foto de empresa. Verifique se a vaga existe na página oficial da empresa ou em plataforma reconhecida de recrutamento, como a Gupy, e candidate-se por lá.",
      "Nunca envie foto de documentos, dados bancários ou códigos recebidos por SMS antes de confirmar a identidade da empresa. Na Vagas Abertas PB, as vagas home office são conferidas na página oficial de candidatura antes da publicação, com prazo de inscrições visível. Se algo parecer bom demais para ser verdade, pare, verifique a fonte e só então envie seu currículo.",
    ],
  },
  {
    slug: "curriculo-primeiro-emprego-sem-experiencia",
    title: "Currículo para o primeiro emprego: o que colocar sem experiência",
    excerpt:
      "Sem experiência formal, destaque formação, cursos, trabalhos informais e habilidades que a empresa realmente valoriza.",
    date: "2026-12-30",
    paragraphs: [
      "Quem busca o primeiro emprego costuma travar na hora de montar o currículo por achar que não tem nada para colocar. Tem, sim: formação escolar, cursos livres, trabalhos informais, ajuda em negócio da família, voluntariado e habilidades com computador e atendimento ao público são experiências válidas quando descritas com honestidade.",
      "Estruture o currículo com nome, cargo pretendido, contato, um resumo de duas linhas, formação, cursos e experiências — mesmo informais — com o que você fazia em cada uma. Quem ajudou numa loja da família, por exemplo, pode escrever que atendia clientes, organizava estoque e operava caixa. Isso é experiência de verdade.",
      "Programas de jovem aprendiz e estágio são a porta de entrada mais comum e valorizam justamente quem está estudando. Mantenha os estudos em dia, faça cursos gratuitos online com certificado e candidate-se às vagas certas para o seu perfil. O primeiro emprego costuma vir para quem se apresenta bem e demonstra vontade de aprender.",
    ],
  },
  {
    slug: "concurso-publico-como-comecar-estudar",
    title: "Concurso público: como começar a estudar do zero",
    excerpt:
      "Edital, cronograma e revisão: o passo a passo para sair do zero e estudar com constância até a prova.",
    date: "2026-12-30",
    paragraphs: [
      "O primeiro passo para estudar para concurso é escolher um edital-alvo e ler o documento inteiro: cargos, requisitos, matérias, peso de cada disciplina e data da prova. Estudar sem edital é estudar no escuro. Se o concurso ainda não abriu, use o edital anterior do mesmo órgão como referência.",
      "Com as matérias definidas, monte um cronograma realista com o tempo que você realmente tem. Duas horas por dia, todos os dias, valem mais do que oito horas num domingo só. Alterne disciplinas, resolva questões de provas anteriores da mesma banca e revise o que errou — é na revisão que o conteúdo se fixa.",
      "Cuide também da parte prática: inscrição feita no prazo, taxa paga pelo canal oficial, local de prova conferido com antecedência e documento válido separado. Na Vagas Abertas PB publicamos concursos e seleções com prazo conferido na fonte oficial para você não perder nenhuma oportunidade por distração.",
    ],
  },
  {
    slug: "whatsapp-profissional-busca-emprego",
    title: "WhatsApp profissional: como usar a seu favor na busca de emprego",
    excerpt:
      "Foto, nome, mensagem de apresentação e horário certo: pequenos cuidados que fazem a empresa responder seu currículo.",
    date: "2026-12-30",
    paragraphs: [
      "Grande parte das contratações em João Pessoa começa com um currículo enviado pelo WhatsApp. Por isso, seu perfil precisa transmitir profissionalismo: foto clara do rosto, nome completo e um recado simples. Foto de festa, nome com apelido ou perfil sem foto fazem o recrutador hesitar antes mesmo de abrir o arquivo.",
      "Ao enviar o currículo, escreva uma mensagem curta de apresentação: seu nome, a vaga pretendida e sua experiência resumida em uma linha. Envie o arquivo em PDF com seu nome no nome do arquivo, por exemplo “Curriculo-Maria-Silva.pdf”. Evite mandar apenas “oi” e esperar resposta, ou enviar vários áudios longos sem se apresentar.",
      "Respeite o horário comercial, não insista com mensagens repetidas no mesmo dia e responda rápido quando a empresa chamar. Se for chamado para entrevista, confirme presença e chegue no horário. No mercado de trabalho local, reputação se constrói nesses detalhes — e é ela que faz seu nome ser lembrado na próxima vaga.",
    ],
  },
  {
    slug: "profissoes-que-mais-contratam-brasil",
    title: "As profissões que mais contratam no Brasil",
    excerpt: "Carrossel publicado no Instagram @vagasabertaspb com as áreas que mais geram vagas formais, segundo dados do Novo Caged/MTE.",
    date: "2026-12-30",
    paragraphs: [
      "O carrossel publicado no Instagram @vagasabertaspb em 30/12/2026 reuniu as profissões que mais contratam no Brasil com base nos dados oficiais do Novo Caged, do Ministério do Trabalho e Emprego. Áreas de serviços, comércio, alimentação, logística e atendimento seguem entre as que mais abrem vagas formais no país.",
      "Para quem procura emprego em João Pessoa e na Paraíba, a dica é mirar nas funções com maior volume de contratação e manter o currículo atualizado para essas áreas. Acompanhe as vagas novas todos os dias aqui no site e no Instagram @vagasabertaspb.",
    ],
  },
  {
    slug: "vagas-home-office-fechando-janeiro-2027",
    title: "5 vagas home office fechando em janeiro de 2027",
    excerpt: "Lista publicada no Instagram @vagasabertaspb com links oficiais de candidatura: BIP Brasil, Hitss, Compass UOL, Eurofarma e Algar.",
    date: "2026-12-30",
    paragraphs: [
      "O carrossel de vagas publicado no Instagram @vagasabertaspb em 30/12/2026 reuniu 5 vagas home office com inscrições fechando em janeiro de 2027, todas conferidas nas páginas oficiais das empresas na Gupy.",
      "BIP Brasil — Desenvolvedora IA/RPA Pleno, inscrições até 04/01/2027: https://vemprabip.gupy.io/jobs/12844661. Hitss Brasil — Arquiteto de Soluções Multicloud PL, até 11/01/2027: https://globalhitss.gupy.io/jobs/12879266. Compass UOL — Desenvolvedor Salesforce Sênior, até 11/01/2027: https://compass.gupy.io/jobs/12842334. Eurofarma — Auxiliar de Escritório PcD, até 12/01/2027: https://comercialeurofarma.gupy.io/jobs/12996867. Algar — Analista de Exposição e Testes Pleno, até 15/01/2027: https://algar.gupy.io/jobs/13075748.",
      "Candidate-se somente pelos links oficiais acima e confira o prazo na página de cada vaga antes de enviar o currículo.",
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
