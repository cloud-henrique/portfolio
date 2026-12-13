export type Locale = 'pt' | 'en'

export const SITE_URL = 'https://www.claudiohenrique.dev.br'

export const profile = {
  name: 'Claudio Henrique',
  displayName: 'Cláudio Henrique',
  role: 'Fullstack Developer',
  email: 'contato@claudiohenrique.dev.br',
  github: 'https://github.com/cloud-henrique',
  linkedin: 'https://linkedin.com/in/cloud-henrique',
  location: 'Juiz de Fora, MG, Brasil',
}

export interface Metric {
  value: string
  label: string
}

export interface CaseStudy {
  title: string
  subtitle: string
  status: string
  description: string
  outcome?: string
  role: string
  highlights: string[]
  stack: string[]
  metrics?: Metric[]
  metricsNote?: string
  href?: string
  linkLabel?: string
  image?: { src: string; alt: string; width: number; height: number }
}

export interface Experience {
  title: string
  company: string
  period: string
  mode?: string
  description: string
  highlights: string[]
  stack?: string[]
}

export interface SiteContent {
  locale: Locale
  htmlLang: string
  path: string
  meta: {
    title: string
    description: string
    ogLocale: string
    keywords: string[]
  }
  nav: {
    links: { title: string; href: string }[]
    home: string
    skipToContent: string
    openMenu: string
    closeMenu: string
    toggleTheme: string
    languageSwitch: { href: string; label: string; ariaLabel: string; hrefLang: string }
  }
  hero: {
    eyebrow: string
    title: string
    description: string
    primaryCta: string
    secondaryCta: string
    factsTitle: string
    facts: { label: string; value: string }[]
  }
  about: {
    eyebrow: string
    title: string
    paragraphs: string[]
    portraitAlt: string
  }
  stack: {
    eyebrow: string
    title: string
    description: string
    groups: { title: string; items: string[] }[]
  }
  cases: {
    eyebrow: string
    title: string
    description: string
    roleLabel: string
    outcomeLabel: string
    highlightsLabel: string
    stackLabel: string
    items: CaseStudy[]
  }
  experience: {
    eyebrow: string
    title: string
    description: string
    stackLabel: string
    items: Experience[]
  }
  workflow: {
    eyebrow: string
    title: string
    description: string
    aiNote: string
    steps: { title: string; description: string }[]
  }
  contact: {
    eyebrow: string
    title: string
    description: string
    emailCta: string
    cvCta: string
    cvUrl?: string
  }
  footer: string
}

const NINA_STAGING_URL = 'https://staging.ninalanches.com.br'

const ninaImage = {
  src: '/static/img/nina-lanches.jpg',
  width: 750,
  height: 1624,
}

