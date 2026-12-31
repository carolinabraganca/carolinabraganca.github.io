// Conteúdo do site: projetos, experiência, ferramentas e contato
const PROJETOS = [
  { id: 'petpad', pagina: 'petpad', nome: 'PetPad', tipo: 'Product management',
    curto: 'Fiz 8 entrevistas, recebi 67 respostas de formulário e coloquei o MVP no ar, com RICE, North Star e LGPD.' },
  { id: 'banco', pagina: 'banco-de-ideias', nome: 'Banco de Ideias', tipo: 'Automação com IA',
    curto: 'O colaborador manda a ideia por formulário, a IA avalia e o fluxo encaminha. A gestão acompanha no dashboard.' },
  { id: 'lumi', pagina: 'lumi', nome: 'Lumi', tipo: 'Agente de IA',
    curto: 'Agente de IA com RAG que responde com a regra de cada loja e passa para a equipe o que precisa de uma pessoa.' },
  { id: 'assistente', pagina: 'assistente-de-projetos', nome: 'Assistente de Projetos', tipo: 'Assistente de IA',
    curto: 'Assistente no Claude para uma dentista, com base de conhecimento e skills. Fiz do discovery ao onboarding.' },
  { id: 'nit', pagina: 'nit', nome: 'Nit', tipo: 'CRM de vendas com IA',
    curto: 'CRM de vendas com IA: pesquisa empresas, explica a nota de cada uma e escreve a primeira mensagem.' },
];

const EXPERIENCIA = [
  ['Mar 2026 – atual', 'Product Builder, Automação e IA', 'Projetos próprios e para clientes: automações, agentes de IA e CRM, do discovery ao uso.'],
  ['Jul 2024 – atual', 'Analista de Inovação', 'Prefeitura de Maricá. Trabalho entre a TI e as áreas de negócio.'],
  ['Jan 2022 – Jun 2024', 'Analista de Negócios', 'Seven Logística. Funil no Pipedrive e relatórios de receita.'],
  ['Set 2019 – Dez 2021', 'Analista de Negócios', 'CMOV. Operações, growth, vendas e produto numa startup.'],
];
const FORMACAO = [
  ['2026 – 2027', 'Pós em IA Aplicada para Negócios', 'Tera · em andamento'],
  ['2019 – 2024', 'Processos Gerenciais', 'UFF'],
  ['2012 – 2015', 'Relações Internacionais', 'LaSalle RJ'],
  ['2026', 'Certificações', 'PSPO I, PM3, Mestres da Automação, Google IA Generativa'],
];
// IA na prática: [grupo, palavras-chave, cartões]
const IA = [
  ['Entender o problema', ['Product discovery', 'Entrevistas', 'User stories', 'RICE', 'North Star', 'OKR', 'MVP', 'Roadmap'], [
    ['Soluções para problemas reais', 'Automações com IA para o que atrapalha a rotina da empresa.', 'Banco de Ideias e Assistente'],
    ['Diagnóstico de oportunidades', 'O que vale automatizar: viabilidade, complexidade, impacto e escala.', 'Banco de Ideias e Assistente'],
  ]],
  ['Construir', ['n8n', 'Make', 'Supabase', 'Gemini', 'Claude', 'Embeddings', 'Skills', 'Webhooks'], [
    ['APIs e webhooks', 'Modelos de IA ligados a banco, e-mail e sistemas.', 'Banco de Ideias'],
    ['Fluxos automatizados', 'n8n e Make com gatilhos por formulário e agenda.', 'Banco de Ideias e Lumi'],
    ['RAG', 'Documentos em trechos, embeddings e banco vetorial.', 'Lumi e Assistente'],
    ['Agentes de IA', 'Agentes que consultam dados, usam ferramentas e executam tarefas.', 'Lumi e Assistente'],
  ]],
  ['Cuidar do que está no ar', ['Prompt injection', 'LGPD', 'Alucinação', 'Revisão humana', 'Alertas', 'Relatórios', 'Onboarding'], [
    ['Avaliação de IA', 'Baterias de casos: precisão, relevância e alucinação.', '31 casos e 16 ataques na Lumi'],
    ['Segurança e governança', 'Defesa contra prompt injection e controle de acesso.', 'Banco de Ideias e Assistente'],
    ['Supervisão humana', 'Quando a decisão volta para uma pessoa.', 'Banco de Ideias, Lumi e Assistente'],
    ['Produção e monitoramento', 'No ar com alertas e relatório semanal.', 'Banco de Ideias e Lumi'],
  ]],
];
const LOGO = (n) => `logos/${n}.svg`;
const FERRAMENTAS = [ // sem logo aberto disponível: aparece a inicial
  ['n8n', 'Fluxos e agentes', LOGO('n8n')],
  ['Make', 'Automações', LOGO('make')],
  ['Claude', 'Projects e skills', LOGO('claude')],
  ['Claude Code', 'Construção com IA', LOGO('claudecode')],
  ['ChatGPT', 'Modelo de IA', LOGO('openai')],
  ['Gemini', 'Modelo de IA', LOGO('googlegemini')],
  ['Supabase', 'Busca vetorial', LOGO('supabase')],
  ['PostgreSQL', 'Banco de dados', LOGO('postgresql')],
  ['Python', 'Código', LOGO('python')],
  ['GitHub', 'Documentação', LOGO('github')],
  ['Lovable', 'Apps com IA', null],
  ['ElevenLabs', 'Agente de voz', LOGO('elevenlabs')],
  ['ManyChat', 'Chatbot', null],
  ['Pipedrive', 'Funil de vendas', null],
  ['Data Studio', 'Dashboards', LOGO('datastudio')],
  ['Jira', 'Backlog', LOGO('jira')],
  ['Notion', 'Organização', LOGO('notion')],
  ['Figma', 'Protótipo', LOGO('figma')],
];
const CONTATO = [
  ['whats', 'WhatsApp', 'https://wa.me/5521988499526?text=Ol%C3%A1%2C%20Carolina!%20Vi%20seu%20portf%C3%B3lio%20e%20quero%20conversar%20sobre%20automa%C3%A7%C3%A3o%20com%20IA.'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/carolinabraganca/'],
  ['github', 'GitHub', 'https://github.com/carolinabraganca'],
  ['mail', 'E-mail', 'mailto:carolsbraganca@gmail.com'],
];
