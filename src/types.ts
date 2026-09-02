export type ThemeId = 
  | 'macos-dark'
  | 'macos-light'
  | 'monochrome'
  | 'cyberpunk' 
  | 'matrix' 
  | 'tokyo' 
  | 'synthwave' 
  | 'dracula' 
  | 'amber' 
  | 'nord';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  badge: string;
  bg: string;
  surface: string;
  surfaceBorder: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentGlow: string;
  promptUser: string;
  promptHost: string;
  promptPath: string;
  commandHighlight: string;
  successColor: string;
  warningColor: string;
  errorColor: string;
  tagBg: string;
  tagText: string;
}

export interface Project {
  id: string;
  name: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: string;
  techStack: string[];
  stars: number;
  forks: number;
  liveUrl?: string;
  githubUrl?: string;
  status: string;
  metrics?: { label: string; value: string }[];
  codeSnippet?: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  years: number;
  category: 'Frontend' | 'Backend' | 'AI / Machine Learning' | 'DevOps / Cloud' | 'Database / Architecture' | 'Tools & Security';
  highlight?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  achievements: string[];
  skillsUsed: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
  honors?: string;
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  iconName: string;
  command: string;
}

export interface CommandHistoryEntry {
  id: string;
  timestamp: Date;
  rawInput: string;
  command: string;
  args: string[];
  outputType: 
    | 'text'
    | 'help'
    | 'about'
    | 'projects'
    | 'project_detail'
    | 'skills'
    | 'experience'
    | 'education'
    | 'certificates'
    | 'contact'
    | 'cv'
    | 'links'
    | 'open'
    | 'neofetch'
    | 'theme'
    | 'themes_list'
    | 'matrix'
    | 'snake'
    | 'sudo'
    | 'history'
    | 'ls'
    | 'cat'
    | 'error'
    | 'clear'
    | 'easter_egg';
  payload?: any;
  isError?: boolean;
}

export interface VirtualFile {
  name: string;
  type: 'file' | 'directory';
  size: string;
  updatedAt: string;
  permissions: string;
  content?: string;
  commandTrigger?: string;
}
