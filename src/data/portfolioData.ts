import { Project, SkillItem, ExperienceItem, EducationItem, SocialLink, VirtualFile } from '../types';

/**
 * =============================================================================
 * 📁 DADOS DO PORTFÓLIO // LUCAS MERINI FLORES
 * =============================================================================
 * Este arquivo é a fonte única de dados para todo o portfólio.
 * Todas as informações exibidas no terminal, comandos, arquivos virtuais
 * e tela de login podem ser editadas e expandidas facilmente por aqui.
 * 
 * SUMÁRIO DAS SEÇÕES:
 * 1. DEVELOPER_PROFILE -> Informações de perfil, biografia e estatísticas
 * 2. PROJECTS          -> Lista de projetos em destaque (comando `projects` / `cat projects.json`)
 * 3. SKILLS            -> Habilidades e tecnologias (comando `skills` / `cat skills.md`)
 * 4. EXPERIENCES       -> Experiências profissionais e histórico de carreira
 * 5. EDUCATION         -> Formação acadêmica e cursos
 * 6. CERTIFICATES      -> Lista de certificações e premiações (comando `certificates`)
 * 7. TERMINAL_LINKS    -> Links externos e redes sociais (comando `links` / `open`)
 * 8. VIRTUAL_FILE_SYSTEM -> Arquivos do sistema virtual exploráveis com `ls` e `cat`
 * =============================================================================
 */

// =============================================================================
// 1. PERFIL DO DESENVOLVEDOR (Comandos: `about`, `whoami`, cabeçalhos)
// =============================================================================
export const DEVELOPER_PROFILE = {
  name: 'Lucas Merini Flores',
  handle: 'nevasca',
  title: 'Desenvolvedor Full Stack & Designer Gráfico',
  headline: 'Criando soluções completas de ponta a ponta com código moderno e design refinado.',
  location: 'Joinville, Santa Catarina, Brasil',
  email: 'merini.lucas@gmail.com',
  github: 'https://github.com/lucasmeriniflores',
  linkedin: 'https://www.linkedin.com/in/lucasmeriniflores/',
  website: 'https://nevasca.netlify.app',
  
  // Parágrafos da biografia exibidos no comando `about`
  bio: [
    'Estudante de Análise e Desenvolvimento de Sistemas no Senac, com formação técnica em Informática para Internet e experiência prática em desenvolvimento de aplicações.',
    'Conhecimento em JavaScript, TypeScript, React.js, Node.js, PHP, SQL, Supabase, MariaDB, C++ e Java.',
    'Experiência em projeto integrador, atuando em desenvolvimento, liderança técnica, organização de equipe e integração de tecnologias.',
    'Busco oportunidade de estágio ou posição júnior em desenvolvimento Full Stack.'
  ],

  // Estatísticas rápidas de resumo
  stats: [
    { label: 'Projetos em Destaque', value: '3' },
    { label: 'Premiações', value: '3º Lugar Feira QUEST 2024' },
    { label: 'Certificações', value: '8 (Senac, Cisco, Gracom, CertifikEDU)' },
    { label: 'Localização', value: 'Joinville, SC - Brasil' }
  ]
};

