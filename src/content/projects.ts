import type { Course, Project } from '@/types'
import { courseBySlug, courses } from './courses'

// Source: docs/CONTEUDO.md › Projetos + projetos do LinkedIn (2026-12-08). Client work only goes public with authorization and no real data.
export const projects: Project[] = [
  {
    slug: 'pedidos-aws',
    title: 'Pedidos na AWS',
    kind: 'Back-end orientado a eventos (demo)',
    description:
      'Pedidos feitos para não se perderem nem duplicarem quando uma parte falha: outbox, filas SQS com DLQ e consumidores idempotentes, com infraestrutura em Terraform. Num incidente provocado, 30 pedidos pararam na DLQ e, reprocessada, 40 de 40 ficaram confirmados.',
    status: 'codigo-aberto',
    year: 2026,
    url: 'https://github.com/kalefidev/pedidos-aws',
    repo: 'https://github.com/kalefidev/pedidos-aws',
    image: '/images/projects/pedidos-aws.jpg',
    stack: ['TypeScript', 'AWS Lambda', 'DynamoDB', 'SNS/SQS', 'Cognito', 'Terraform'],
    courses: ['aws-cloud'],
    isClientWork: false,
  },
  {
    slug: 'carteira-digital-api',
    title: 'Carteira digital',
    kind: 'API e banco de dados (demo, dinheiro fictício)',
    description:
      'Depósito, transferência, estorno e extrato com o saldo certo mesmo com requisições simultâneas: partidas dobradas, travas em ordem fixa e idempotência em SQL escrito à mão. Em 1 milhão de lançamentos (banco local, cache quente), o extrato de até 1 ano atrás foi de 145,2 ms para 0,094 ms.',
    status: 'no-ar',
    year: 2026,
    url: 'https://carteira-digital-api-nu.vercel.app/docs',
    repo: 'https://github.com/kalefidev/carteira-digital-api',
    image: '/images/projects/carteira-digital-api.jpg',
    stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'ECS Fargate', 'Terraform'],
    courses: ['sql-e-banco-de-dados'],
    isClientWork: false,
  },
  {
    slug: 'mcp-postgres-leitura',
    title: 'MCP Postgres leitura',
    kind: 'Servidor MCP (demo)',
    description:
      'Deixa um assistente consultar um PostgreSQL sem poder alterar dados nem ler o que não foi liberado: papel só de leitura, transação READ ONLY e o parser do próprio PostgreSQL. Funciona por stdio ou por HTTP com login OAuth.',
    status: 'codigo-aberto',
    year: 2026,
    url: 'https://github.com/kalefidev/mcp-postgres-leitura',
    repo: 'https://github.com/kalefidev/mcp-postgres-leitura',
    image: '/images/projects/mcp-postgres-leitura.jpg',
    stack: ['TypeScript', 'MCP', 'PostgreSQL', 'AWS Lambda', 'Cognito'],
    courses: ['sql-e-banco-de-dados'],
    isClientWork: false,
  },
  {
    slug: 'atendente-ia',
    title: 'Atendente com IA',
    kind: 'Agente de IA para WhatsApp (demo)',
    description:
      'Atendente da loja Ateliê Vela: responde políticas citando a fonte (busca semântica com pgvector), consulta produtos e pedidos por um servidor MCP próprio, só grava pedido depois do "sim" do cliente e passa a conversa para uma pessoa no painel. Medido por evals automatizados: 96,43% de 84 checagens em 40 conversas.',
    status: 'no-ar',
    year: 2026,
    url: 'https://atendente-ia-coral.vercel.app',
    repo: 'https://github.com/kalefidev/atendente-ia',
    image: '/images/projects/atendente-ia.jpg',
    stack: ['TypeScript', 'Vercel AI SDK', 'MCP', 'Next.js', 'PostgreSQL', 'pgvector', 'n8n', 'Evolution API'],
    courses: ['automacao-n8n', 'engenharia-de-software-com-ia'],
    isClientWork: false,
  },
  {
    slug: 'loja-pedidos',
    title: 'Ateliê Vela',
    kind: 'Loja full stack (demo)',
    description:
      'Loja fictícia de velas com catálogo, carrinho, login, checkout, "meus pedidos" e painel de admin com controle de estoque. Design system no Storybook, testes unitários, de integração e e2e, e CI/CD com Docker.',
    status: 'no-ar',
    year: 2026,
    url: 'https://loja-pedidos-opal.vercel.app',
    repo: 'https://github.com/kalefidev/loja-pedidos',
    image: '/images/projects/loja-pedidos.jpg',
    stack: ['TypeScript', 'React', 'Express', 'Prisma', 'PostgreSQL', 'Storybook', 'Playwright', 'Docker'],
    courses: ['trilha-full-stack-typescript'],
    isClientWork: false,
  },
  {
    slug: 'coletor-precos',
    title: 'Coletor de preços',
    kind: 'Pipeline de dados (demo)',
    description:
      'Coleta todo dia o catálogo de dois sites feitos para treino de coleta, guarda o histórico de preço em PostgreSQL e publica tudo numa API com painel de gráficos.',
    status: 'no-ar',
    year: 2026,
    url: 'https://coletor-precos.vercel.app/painel/',
    repo: 'https://github.com/kalefidev/coletor-precos',
    image: '/images/projects/coletor-precos.jpg',
    stack: ['Python', 'Playwright', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Docker'],
    courses: ['sql-e-banco-de-dados'],
    isClientWork: false,
  },
  {
    slug: 'helpdesk-java',
    title: 'Helpdesk',
    kind: 'Sistema de chamados (demo)',
    description:
      'Chamados de TI com SLA por prioridade: API em Spring Boot, front em Angular e um worker em .NET que consome eventos do RabbitMQ. Métricas no Grafana e deploy local em Kubernetes.',
    status: 'codigo-aberto',
    year: 2026,
    url: 'https://github.com/kalefidev/helpdesk-java',
    repo: 'https://github.com/kalefidev/helpdesk-java',
    image: '/images/projects/helpdesk-java.jpg',
    stack: ['Java', 'Spring Boot', 'Angular', '.NET', 'RabbitMQ', 'Kubernetes'],
    isClientWork: false,
  },
  {
    slug: 'sistema-clinica',
    title: 'Sistema de clínica',
    kind: 'APIs, RAG e RPA (demo)',
    description:
      'Quatro projetos que se conectam numa clínica fictícia: API de agendamentos sem reserva dupla, a mesma API serverless na AWS, um assistente que responde citando a fonte e um robô que importa planilhas e PDFs.',
    status: 'no-ar',
    year: 2026,
    url: 'https://clinica-api-theta.vercel.app/docs',
    repo: 'https://github.com/kalefidev/clinica-api',
    image: '/images/projects/sistema-clinica.jpg',
    stack: ['Node.js', 'MongoDB', 'AWS Lambda', 'DynamoDB', 'Python', 'FastAPI', 'LangChain'],
    courses: ['aws-cloud'],
    isClientWork: false,
  },
  {
    slug: 'casa-smell',
    title: 'Casa Smell',
    kind: 'Catálogo + automação',
    description:
      'Catálogo de perfumes com quiz olfativo e estoque de mais de 70 itens atualizado por um bot de WhatsApp, sem mexer no site.',
    status: 'no-ar',
    url: 'https://casa-smell.casa-smell.workers.dev',
    image: '/images/projects/casa-smell.jpg',
    stack: ['n8n', 'WhatsApp'],
    courses: ['automacao-n8n'],
    isClientWork: true,
  },
  {
    slug: 'neovian-os',
    title: 'NeoVian OS',
    kind: 'Sistema (CRM sob medida)',
    description:
      'CRM feito sob medida para a Neovian, com login, níveis de acesso por perfil e back-end no Supabase ligado aos processos da empresa.',
    status: 'no-ar',
    stack: ['Supabase'],
    courses: ['sql-e-banco-de-dados'],
    isClientWork: true,
  },
  {
    slug: 'site-imobiliario-ia',
    title: 'Site imobiliário com IA (Residencial Aurora)',
    kind: 'Site',
    description:
      'Fachada interativa: escolhe o andar, a câmera voa até a maquete da unidade e entra em cada ambiente, com transições em vídeo e visita agendada pelo WhatsApp.',
    status: 'no-ar',
    url: 'https://site-ap-alpha.vercel.app',
    image: '/images/projects/site-imobiliario-ia.jpg',
    stack: ['Three.js', 'JavaScript'],
    isClientWork: false,
  },
  {
    slug: 'dev-tools-library',
    title: 'Dev Tools Library',
    kind: 'Catálogo para devs',
    description:
      '300 ferramentas de programação em 8 áreas, com métricas reais do GitHub e do npm, busca, comparação e um mapa em pixel art pra explorar. Em português e inglês.',
    status: 'em-desenvolvimento',
    url: 'https://biblioteca.kaiquecalefi.online',
    image: '/images/projects/dev-tools-library.jpg',
    stack: ['APIs do GitHub e do npm'],
    isClientWork: false,
  },
  {
    slug: 'chamusco',
    title: 'Chamusco',
    kind: 'Site de restaurante (demo)',
    description:
      'Site de um bistrô de brasa (restaurante fictício, feito pra demonstração): destaques com preço, cardápio, galeria e reserva de mesa que chega pronta no WhatsApp.',
    status: 'no-ar',
    url: 'https://chamusco-demo.vercel.app',
    image: '/images/projects/chamusco.jpg',
    stack: [],
    courses: ['html-e-css'],
    isClientWork: false,
  },
  {
    slug: 'cardapio-comanda',
    title: 'Cardápio-comanda',
    kind: 'Cardápio digital (demo)',
    description:
      'Cardápio no celular em que cada prato tem uma pilha de fotos pra folhear. O cliente monta a comanda e o garçom lê um QR que manda o pedido pra cozinha pelo WhatsApp.',
    status: 'no-ar',
    url: 'https://cardapio-comanda.vercel.app/r/demo',
    image: '/images/projects/cardapio-comanda.jpg',
    stack: [],
    courses: ['html-e-css'],
    isClientWork: false,
  },
  {
    slug: 'neofy',
    title: 'Neofy',
    kind: 'SaaS de prospecção',
    description:
      'Acha negócios da cidade que ainda não têm site e entrega o lead com a mensagem de abordagem pronta e um prompt para criar o site, com análise feita pela API do Gemini. A lista de espera está no ar; o app, em construção.',
    status: 'em-desenvolvimento',
    url: 'https://neofy.pages.dev',
    image: '/images/projects/neofy.jpg',
    stack: ['Gemini API'],
    courses: ['sql-e-banco-de-dados'],
    isClientWork: false,
  },
  {
    slug: 'prospector-automatico',
    title: 'Prospector automático',
    kind: 'Automação (n8n + IA)',
    description:
      'Prospecção no WhatsApp com IA: leads do Google Maps raspados num servidor Linux com Docker, disparo com limite diário pela Evolution API, a IA trata objeções e eu assumo pelo Telegram quando o lead esquenta.',
    status: 'no-ar',
    stack: ['n8n', 'Docker', 'Linux', 'Evolution API'],
    courses: ['automacao-n8n'],
    isClientWork: false,
  },
  {
    slug: 'atendimento-clinica',
    title: 'Atendimento de Clínica',
    kind: 'Bot de WhatsApp',
    description:
      'Bot que atende os pacientes de uma clínica real como um funcionário: responde com base nos dados da clínica (RAG), consulta horários, marca no Google Calendar e passa para um atendente humano quando precisa.',
    status: 'no-ar',
    stack: ['n8n', 'OpenAI', 'RAG', 'Supabase', 'Evolution API'],
    courses: ['automacao-n8n'],
    isClientWork: true,
  },
  {
    slug: 'portfolio-3d',
    title: 'Portfólio 3D',
    kind: 'Site (este portfólio)',
    description:
      'Este site: um arquivo 3D interativo em que cada peça da espiral é um curso e os projetos apontam de volta para eles, com índice, versão sem 3D e contato pelo WhatsApp.',
    status: 'no-ar',
    stack: ['Next.js', 'React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
    courses: ['html-e-css', 'logica-de-programacao'],
    isClientWork: false,
  },
]

export const projectStatusLabels: Record<Project['status'], string> = {
  'no-ar': 'No ar',
  'codigo-aberto': 'Código aberto',
  'em-desenvolvimento': 'Em desenvolvimento',
  conceito: 'Conceito',
}

/** `projeto-<slug>`: id of the row in the projects list (the chips of the piece overlay point to it). */
export const projectId = (slug: string) => `projeto-${slug}`

// The link can be declared on either side (Course.projects or Project.courses).
export const projectsForCourse = (courseSlug: string): Project[] => {
  const fromCourse = courseBySlug(courseSlug)?.projects ?? []
  return projects.filter((p) => fromCourse.includes(p.slug) || p.courses?.includes(courseSlug))
}

export const coursesForProject = (projectSlug: string): Course[] => {
  const fromProject = projects.find((p) => p.slug === projectSlug)?.courses ?? []
  return courses.filter((c) => fromProject.includes(c.slug) || c.projects?.includes(projectSlug))
}
