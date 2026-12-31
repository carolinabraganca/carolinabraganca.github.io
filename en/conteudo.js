// Textos do site em inglês. Mesma estrutura de ../conteudo.js
const PROJETOS = [
  { id: 'petpad', pagina: 'petpad', nome: 'PetPad', tipo: 'Product management',
    curto: 'I ran 8 interviews, collected 67 survey responses and took the MVP live, with RICE, a North Star metric and data privacy (LGPD).' },
  { id: 'banco', pagina: 'banco-de-ideias', nome: 'Banco de Ideias', tipo: 'AI automation',
    curto: 'Employees send ideas through a form, AI scores them and the workflow routes each one. Managers follow it all on a dashboard.' },
  { id: 'lumi', pagina: 'lumi', nome: 'Lumi', tipo: 'AI agent',
    curto: 'AI agent with RAG that answers with each store\'s rules and hands off to the team whatever needs a person.' },
  { id: 'assistente', pagina: 'assistente-de-projetos', nome: 'Project Assistant', tipo: 'AI assistant',
    curto: 'Assistant in Claude for a dentist, with a knowledge base and skills. I took it from discovery to onboarding.' },
  { id: 'nit', pagina: 'nit', nome: 'Nit', tipo: 'Sales CRM with AI',
    curto: 'Sales CRM with AI: it researches companies, explains each score and writes the first message.' },
];

const EXPERIENCIA = [
  ['Mar 2026 – present', 'Product Builder, Automation and AI', 'My own projects and client work: automations, AI agents and a CRM, from discovery to daily use.'],
  ['Jul 2024 – present', 'Innovation Analyst', 'Maricá City Hall. I work between IT and the business areas.'],
  ['Jan 2022 – Jun 2024', 'Business Analyst', 'Seven Logística. Sales funnel in Pipedrive and revenue reports.'],
  ['Sep 2019 – Dec 2021', 'Business Analyst', 'CMOV. Operations, growth, sales and product at a startup.'],
];
const FORMACAO = [
  ['2026 – 2027', 'Postgraduate Degree in Applied AI for Business', 'Tera · in progress'],
  ['2019 – 2024', 'Associate Degree in Management Processes', 'UFF'],
  ['2012 – 2015', 'Bachelor\'s Degree in International Relations', 'LaSalle RJ'],
  ['2026', 'Certifications', 'PSPO I, PM3, Mestres da Automação, Google Generative AI'],
];
const IA = [
  ['Understand the problem', ['Product discovery', 'Interviews', 'User stories', 'RICE', 'North Star', 'OKR', 'MVP', 'Roadmap'], [
    ['Solutions to real problems', 'AI automations for what gets in the way of a company\'s routine.', 'Banco de Ideias and Project Assistant'],
    ['Opportunity assessment', 'What is worth automating: feasibility, complexity, impact and scale.', 'Banco de Ideias and Project Assistant'],
  ]],
  ['Build', ['n8n', 'Make', 'Supabase', 'Gemini', 'Claude', 'Embeddings', 'Skills', 'Webhooks'], [
    ['APIs and webhooks', 'AI models connected to databases, email and other systems.', 'Banco de Ideias'],
    ['Automated workflows', 'n8n and Make, triggered by forms and schedules.', 'Banco de Ideias and Lumi'],
    ['RAG', 'Documents split into chunks, embeddings and a vector database.', 'Lumi and Project Assistant'],
    ['AI agents', 'Agents that look up data, use tools and carry out tasks.', 'Lumi and Project Assistant'],
  ]],
  ['Take care of what is live', ['Prompt injection', 'Data privacy (LGPD)', 'Hallucination', 'Human review', 'Alerts', 'Reports', 'Onboarding'], [
    ['AI evaluation', 'Test suites for accuracy, relevance and hallucination.', '31 cases and 16 attacks in Lumi'],
    ['Security and governance', 'Protection against prompt injection, and access control.', 'Banco de Ideias and Project Assistant'],
    ['Human oversight', 'When the decision goes back to a person.', 'Banco de Ideias, Lumi and Project Assistant'],
    ['Production and monitoring', 'Live, with alerts and a weekly report.', 'Banco de Ideias and Lumi'],
  ]],
];
const LOGO = (n) => `../logos/${n}.svg`;
const FERRAMENTAS = [
  ['n8n', 'Workflows and agents', LOGO('n8n')],
  ['Make', 'Automations', LOGO('make')],
  ['Claude', 'Projects and skills', LOGO('claude')],
  ['Claude Code', 'Building with AI', LOGO('claudecode')],
  ['ChatGPT', 'AI model', LOGO('openai')],
  ['Gemini', 'AI model', LOGO('googlegemini')],
  ['Supabase', 'Vector search', LOGO('supabase')],
  ['PostgreSQL', 'Database', LOGO('postgresql')],
  ['Python', 'Code', LOGO('python')],
  ['GitHub', 'Documentation', LOGO('github')],
  ['Lovable', 'AI-built apps', null],
  ['ElevenLabs', 'Voice agent', LOGO('elevenlabs')],
  ['ManyChat', 'Chatbot', null],
  ['Pipedrive', 'Sales funnel', null],
  ['Data Studio', 'Dashboards', LOGO('datastudio')],
  ['Jira', 'Backlog', LOGO('jira')],
  ['Notion', 'Organization', LOGO('notion')],
  ['Figma', 'Prototyping', LOGO('figma')],
];
const CONTATO = [
  ['whats', 'WhatsApp', 'https://wa.me/5521988499526?text=Hi%20Carolina!%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk.'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/carolinabraganca/'],
  ['github', 'GitHub', 'https://github.com/carolinabraganca'],
  ['mail', 'Email', 'mailto:carolsbraganca@gmail.com'],
];