// =============================================================================
// 2. PROJETOS EM DESTAQUE (Comandos: `projects`, `project <id>`, `cat projects.json`)
// =============================================================================
// Para adicionar um novo projeto, basta duplicar um bloco abaixo e preencher os campos.
export const PROJECTS: Project[] = [
  {
    id: 'nevasca-creative',
    name: 'Nevasca Creative — Agência de Design e Desenvolvimento Web',
    title: 'Agência de Design e Desenvolvimento Web',
    shortDesc: 'Projeto autoral de soluções digitais unindo design gráfico, desenvolvimento de sites e identidade visual com HTML, CSS, JavaScript, React e Figma.',
    fullDesc: 'Projeto autoral criado para oferecer soluções digitais para empresas e profissionais, unindo design gráfico, desenvolvimento de sites e identidade visual. Atuo desde a concepção e planejamento das soluções até o desenvolvimento e entrega dos projetos, utilizando tecnologias como HTML, CSS, JavaScript, React e Figma. Desenvolvo landing pages, sites institucionais, interfaces digitais, identidades visuais e materiais para redes sociais, buscando combinar estética, usabilidade, responsividade e objetivos de negócio em cada projeto.',
    category: 'Design & Web',
    techStack: ['HTML', 'CSS', 'JavaScript', 'React', 'Figma'],
    stars: 10,
    forks: 2,
    status: 'jul de 2025 – o momento',
    liveUrl: 'https://github.com/lucasmeriniflores/projectNevascaCreative',
    githubUrl: 'https://github.com/lucasmeriniflores/projectNevascaCreative',
    metrics: [
      { label: 'Período', value: 'jul de 2025 – o momento' },
      { label: 'Escopo', value: 'Design, Landing Pages & Identidades' }
    ]
  },
  {
    id: 'studia',
    name: 'Studia — Aplicativo de Organização Acadêmica',
    title: 'Aplicativo de Organização Acadêmica',
    shortDesc: 'Aplicativo mobile para organização acadêmica e gerenciamento de tarefas desenvolvido com React Native, Expo e Supabase.',
    fullDesc: 'Aplicativo mobile em desenvolvimento para organização acadêmica e gerenciamento de tarefas, desenvolvido com React Native, Expo e Supabase. Atuei no desenvolvimento do aplicativo, incluindo arquitetura de front-end, integração com banco de dados e implementação de autenticação de usuários. Desenvolvi funcionalidades de criação, edição, conclusão e organização de tarefas, além de estados vazios interativos, animações de carregamento e categorização de atividades por cores e matérias.',
    category: 'Mobile',
    techStack: ['React Native', 'Expo', 'Supabase', 'TypeScript'],
    stars: 14,
    forks: 3,
    status: 'out de 2024 – dez de 2025',
    liveUrl: 'https://github.com/lucasmeriniflores/projectStudiaApp',
    githubUrl: 'https://github.com/lucasmeriniflores/projectStudiaApp',
    metrics: [
      { label: 'Período', value: 'out de 2024 – dez de 2025' },
      { label: 'Stack', value: 'React Native, Expo, Supabase' }
    ]
  },
  {
    id: 'terceirao-senac',
    name: 'Identidade Visual — Terceirão de Informática 2025 | SENAC',
    title: 'Terceirão de Informática 2025 | SENAC',
    shortDesc: 'Desenvolvimento do design oficial e conceito gráfico de camisetas e moletons da turma, definindo cores, tipografia e identidade visual.',
    fullDesc: 'Desenvolvimento do design oficial de camisetas e moletons da turma, atuando na criação da identidade visual e conceito gráfico do projeto. Fui responsável pela definição de paleta de cores, tipografia, composição visual e elementos gráficos, desenvolvendo as peças com foco em identidade, legibilidade e aplicação para uso cotidiano e eventos escolares. O projeto envolveu processos de design gráfico, criação de identidade visual e desenvolvimento de materiais para produção física.',
    category: 'Design Gráfico',
    techStack: ['Design Gráfico', 'Identidade Visual', 'Figma', 'Illustrator', 'Photoshop'],
    stars: 8,
    forks: 1,
    status: 'dez de 2024 – abr de 2025',
    liveUrl: 'https://github.com/lucasmeriniflores/designTerceiraoSenac',
    githubUrl: 'https://github.com/lucasmeriniflores/designTerceiraoSenac',
    metrics: [
      { label: 'Período', value: 'dez de 2024 – abr de 2025' },
      { label: 'Instituição', value: 'SENAC Joinville' }
    ]
  }
];

// =============================================================================
// 3. HABILIDADES & TECNOLOGIAS (Comandos: `skills`, `cat skills.md`)
// =============================================================================
export const SKILLS: SkillItem[] = [
  // Front-end & Web
  { name: 'React.js', level: 92, years: 3, category: 'Frontend', highlight: true },
  { name: 'TypeScript', level: 88, years: 2, category: 'Frontend', highlight: true },
  { name: 'JavaScript (ES6+)', level: 92, years: 3, category: 'Frontend', highlight: true },
  { name: 'HTML5 & CSS3 Semântico', level: 96, years: 3, category: 'Frontend', highlight: true },
  { name: 'TailwindCSS', level: 94, years: 2, category: 'Frontend', highlight: true },
  { name: 'GSAP (GreenSock)', level: 82, years: 2, category: 'Frontend' },

  // Mobile & Back-end
  { name: 'React Native & Expo', level: 90, years: 2, category: 'Backend', highlight: true },
  { name: 'Android Studio', level: 82, years: 2, category: 'Backend' },
  { name: 'Node.js & Express', level: 85, years: 2, category: 'Backend', highlight: true },
  { name: 'Supabase & PostgreSQL', level: 88, years: 2, category: 'Backend', highlight: true },
  { name: 'PHP & MariaDB / SQL', level: 78, years: 2, category: 'Backend' },

  // Design, UI/UX & Hardware
  { name: 'Adobe Photoshop', level: 96, years: 4, category: 'Tools & Security', highlight: true },
  { name: 'Adobe Illustrator', level: 94, years: 4, category: 'Tools & Security', highlight: true },
  { name: 'Figma (UI/UX)', level: 90, years: 3, category: 'Tools & Security', highlight: true },
  { name: 'Arduino UNO & IoT', level: 82, years: 2, category: 'Tools & Security', highlight: true },
  { name: 'Blender 3D', level: 72, years: 1, category: 'Tools & Security' }
];

