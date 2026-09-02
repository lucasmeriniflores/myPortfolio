export interface CommandColorConfig {
  name: string;
  color: string;
  bg: string;
  border: string;
  glow: string;
  badge: string;
}

export const COMMAND_COLORS: Record<string, CommandColorConfig> = {
  about: {
    name: 'Perfil / Whoami',
    color: '#38BDF8', // Cyan / Sky
    bg: 'rgba(56, 189, 248, 0.12)',
    border: 'rgba(56, 189, 248, 0.3)',
    glow: 'rgba(56, 189, 248, 0.25)',
    badge: 'ABOUT'
  },
  projects: {
    name: 'Projetos',
    color: '#34D399', // Emerald
    bg: 'rgba(52, 211, 153, 0.12)',
    border: 'rgba(52, 211, 153, 0.3)',
    glow: 'rgba(52, 211, 153, 0.25)',
    badge: 'PROJECTS'
  },
  skills: {
    name: 'Habilidades & Tecnologias',
    color: '#FBBF24', // Warm Amber
    bg: 'rgba(251, 191, 36, 0.12)',
    border: 'rgba(251, 191, 36, 0.3)',
    glow: 'rgba(251, 191, 36, 0.25)',
    badge: 'SKILLS'
  },
  certificates: {
    name: 'Certificações & Prêmios',
    color: '#C084FC', // Violet / Purple
    bg: 'rgba(192, 132, 252, 0.12)',
    border: 'rgba(192, 132, 252, 0.3)',
    glow: 'rgba(192, 132, 252, 0.25)',
    badge: 'CERTS'
  },
  cv: {
    name: 'Currículo Completo',
    color: '#FB7185', // Rose / Coral
    bg: 'rgba(251, 113, 133, 0.12)',
    border: 'rgba(251, 113, 133, 0.3)',
    glow: 'rgba(251, 113, 133, 0.25)',
    badge: 'CV'
  },
  snake: {
    name: 'Jogo Snake CLI',
    color: '#4ADE80', // Neon Lime
    bg: 'rgba(74, 222, 128, 0.12)',
    border: 'rgba(74, 222, 128, 0.3)',
    glow: 'rgba(74, 222, 128, 0.25)',
    badge: 'GAME'
  },
  ls: {
    name: 'Listar Arquivos',
    color: '#2DD4BF', // Teal
    bg: 'rgba(45, 212, 191, 0.12)',
    border: 'rgba(45, 212, 191, 0.3)',
    glow: 'rgba(45, 212, 191, 0.25)',
    badge: 'FILES'
  },
  cat: {
    name: 'Ler Arquivo',
    color: '#FB923C', // Orange
    bg: 'rgba(251, 146, 60, 0.12)',
    border: 'rgba(251, 146, 60, 0.3)',
    glow: 'rgba(251, 146, 60, 0.25)',
    badge: 'CAT'
  },
  links: {
    name: 'Links Externos',
    color: '#818CF8', // Indigo
    bg: 'rgba(129, 140, 248, 0.12)',
    border: 'rgba(129, 140, 248, 0.3)',
    glow: 'rgba(129, 140, 248, 0.25)',
    badge: 'LINKS'
  },
  open: {
    name: 'Abrir Link',
    color: '#60A5FA', // Sky Blue
    bg: 'rgba(96, 165, 250, 0.12)',
    border: 'rgba(96, 165, 250, 0.3)',
    glow: 'rgba(96, 165, 250, 0.25)',
    badge: 'OPEN'
  },
  help: {
    name: 'Ajuda & Comandos',
    color: '#F472B6', // Pink
    bg: 'rgba(244, 114, 182, 0.12)',
    border: 'rgba(244, 114, 182, 0.3)',
    glow: 'rgba(244, 114, 182, 0.25)',
    badge: 'HELP'
  },
  exit: {
    name: 'Sair do Sistema',
    color: '#F43F5E', // Rose / Red
    bg: 'rgba(244, 63, 94, 0.12)',
    border: 'rgba(244, 63, 94, 0.3)',
    glow: 'rgba(244, 63, 94, 0.25)',
    badge: 'EXIT'
  },
  clear: {
    name: 'Limpar Tela',
    color: '#94A3B8', // Slate
    bg: 'rgba(148, 163, 184, 0.12)',
    border: 'rgba(148, 163, 184, 0.3)',
    glow: 'rgba(148, 163, 184, 0.25)',
    badge: 'CLEAR'
  }
};

export const getCommandColor = (cmd: string): CommandColorConfig => {
  const normalized = cmd.toLowerCase().trim();
  if (COMMAND_COLORS[normalized]) {
    return COMMAND_COLORS[normalized];
  }
  if (normalized === 'whoami') return COMMAND_COLORS.about;
  if (normalized === 'project') return COMMAND_COLORS.projects;
  if (normalized === 'certs' || normalized === 'certificate') return COMMAND_COLORS.certificates;
  if (normalized === 'resume' || normalized === 'curriculo') return COMMAND_COLORS.cv;
  if (normalized === 'game') return COMMAND_COLORS.snake;
  if (normalized === 'dir') return COMMAND_COLORS.ls;
  if (normalized === 'shutdown' || normalized === 'lock' || normalized === 'logout' || normalized === 'reboot') return COMMAND_COLORS.exit;
  
  return {
    name: 'Terminal',
    color: '#38BDF8',
    bg: 'rgba(56, 189, 248, 0.12)',
    border: 'rgba(56, 189, 248, 0.3)',
    glow: 'rgba(56, 189, 248, 0.25)',
    badge: 'CMD'
  };
};