const pt: SiteContent = {
  locale: 'pt',
  htmlLang: 'pt-BR',
  path: '/',
  meta: {
    title: 'Cláudio Henrique | Fullstack Developer',
    description:
      'Desenvolvedor fullstack com 5+ anos de experiência em Angular, Laravel e Next.js. Sistemas web de ponta a ponta: frontend, backend, banco de dados, infraestrutura e integrações.',
    ogLocale: 'pt_BR',
    keywords: ['desenvolvedor fullstack', 'Angular', 'Laravel', 'Next.js', 'PHP', 'TypeScript', 'Docker', 'freelancer'],
  },
  nav: {
    links: [
      { title: 'Sobre', href: '#about' },
      { title: 'Stack', href: '#stack' },
      { title: 'Cases', href: '#cases' },
      { title: 'Experiência', href: '#experience' },
      { title: 'Como trabalho', href: '#workflow' },
      { title: 'Contato', href: '#contact' },
    ],
    home: 'Ir para o início',
    skipToContent: 'Pular para o conteúdo',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    toggleTheme: 'Alternar tema escuro',
    languageSwitch: { href: '/en', label: 'EN', ariaLabel: 'Read in English', hrefLang: 'en' },
  },
  hero: {
    eyebrow: 'Fullstack Developer',
    title: 'Desenvolvo sistemas web de ponta a ponta, do levantamento ao deploy.',
    description:
      'Desenvolvedor fullstack com 5+ anos de experiência. Trabalho com Angular, Laravel e Next.js e também cuido de banco de dados, infraestrutura e integrações com APIs externas.',
    primaryCta: 'Ver cases',
    secondaryCta: 'Entrar em contato',
    factsTitle: 'Em resumo',
    facts: [
      { label: 'Experiência', value: '5+ anos com sistemas em produção' },
      { label: 'Localização', value: 'Juiz de Fora/MG · remoto' },
      { label: 'Aberto a', value: 'Vagas CLT ou PJ e projetos freelance' },
    ],
  },
  about: {
    eyebrow: 'Sobre',
    title: 'De frontend a responsável técnico pela plataforma.',
    paragraphs: [
      'Desenvolvo software profissionalmente desde 2021. Comecei em startups de delivery, gestão de pessoas e saúde animal, com React, React Native e Next.js.',
      'Hoje trabalho em uma healthtech de gestão de cuidados com idosos. Entrei no frontend e, desde o fim de 2024, sou o único responsável técnico da plataforma: frontend em Angular, backend em Laravel, banco MySQL, deploy com Docker e integrações com serviços externos.',
      'Também sou sócio da Pulsatrix Apps, onde desenvolvo produtos sob medida para pequenos negócios, como o sistema de pedidos da Nina Lanches.',
    ],
    portraitAlt: 'Retrato de Cláudio Henrique',
  },
  stack: {
    eyebrow: 'Stack',
    title: 'Ferramentas que uso.',
    description: 'Do navegador ao servidor, incluindo as integrações entre eles.',
    groups: [
      { title: 'Frontend', items: ['Angular', 'Angular Material', 'TypeScript', 'Next.js', 'React', 'Tailwind CSS'] },
      {
        title: 'Backend',
        items: ['Laravel', 'PHP', 'APIs REST', 'Filas e jobs', 'Webhooks', 'WebSockets (Reverb, Pusher)'],
      },
      { title: 'Dados', items: ['MySQL', 'PostgreSQL', 'Supabase'] },
      { title: 'Infraestrutura', items: ['Docker', 'Linux/VPS', 'Coolify', 'GitHub Actions', 'Cloudflare R2'] },
      {
        title: 'Integrações e automação',
        items: ['WhatsApp Cloud API (Meta)', 'API do Banco Inter', 'ZapSign', 'Google OAuth', 'n8n'],
      },
      {
        title: 'Qualidade e workflow',
        items: ['Git', 'Pest', 'Vitest', 'Playwright', 'Spec-driven development', 'Claude Code e Codex'],
      },
    ],
  },
  cases: {
    eyebrow: 'Cases',
    title: 'O que já construí.',
    description:
      'Dois projetos em produção: um produto completo feito por mim e a plataforma que mantenho no dia a dia.',
    roleLabel: 'Minha atuação',
    outcomeLabel: 'Resultado',
    highlightsLabel: 'Destaques técnicos',
    stackLabel: 'Stack',
    items: [
      {
        title: 'Nina Lanches',
        subtitle: 'Sistema de pedidos online para uma lanchonete',
        status: 'Em produção',
        description:
          'Plataforma própria de pedidos que substituiu o atendimento manual pelo WhatsApp. O cliente monta o pedido no cardápio online e acompanha o status. A loja recebe o pedido na hora, imprime a comanda na impressora térmica e gerencia a fila da cozinha pelo celular.',
        outcome:
          'Antes, o dono anotava cada pedido à mão e passava boa parte do expediente respondendo ajustes e perguntas como "já saiu para entrega?". Hoje o cliente faz e acompanha o pedido sozinho.',
        role: 'Projeto feito inteiramente por mim, pela Pulsatrix Apps: levantamento com o cliente, arquitetura, backend, frontend, infraestrutura e deploy. A integração com o Mercado Pago está em andamento.',
        highlights: [
          'Pedidos e status em tempo real com Laravel Reverb (WebSockets)',
          'Filas e jobs para notificações push a clientes e operadores',
          'Impressão da comanda em ESC/POS via Bluetooth, direto do navegador',
          'Login com Google e imagens do cardápio no Cloudflare R2',
          'Staging e produção separados, com deploy automático no Coolify',
          'Testes com Pest, Vitest e Playwright e CI no GitHub Actions',
        ],
        stack: ['Laravel 13', 'Angular 21', 'PostgreSQL', 'Laravel Reverb', 'Docker', 'Coolify'],
        metrics: [
          { value: '350+', label: 'pedidos entregues' },
          { value: '270+', label: 'clientes atendidos' },
          { value: '3', label: 'semanas em produção' },
        ],
        metricsNote: 'Números de dezembro de 2026.',
        href: NINA_STAGING_URL,
        linkLabel: 'Ver demonstração',
        image: { ...ninaImage, alt: 'Cardápio da Nina Lanches no celular, com lanches, descrições e preços' },
      },
      {
        title: 'Plataforma de gestão de cuidados',
        subtitle: 'Healthtech · emprego atual',
        status: 'Case profissional',
        description:
          'Plataforma web para gestão de cuidados com idosos, usada por cerca de 100 cuidadores ativos. Sou o único responsável técnico desde o fim de 2024.',
        role: 'Desenvolvimento e sustentação de ponta a ponta: frontend em Angular, backend em Laravel, banco MySQL, integrações e deploy em VPS com Docker.',
        highlights: [
          'Integração própria com a API oficial do WhatsApp (Meta), sem intermediários como Twilio: um chat no estilo WhatsApp Web dentro do sistema, com webhooks, filas e WebSockets',
          'Conciliação bancária com a API oficial do Banco Inter: Pix e boletos feitos no internet banking aparecem sozinhos nas contas a pagar e receber e na movimentação bancária',
          'Assinatura eletrônica de documentos com ZapSign e automação de processos com n8n',
          'Levantamento de requisitos direto com a equipe de operação, sem intermediários técnicos',
        ],
        stack: ['Angular', 'Laravel', 'PHP', 'MySQL', 'Docker', 'n8n'],
      },
    ],
  },
  experience: {
    eyebrow: 'Experiência',
    title: 'Onde trabalhei.',
    description: 'Histórico resumido, do mais recente ao mais antigo.',
    stackLabel: 'Stack',
    items: [
      {
        title: 'Desenvolvedor Fullstack',
        company: 'Cia Cuidadores',
        period: 'dez/2024 — atualmente',
        mode: 'Remoto',
        description:
          'Único responsável técnico pela plataforma de gestão de cuidados com idosos desde a saída do desenvolvedor backend.',
        highlights: [
          'Integração do zero com a WhatsApp Cloud API, com chat próprio dentro do sistema',
          'Conciliação bancária automática com a API do Banco Inter',
          'APIs REST, regras de negócio e rotinas em Laravel; deploy com Docker em VPS',
          'Refinamento de demandas direto com stakeholders não técnicos',
        ],
        stack: ['Angular', 'Laravel', 'MySQL', 'Docker', 'n8n'],
      },
      {
        title: 'Sócio e Desenvolvedor Fullstack',
        company: 'Pulsatrix Apps',
        period: 'jan/2025 — atualmente',
        mode: 'Remoto',
        description: 'Software house de produtos sob medida para pequenos negócios.',
        highlights: [
          'Sistema de pedidos da Nina Lanches, do levantamento ao deploy',
          'Infraestrutura compartilhada em VPS com Coolify para os projetos da empresa',
          'Contato técnico com clientes, escopo e estimativas',
        ],
        stack: ['Laravel', 'Angular', 'Next.js', 'PostgreSQL', 'Coolify'],
      },
      {
        title: 'Desenvolvedor Frontend',
        company: 'Cia Cuidadores',
        period: 'mar/2024 — dez/2024',
        mode: 'Presencial',
        description:
          'Entrei sem experiência prévia com Angular e aprendi trabalhando, entregando telas de gestão operacional.',
        highlights: [
          'Telas administrativas e fluxos operacionais com Angular Material',
          'Consumo de APIs REST e validação das entregas com a equipe de operação',
        ],
        stack: ['Angular', 'TypeScript', 'Angular Material'],
      },
      {
        title: 'Desenvolvedor Freelancer',
        company: 'Projetos independentes',
        period: 'jul/2023 — fev/2024',
        mode: 'Remoto',
        description: 'Projetos para pequenos escritórios e colaboração com a Pulsatrix Apps.',
        highlights: [
          'Sistemas de cadastro sob medida',
          'Organização e automação de arquivos',
          'Integrações com plataformas de assinatura digital',
        ],
      },
      {
        title: 'Desenvolvedor Frontend',
        company: 'Guiavet',
        period: 'ago/2022 — jun/2023',
        mode: 'Remoto',
        description: 'Plataformas web e mobile para uma startup de saúde animal.',
        highlights: [
          'Módulo de upload de documentos de saúde dos animais',
          'Gestão de agendamentos no painel administrativo',
        ],
        stack: ['React', 'React Native', 'TypeScript', 'Django'],
      },
      {
        title: 'Desenvolvedor Mobile',
        company: 'Mereo',
        period: 'set/2021 — ago/2022',
        mode: 'Remoto',
        description: 'Aplicativo mobile de uma plataforma SaaS B2B de gestão de pessoas.',
        highlights: ['Módulo Nine Box (matriz de desempenho e potencial) para gestão de talentos'],
        stack: ['React Native', 'TypeScript'],
      },
      {
        title: 'Desenvolvedor',
        company: 'Bigou Delivery',
        period: 'fev/2021 — set/2021',
        mode: 'Presencial',
        description: 'Plataformas web e mobile de uma startup de delivery em estágio inicial.',
        highlights: ['Funcionalidades no site, no painel e no aplicativo'],
        stack: ['Next.js', 'React', 'React Native', 'Vue'],
      },
    ],
  },
  workflow: {
    eyebrow: 'Como trabalho',
    title: 'Do pedido vago à entrega definida.',
    description:
      'Antes de escrever código, escrevo o que vai ser feito. Depois implemento em partes pequenas, reviso e valido com quem vai usar.',
    aiNote:
      'Uso Claude Code e Codex para escrever specs, revisar código e refatorar. Decisões de arquitetura e regras de negócio continuam comigo.',
    steps: [
      {
        title: 'Especificação antes do código',
        description:
          'Cada mudança começa com uma proposta, um design e uma lista de tarefas versionados no repositório (spec-driven development). O escopo fica alinhado antes da primeira linha, e a documentação sai junto.',
      },
      {
        title: 'Entregas pequenas e revisadas',
        description:
          'Implemento em incrementos que passam por staging antes de produção, com testes automatizados onde o risco justifica e revisão de cada mudança.',
      },
      {
        title: 'Validação com quem usa',
        description:
          'Valido com quem usa o sistema no dia a dia, como o dono da loja ou a equipe de operação, e ajusto a partir do uso, não de suposições.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Vamos conversar?',
    description: 'Estou aberto a vagas CLT ou PJ, projetos freelance e conversas técnicas.',
    emailCta: 'Enviar e-mail',
    cvCta: 'Baixar currículo (PDF)',
    cvUrl: '/cv/claudio-henrique-curriculo.pdf',
  },
  footer: 'Cláudio Henrique',
}

const en: SiteContent = {
  locale: 'en',
  htmlLang: 'en',
  path: '/en',
  meta: {
    title: 'Cláudio Henrique | Fullstack Developer',
    description:
      'Fullstack developer with 5+ years of experience in Angular, Laravel and Next.js. End-to-end web systems: frontend, backend, databases, infrastructure and integrations.',
    ogLocale: 'en_US',
    keywords: ['fullstack developer', 'Angular', 'Laravel', 'Next.js', 'PHP', 'TypeScript', 'Docker', 'remote'],
  },
  nav: {
    links: [
      { title: 'About', href: '#about' },
      { title: 'Stack', href: '#stack' },
      { title: 'Work', href: '#cases' },
      { title: 'Experience', href: '#experience' },
      { title: 'Process', href: '#workflow' },
      { title: 'Contact', href: '#contact' },
    ],
    home: 'Go to top',
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toggleTheme: 'Toggle dark theme',
    languageSwitch: { href: '/', label: 'PT', ariaLabel: 'Ler em português', hrefLang: 'pt-BR' },
  },
  hero: {
    eyebrow: 'Fullstack Developer',
    title: 'I build web systems end to end, from requirements to deployment.',
    description:
      'Fullstack developer with 5+ years of experience. I work with Angular, Laravel and Next.js, and I also take care of databases, infrastructure and third-party API integrations.',
    primaryCta: 'See my work',
    secondaryCta: 'Get in touch',
    factsTitle: 'At a glance',
    facts: [
      { label: 'Experience', value: '5+ years shipping production systems' },
      { label: 'Location', value: 'Brazil (UTC−3) · remote' },
      { label: 'Open to', value: 'Remote roles and freelance projects' },
    ],
  },
  about: {
    eyebrow: 'About',
    title: 'From frontend developer to technical owner of the platform.',
    paragraphs: [
      'I have been building software professionally since 2021, starting at delivery, HR tech and pet health startups with React, React Native and Next.js.',
      'Today I work at a healthtech company that manages elderly care. I joined as a frontend developer and, since late 2024, I have been the sole technical owner of the platform: Angular frontend, Laravel backend, MySQL database, Docker deployments and third-party integrations.',
      'I am also a partner at Pulsatrix Apps, where I build custom products for small businesses, such as the ordering system for Nina Lanches.',
    ],
    portraitAlt: 'Portrait of Cláudio Henrique',
  },
  stack: {
    eyebrow: 'Stack',
    title: 'Tools I use.',
    description: 'From the browser to the server, including the integrations in between.',
    groups: [
      { title: 'Frontend', items: ['Angular', 'Angular Material', 'TypeScript', 'Next.js', 'React', 'Tailwind CSS'] },
      {
        title: 'Backend',
        items: ['Laravel', 'PHP', 'REST APIs', 'Queues and jobs', 'Webhooks', 'WebSockets (Reverb, Pusher)'],
      },
      { title: 'Data', items: ['MySQL', 'PostgreSQL', 'Supabase'] },
      { title: 'Infrastructure', items: ['Docker', 'Linux/VPS', 'Coolify', 'GitHub Actions', 'Cloudflare R2'] },
      {
        title: 'Integrations and automation',
        items: ['WhatsApp Cloud API (Meta)', 'Banco Inter API', 'ZapSign', 'Google OAuth', 'n8n'],
      },
      {
        title: 'Quality and workflow',
        items: ['Git', 'Pest', 'Vitest', 'Playwright', 'Spec-driven development', 'Claude Code and Codex'],
      },
    ],
  },
  cases: {
    eyebrow: 'Work',
    title: 'What I have built.',
    description: 'Two systems in production: a full product I built on my own and the platform I maintain every day.',
    roleLabel: 'My role',
    outcomeLabel: 'Outcome',
    highlightsLabel: 'Technical highlights',
    stackLabel: 'Stack',
    items: [
      {
        title: 'Nina Lanches',
        subtitle: 'Online ordering system for a local snack bar',
        status: 'In production',
        description:
          'A custom ordering platform that replaced taking orders by hand over WhatsApp. Customers build their order from the online menu and track its status. The shop gets each order instantly, prints the ticket on a thermal printer and manages the kitchen queue from a phone.',
        outcome:
          'The owner used to write every order down and spend much of the day answering change requests and "has it left yet?" messages. Now customers place and track orders on their own.',
        role: 'Built entirely by me through Pulsatrix Apps: requirements with the client, architecture, backend, frontend, infrastructure and deployment. A Mercado Pago payment integration is in progress.',
        highlights: [
          'Real-time orders and status updates with Laravel Reverb (WebSockets)',
          'Queues and jobs for push notifications to customers and staff',
          'ESC/POS ticket printing over Bluetooth, straight from the browser',
          'Google sign-in and menu images stored on Cloudflare R2',
          'Separate staging and production environments with automatic deploys on Coolify',
          'Tests with Pest, Vitest and Playwright, plus CI on GitHub Actions',
        ],
        stack: ['Laravel 13', 'Angular 21', 'PostgreSQL', 'Laravel Reverb', 'Docker', 'Coolify'],
        metrics: [
          { value: '350+', label: 'orders delivered' },
          { value: '270+', label: 'customers served' },
          { value: '3', label: 'weeks in production' },
        ],
        metricsNote: 'Figures as of December 2026.',
        href: NINA_STAGING_URL,
        linkLabel: 'View demo',
        image: { ...ninaImage, alt: 'Nina Lanches menu on a phone, listing burgers with descriptions and prices' },
      },
      {
        title: 'Care management platform',
        subtitle: 'Healthtech · current job',
        status: 'Professional work',
        description:
          'A web platform for managing elderly care, used by around 100 active caregivers. I have been its sole technical owner since late 2024.',
        role: 'End-to-end development and maintenance: Angular frontend, Laravel backend, MySQL database, integrations and Docker deployments on a VPS.',
        highlights: [
          'Built the official WhatsApp (Meta) API integration from scratch instead of using a provider like Twilio: a WhatsApp Web-style chat inside the system, with webhooks, queues and WebSockets',
          'Bank reconciliation with the official Banco Inter API: Pix transfers and boletos made through internet banking show up automatically in accounts payable/receivable and bank transactions',
          'Electronic document signing with ZapSign and process automation with n8n',
          'Requirements gathered directly with the operations team, with no technical middlemen',
        ],
        stack: ['Angular', 'Laravel', 'PHP', 'MySQL', 'Docker', 'n8n'],
      },
    ],
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Where I have worked.',
    description: 'A short history, most recent first.',
    stackLabel: 'Stack',
    items: [
      {
        title: 'Fullstack Developer',
        company: 'Cia Cuidadores',
        period: 'Dec 2024 — present',
        mode: 'Remote',
        description: 'Sole technical owner of the elderly care management platform since the backend developer left.',
        highlights: [
          'Built a WhatsApp Cloud API integration from scratch, with an in-app chat',
          'Automatic bank reconciliation with the Banco Inter API',
          'REST APIs, business rules and background routines in Laravel; Docker deployments on a VPS',
          'Requirements refinement directly with non-technical stakeholders',
        ],
        stack: ['Angular', 'Laravel', 'MySQL', 'Docker', 'n8n'],
      },
      {
        title: 'Partner and Fullstack Developer',
        company: 'Pulsatrix Apps',
        period: 'Jan 2025 — present',
        mode: 'Remote',
        description: 'Software studio building custom products for small businesses.',
        highlights: [
          'Nina Lanches ordering system, from requirements to deployment',
          'Shared VPS infrastructure on Coolify for the company’s projects',
          'Technical point of contact for clients, scoping and estimates',
        ],
        stack: ['Laravel', 'Angular', 'Next.js', 'PostgreSQL', 'Coolify'],
      },
      {
        title: 'Frontend Developer',
        company: 'Cia Cuidadores',
        period: 'Mar 2024 — Dec 2024',
        mode: 'On-site',
        description:
          'Joined with no prior Angular experience and learned on the job while shipping operations screens.',
        highlights: [
          'Admin screens and operational workflows with Angular Material',
          'REST API consumption and validation of deliverables with the operations team',
        ],
        stack: ['Angular', 'TypeScript', 'Angular Material'],
      },
      {
        title: 'Freelance Developer',
        company: 'Independent projects',
        period: 'Jul 2023 — Feb 2024',
        mode: 'Remote',
        description: 'Projects for small offices and collaboration with Pulsatrix Apps.',
        highlights: [
          'Custom record-keeping systems',
          'File organization and automation',
          'Integrations with e-signature platforms',
        ],
      },
      {
        title: 'Frontend Developer',
        company: 'Guiavet',
        period: 'Aug 2022 — Jun 2023',
        mode: 'Remote',
        description: 'Web and mobile platforms for a pet health startup.',
        highlights: ['Pet health document upload module', 'Appointment management in the admin panel'],
        stack: ['React', 'React Native', 'TypeScript', 'Django'],
      },
      {
        title: 'Mobile Developer',
        company: 'Mereo',
        period: 'Sep 2021 — Aug 2022',
        mode: 'Remote',
        description: 'Mobile app for a B2B SaaS people management platform.',
        highlights: ['Nine Box module (performance and potential matrix) for talent management'],
        stack: ['React Native', 'TypeScript'],
      },
      {
        title: 'Developer',
        company: 'Bigou Delivery',
        period: 'Feb 2021 — Sep 2021',
        mode: 'On-site',
        description: 'Web and mobile platforms for an early-stage delivery startup.',
        highlights: ['Features across the website, admin panel and mobile app'],
        stack: ['Next.js', 'React', 'React Native', 'Vue'],
      },
    ],
  },
  workflow: {
    eyebrow: 'Process',
    title: 'From a vague request to a well-defined delivery.',
    description:
      'Before writing code, I write down what will be built. Then I ship it in small pieces, review it and validate it with the people who will use it.',
    aiNote:
      'I use Claude Code and Codex to write specs, review code and refactor. Architecture decisions and business rules stay with me.',
    steps: [
      {
        title: 'Spec before code',
        description:
          'Every change starts with a proposal, a design and a task list versioned in the repository (spec-driven development). Scope is agreed before the first line of code, and the documentation comes with it.',
      },
      {
        title: 'Small, reviewed increments',
        description:
          'I ship in increments that go through staging before production, with automated tests where the risk justifies them and a review of every change.',
      },
      {
        title: 'Validation with the people who use it',
        description:
          'I validate with the people who use the system every day, such as the shop owner or the operations team, and adjust based on how it is used, not on assumptions.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s talk.',
    description: 'I am open to remote roles, freelance projects and technical conversations.',
    emailCta: 'Send an email',
    cvCta: 'Download résumé (PDF)',
    cvUrl: '/cv/claudio-henrique-resume.pdf',
  },
  footer: 'Cláudio Henrique',
}

export const content: Record<Locale, SiteContent> = { pt, en }