// =============================================================================
// 4. EXPERIÊNCIA PROFISSIONAL & HISTÓRICO
// =============================================================================
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Designer Gráfico & Desenvolvedor Freelancer',
    company: 'Lucas Merini Flores (Autônomo)',
    location: 'Joinville, Santa Catarina, Brasil',
    period: '2023 - Presente',
    type: 'Freelance',
    summary: 'Criação de identidades visuais completas, peças de vestuário e desenvolvimento de aplicações web personalizadas.',
    achievements: [
      'Desenvolvimento de estampas e identidades visuais para camisetas e moletons de turmas de terceirão (Senac, Germano Tim e Senai).',
      'Elaboração de interfaces no Figma e construção de landing pages responsivas e modernas.',
      'Atendimento direto ao cliente com entrega ágil em até uma semana com 100% de aprovação.'
    ],
    skillsUsed: ['Photoshop', 'Illustrator', 'React', 'Figma', 'Blender', 'Design de Moda']
  },
  {
    id: 'exp-2',
    role: 'Líder Técnico & Desenvolvedor Mobile',
    company: 'Studia - Projeto Integrador Senac',
    location: 'Joinville, Santa Catarina, Brasil',
    period: '2024 - 2025',
    type: 'Projeto Integrador',
    summary: 'Liderança técnica e de design na criação do aplicativo Studia, voltado à produtividade e organização escolar de estudantes.',
    achievements: [
      'Arquitetura e desenvolvimento mobile com React Native, Expo, Android Studio e Supabase em equipe de 5 integrantes.',
      'Criação de sistema de autenticação, sincronização em tempo real de tarefas e interface intuitiva desenhada no Figma.',
      'Apresentação e aprovação de destaque perante banca avaliadora de profissionais de tecnologia.'
    ],
    skillsUsed: ['React Native', 'Expo', 'Android Studio', 'Supabase', 'Figma', 'TypeScript']
  },
  {
    id: 'exp-3',
    role: 'Desenvolvedor Frontend & Pesquisador IoT (Premiado)',
    company: 'Refúgio Sensorial - Feira QUEST',
    location: 'Joinville, Santa Catarina, Brasil',
    period: '2024 - 2025',
    type: 'Pesquisa & Inovação Tecnológica',
    summary: 'Desenvolvimento do sistema web e integração com hardware Arduino para acessibilidade sensorial de pessoas com TEA.',
    achievements: [
      'Conquista do 3º Lugar na Feira QUEST 2024 e exposição técnica no Ágora Tech Park.',
      'Desenvolvimento da interface de controle em React.js integrada ao Arduino UNO para acionamento de luzes, alertas e comandos adaptativos.'
    ],
    skillsUsed: ['React.js', 'Node.js', 'Arduino UNO', 'C++', 'IoT', 'Acessibilidade']
  }
];

// =============================================================================
// 5. FORMAÇÃO ACADÊMICA
// =============================================================================
export const EDUCATION: EducationItem[] = [
  {
    degree: 'Técnico em Informática para Internet',
    institution: 'Senac Santa Catarina',
    period: '2023 - 2025 (Concluído)',
    description: 'Formação técnica com foco em desenvolvimento web, front-end, back-end, banco de dados relacionais e não-relacionais, arquitetura de software e governança de TI.'
  },
  {
    degree: 'Formação Profissional em Design Gráfico (Adobe Certified)',
    institution: 'Gracom School of Visual Effects',
    period: '2020 - 2022',
    description: 'Curso avançado de Design Gráfico, tipografia, teoria das cores, identidade de marca e domínio profissional do pacote Adobe (Photoshop, Illustrator, InDesign).'
  }
];

// =============================================================================
// 6. CERTIFICAÇÕES E PREMIAÇÕES (Comando: `certificates`, `cat certificates.txt`)
// =============================================================================
// Para adicionar um novo certificado, basta adicionar um objeto com title, organization e date.
export const CERTIFICATES = [
  {
    title: 'Hackathon da Graduação',
    organization: 'Faculdade Senac Joinville',
    date: 'Mai. 2026'
  },
  {
    title: 'Diploma Técnico em Informática para Internet',
    organization: 'Senac Santa Catarina',
    date: 'Dez. 2025'
  },
  {
    title: 'Feira QUEST — 3º Lugar em Inovação e Acessibilidade',
    organization: 'CertifikEDU / Feira QUEST',
    date: 'Nov. 2024'
  },
  {
    title: 'Introduction to Data Science',
    organization: 'Cisco Networking Academy',
    date: 'Nov. 2024'
  },
  {
    title: 'Digital Awareness',
    organization: 'Cisco Networking Academy',
    date: 'Nov. 2024'
  },
  {
    title: 'Introduction to IoT (Internet of Things)',
    organization: 'Cisco Networking Academy',
    date: 'Out. 2024'
  },
  {
    title: 'Endpoint Security',
    organization: 'Cisco Networking Academy',
    date: 'Set. 2024'
  },
  {
    title: 'Introduction to Cybersecurity',
    organization: 'Cisco Networking Academy',
    date: 'Set. 2024'
  },
  {
    title: 'Diploma Profissional em Design Gráfico',
    organization: 'Gracom School of Visual Effects',
    date: 'Ago. 2022'
  }
];

// =============================================================================
// 7. DIRETÓRIO DE LINKS EXTERNOS (Comando: `links`, `open <nome_ou_numero>`)
// =============================================================================
export interface TerminalLinkItem {
  id: string;
  name: string;
  url: string;
  category: string;
  description: string;
}

export const TERMINAL_LINKS: TerminalLinkItem[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/lucasmeriniflores/',
    category: 'Social / Profissional',
    description: 'Perfil profissional oficial de Lucas Merini Flores no LinkedIn'
  },
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com/lucasmeriniflores',
    category: 'Código & Repositórios',
    description: 'Repositórios de código, commits e projetos de código aberto'
  },
  {
    id: 'website',
    name: 'Portfólio Web',
    url: 'https://nevasca.netlify.app',
    category: 'Portfólio',
    description: 'Versão web do portfólio de Lucas Merini Flores'
  },
  {
    id: 'email',
    name: 'Email Direto',
    url: 'mailto:merini.lucas@gmail.com',
    category: 'Contato',
    description: 'Enviar mensagem direta para merini.lucas@gmail.com'
  },
  {
    id: 'nevasca',
    name: 'Nevasca Creative (GitHub)',
    url: 'https://github.com/lucasmeriniflores/projectNevascaCreative',
    category: 'Projeto Design & Web',
    description: 'Repositório do projeto Nevasca Creative — Agência de Design e Web'
  },
  {
    id: 'studia',
    name: 'Projeto Studia (GitHub)',
    url: 'https://github.com/lucasmeriniflores/projectStudiaApp',
    category: 'Projeto Mobile',
    description: 'Código fonte do app mobile Studia (React Native & Supabase)'
  },
  {
    id: 'terceirao',
    name: 'Terceirão SENAC 2025 (GitHub)',
    url: 'https://github.com/lucasmeriniflores/designTerceiraoSenac',
    category: 'Projeto Design Gráfico',
    description: 'Identidade visual e conceito gráfico de vestuário para o SENAC'
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    handle: 'in/lucasmeriniflores',
    url: 'https://www.linkedin.com/in/lucasmeriniflores/',
    iconName: 'Linkedin',
    command: 'open linkedin'
  },
  {
    name: 'GitHub',
    handle: '@lucasmeriniflores',
    url: 'https://github.com/lucasmeriniflores',
    iconName: 'Github',
    command: 'open github'
  },
  {
    name: 'Email',
    handle: 'merini.lucas@gmail.com',
    url: 'mailto:merini.lucas@gmail.com',
    iconName: 'Mail',
    command: 'open email'
  },
  {
    name: 'Portfólio Web',
    handle: 'nevasca.netlify.app',
    url: 'https://nevasca.netlify.app',
    iconName: 'Globe',
    command: 'open website'
  }
];

// =============================================================================
// 8. SISTEMA DE ARQUIVOS VIRTUAL (Comandos: `ls`, `cat <arquivo>`)
// =============================================================================
// Arquivos que o visitante pode visualizar digitando `ls` e lendo com `cat <arquivo>`.
export const VIRTUAL_FILE_SYSTEM: Record<string, VirtualFile> = {
  'about.txt': {
    name: 'about.txt',
    type: 'file',
    size: '1.2 KB',
    updatedAt: '2026-09-01 10:45',
    permissions: '-rw-r--r--',
    commandTrigger: 'about',
    content: `Lucas Merini Flores (Nevasca) — Desenvolvedor Full Stack & Designer Gráfico
---------------------------------------------------------------------------------
Localização: Joinville, Santa Catarina, Brasil
LinkedIn: https://www.linkedin.com/in/lucasmeriniflores/
GitHub: https://github.com/lucasmeriniflores
Email: merini.lucas@gmail.com
Portfólio: https://nevasca.netlify.app

Digite 'about' no terminal para visualizar a biografia completa e histórico.`
  },
  'projects.json': {
    name: 'projects.json',
    type: 'file',
    size: '3.2 KB',
    updatedAt: '2026-09-02 11:00',
    permissions: '-rw-r--r--',
    commandTrigger: 'projects',
    content: `[
  { "id": "nevasca-creative", "name": "Nevasca Creative", "category": "Design & Web", "period": "jul de 2025 – o momento" },
  { "id": "studia", "name": "Studia", "category": "Mobile", "period": "out de 2024 – dez de 2025" },
  { "id": "terceirao-senac", "name": "Identidade Visual — Terceirão SENAC", "category": "Design Gráfico", "period": "dez de 2024 – abr de 2025" }
]`
  },
  'skills.md': {
    name: 'skills.md',
    type: 'file',
    size: '2.4 KB',
    updatedAt: '2026-09-02 12:00',
    permissions: '-rw-r--r--',
    commandTrigger: 'skills',
    content: `# HABILIDADES TÉCNICAS & TECNOLOGIAS

- Front-end & Web: React.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, TailwindCSS, GSAP
- Mobile & Back-end: React Native, Expo, Android Studio, Node.js, PHP, Java, C++, Supabase, MariaDB
- Design & UI/UX: Adobe Photoshop, Adobe Illustrator, Figma, Blender
- Hardware & IoT: Arduino UNO, C++, Automação e Sensores`
  },
  'certificates.txt': {
    name: 'certificates.txt',
    type: 'file',
    size: '2.1 KB',
    updatedAt: '2026-09-02 10:00',
    permissions: '-rw-r--r--',
    commandTrigger: 'certificates',
    content: `CERTIFICADOS & CREDENCIAIS OFICIAIS:
- Hackathon da Graduação (Faculdade Senac Joinville - Mai. 2026)
- Diploma Técnico em Informática para Internet (Senac Santa Catarina - Dez. 2025)
- Feira QUEST — 3º Lugar em Inovação e Acessibilidade (CertifikEDU - Nov. 2024)
- Introduction to Data Science (Cisco Networking Academy - Nov. 2024)
- Digital Awareness (Cisco Networking Academy - Nov. 2024)
- Introduction to IoT (Cisco Networking Academy - Out. 2024)
- Endpoint Security (Cisco Networking Academy - Set. 2024)
- Introduction to Cybersecurity (Cisco Networking Academy - Set. 2024)
- Diploma Profissional em Design Gráfico (Gracom School of Visual Effects - Ago. 2022)`
  },
  'links.txt': {
    name: 'links.txt',
    type: 'file',
    size: '950 B',
    updatedAt: '2026-09-02 11:30',
    permissions: '-rw-r--r--',
    commandTrigger: 'links',
    content: `LINKS & REDES:
1. LinkedIn: https://www.linkedin.com/in/lucasmeriniflores/
2. GitHub: https://github.com/lucasmeriniflores
3. Portfólio: https://nevasca.netlify.app
4. Email: merini.lucas@gmail.com
5. Nevasca Creative: https://github.com/lucasmeriniflores/projectNevascaCreative
6. Studia App: https://github.com/lucasmeriniflores/projectStudiaApp
7. Terceirão SENAC: https://github.com/lucasmeriniflores/designTerceiraoSenac

Digite 'open <nome>' (ex: open linkedin, open 1) para abrir diretamente no navegador!`
  },
  'nao_abra.txt': {
    name: 'nao_abra.txt',
    type: 'file',
    size: '180 B',
    updatedAt: '2026-09-02 00:00',
    permissions: '-rwxr-xr-x',
    commandTrigger: 'cat nao_abra.txt',
    content: `[ ALERTA DE SEGURANÇA MÁXIMA ]
--------------------------------------------------------------------------------
AVISO: NÃO DIGITE A SENHA "rick" NA TELA INICIAL DO PC!
Eu avisei... Sob hipótese alguma digite "rick" ao fazer login.
--------------------------------------------------------------------------------`
  },
  'secret.key': {
    name: 'secret.key',
    type: 'file',
    size: '128 B',
    updatedAt: '2026-09-01 00:00',
    permissions: '-r--------',
    commandTrigger: 'cat secret.key',
    content: `[SECRET KEY DESCRIPTOGRAFADA]
Parabéns por explorar os arquivos secretos!
Easter Egg desbloqueado: Digite 'snake' no terminal para jogar o clássico da cobrinha.`
  }
};
