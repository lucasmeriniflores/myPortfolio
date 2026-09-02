import React, { useState } from 'react';
import { 
  CommandHistoryEntry, 
  ThemeConfig, 
  Project 
} from '../types';
import { 
  DEVELOPER_PROFILE, 
  PROJECTS, 
  SKILLS, 
  CERTIFICATES,
  TERMINAL_LINKS,
  VIRTUAL_FILE_SYSTEM 
} from '../data/portfolioData';
import { SnakeGame } from './SnakeGame';

interface CommandOutputProps {
  entry: CommandHistoryEntry;
  theme: ThemeConfig;
  onExecuteCommand: (cmd: string) => void;
}

export const CommandOutput: React.FC<CommandOutputProps> = ({
  entry,
  theme,
}) => {
  const [snakeOpen, setSnakeOpen] = useState<boolean>(true);

  // Helper to render ASCII progress bar
  const renderProgressBar = (percent: number, length: number = 18) => {
    const filledLength = Math.round((percent / 100) * length);
    const emptyLength = length - filledLength;
    return '█'.repeat(filledLength) + '░'.repeat(emptyLength);
  };

  switch (entry.outputType) {
    case 'help':
      return (
        <div className="font-mono text-xs leading-relaxed space-y-2.5 py-1 text-slate-200">
          <div className="text-[#F472B6] font-bold border-b border-white/10 pb-1 flex items-center justify-between">
            <span>// COMANDOS DO TERMINAL //</span>
          </div>

          <div className="grid grid-cols-1 gap-1 pl-1">
            <div className="flex items-baseline">
              <span className="text-[#38BDF8] font-bold w-32 shrink-0">about</span>
              <span className="text-slate-300">Perfil profissional, biografia, localização e redes</span>
            </div>
            <div className="flex items-baseline">
              <span className="text-[#34D399] font-bold w-32 shrink-0">projects</span>
              <span className="text-slate-300">Projetos desenvolvidos em destaque (Nevasca Creative, Studia, Terceirão SENAC)</span>
            </div>
            <div className="flex items-baseline">
              <span className="text-[#FBBF24] font-bold w-32 shrink-0">skills</span>
              <span className="text-slate-300">Habilidades técnicas, linguagens e ferramentas</span>
            </div>
            <div className="flex items-baseline">
              <span className="text-[#C084FC] font-bold w-32 shrink-0">certificates</span>
              <span className="text-slate-300">Certificações oficiais (Senac, Cisco, Gracom, Quest)</span>
            </div>
            <div className="flex items-baseline">
              <span className="text-[#FB7185] font-bold w-32 shrink-0">cv</span>
              <span className="text-slate-300">Baixar currículo oficial em PDF</span>
            </div>
            <div className="flex items-baseline">
              <span className="text-[#818CF8] font-bold w-32 shrink-0">links</span>
              <span className="text-slate-300">Diretório de links e atalhos de navegação</span>
            </div>
            <div className="flex items-baseline">
              <span className="text-[#60A5FA] font-bold w-32 shrink-0">open &lt;alvo&gt;</span>
              <span className="text-slate-300">Abre links externos (ex: open linkedin, open github)</span>
            </div>
            <div className="flex items-baseline">
              <span className="text-[#2DD4BF] font-bold w-32 shrink-0">ls</span>
              <span className="text-slate-300">Lista arquivos do diretório virtual</span>
            </div>
            <div className="flex items-baseline">
              <span className="text-[#FB923C] font-bold w-32 shrink-0">cat &lt;arquivo&gt;</span>
              <span className="text-slate-300">Lê o conteúdo de um arquivo (ex: cat about.txt)</span>
            </div>
            <div className="flex items-baseline">
              <span className="text-[#F43F5E] font-bold w-32 shrink-0">exit</span>
              <span className="text-slate-300">Bloqueia e retorna à tela de login do PC</span>
            </div>
            <div className="flex items-baseline">
              <span className="text-[#94A3B8] font-bold w-32 shrink-0">clear</span>
              <span className="text-slate-300">Limpa a tela do terminal</span>
            </div>
          </div>

          <div className="text-slate-400 text-[11px] pt-1.5 border-t border-white/10 flex flex-wrap gap-x-4">
            <span>Dica: Pressione <strong className="text-white">[TAB]</strong> para autocompletar.</span>
            <span>Use <strong className="text-white">[▲ / ▼]</strong> para histórico de comandos.</span>
          </div>
        </div>
      );

    case 'about':
      return (
        <div className="font-mono text-xs leading-relaxed space-y-3 py-1 text-slate-200">
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
          <div className="text-[#38BDF8] font-bold tracking-wider text-sm flex items-center justify-between">
            <span>[ PERFIL // WHOAMI ]</span>
          </div>
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>

          <div className="space-y-1.5 pl-2">
            <div>
              <span className="text-slate-400 w-32 inline-block">Nome:</span>
              <span className="text-white font-bold">{DEVELOPER_PROFILE.name}</span>
              <span className="text-[#38BDF8] ml-2">({DEVELOPER_PROFILE.handle})</span>
            </div>
            <div>
              <span className="text-slate-400 w-32 inline-block">Especialização:</span>
              <span className="text-slate-200 font-semibold">{DEVELOPER_PROFILE.title}</span>
            </div>
            <div>
              <span className="text-slate-400 w-32 inline-block">Localização:</span>
              <span className="text-slate-300">{DEVELOPER_PROFILE.location}</span>
            </div>
            <div>
              <span className="text-slate-400 w-32 inline-block">Email:</span>
              <a 
                href={`mailto:${DEVELOPER_PROFILE.email}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-[#38BDF8] underline decoration-[#38BDF8]/50 transition-colors"
              >
                {DEVELOPER_PROFILE.email} ↗
              </a>
            </div>
            <div>
              <span className="text-slate-400 w-32 inline-block">LinkedIn:</span>
              <a 
                href={DEVELOPER_PROFILE.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#38BDF8] hover:text-white underline decoration-[#38BDF8]/60 transition-colors font-semibold"
              >
                {DEVELOPER_PROFILE.linkedin} ↗
              </a>
            </div>
            <div>
              <span className="text-slate-400 w-32 inline-block">GitHub:</span>
              <a 
                href={DEVELOPER_PROFILE.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#38BDF8] hover:text-white underline decoration-[#38BDF8]/60 transition-colors font-semibold"
              >
                {DEVELOPER_PROFILE.github} ↗
              </a>
            </div>
            <div>
              <span className="text-slate-400 w-32 inline-block">Portfólio Web:</span>
              <a 
                href={DEVELOPER_PROFILE.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#38BDF8] hover:text-white underline decoration-[#38BDF8]/60 transition-colors font-semibold"
              >
                {DEVELOPER_PROFILE.website} ↗
              </a>
            </div>
          </div>

          <div className="pt-2">
            <div className="text-[#38BDF8] font-semibold mb-1.5">// BIOGRAFIA & RESUMO PROFISSIONAL:</div>
            <div className="space-y-1.5 pl-2 text-slate-300 leading-relaxed">
              {DEVELOPER_PROFILE.bio.map((line, idx) => (
                <p key={idx}>▸ {line}</p>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <div className="text-[#38BDF8] font-semibold mb-1.5">// DESTAQUES & MÉTRICAS:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-2 text-slate-300">
              <div>
                <span className="text-[#38BDF8]">▪</span> Projetos em Destaque: <strong className="text-white">{PROJECTS.length}</strong>
              </div>
              <div>
                <span className="text-[#38BDF8]">▪</span> Premiações: <strong className="text-white">3º Lugar Feira QUEST 2024</strong>
              </div>
              <div>
                <span className="text-[#38BDF8]">▪</span> Certificações: <strong className="text-white">{CERTIFICATES.length} (Senac, Cisco, Gracom, CertifikEDU)</strong>
              </div>
              <div>
                <span className="text-[#38BDF8]">▪</span> Localização: <strong className="text-white">Joinville, SC - Brasil</strong>
              </div>
            </div>
          </div>

          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
        </div>
      );

    case 'projects':
      return (
        <div className="font-mono text-xs leading-relaxed space-y-3.5 py-1 text-slate-200">
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
          <div className="text-[#34D399] font-bold tracking-wider text-sm flex items-center justify-between">
            <span>PROJETOS EM DESTAQUE ({PROJECTS.length} PROJETOS)</span>
          </div>
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>

          <div className="space-y-4">
            {PROJECTS.map((p, idx) => (
              <div key={p.id} className="space-y-1.5 pl-3 border-l-2 border-[#34D399]/40 hover:border-[#34D399] transition-colors">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#34D399] font-bold">[{String(idx + 1).padStart(2, '0')}]</span>
                  <span className="text-white font-bold text-sm">{p.name}</span>
                </div>

                <div className="text-slate-300 text-xs pl-6 leading-relaxed">
                  {p.shortDesc}
                </div>

                <div className="text-[11px] text-slate-400 pl-6">
                  <span className="text-[#34D399] font-semibold">Tech Stack:</span> {p.techStack.join(' • ')}
                </div>

                {p.metrics && (
                  <div className="text-[11px] text-slate-300 pl-6 flex flex-wrap gap-x-4">
                    {p.metrics.map((m, i) => (
                      <span key={i}>
                        <span className="text-[#34D399]">▸</span> {m.label}: <strong className="text-white">{m.value}</strong>
                      </span>
                    ))}
                  </div>
                )}

                <div className="text-xs pl-6 pt-0.5 flex flex-wrap items-center gap-4">
                  {p.githubUrl && (
                    <a 
                      href={p.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-[#34D399] hover:text-white underline decoration-[#34D399]/50 transition-colors font-medium flex items-center gap-1"
                    >
                      <span>Repositório GitHub</span> ↗
                    </a>
                  )}
                  {p.liveUrl && p.liveUrl !== p.githubUrl && (
                    <a 
                      href={p.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-sky-400 hover:text-white underline decoration-sky-400/50 transition-colors font-medium flex items-center gap-1"
                    >
                      <span>Acessar Demonstração</span> ↗
                    </a>
                  )}
                  <span className="text-slate-500 text-[10px]">
                    (Detalhes: project {p.id})
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
        </div>
      );

    case 'project_detail': {
      const project = entry.payload as Project;
      if (!project) {
        return (
          <div className="font-mono text-xs text-red-400 py-1">
            zsh: projeto não encontrado. Digite <span className="text-[#34D399] font-bold">&quot;projects&quot;</span> para listar os projetos disponíveis.
          </div>
        );
      }

      return (
        <div className="font-mono text-xs leading-relaxed space-y-3 py-1 text-slate-200">
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
          <div className="text-[#34D399] font-bold text-sm flex items-center justify-between">
            <span>PROJETO: {project.name.toUpperCase()}</span>
          </div>
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>

          <div className="space-y-1 pl-2">
            <div><span className="text-slate-400 w-24 inline-block">Título:</span><span className="text-white font-semibold">{project.title}</span></div>
            <div><span className="text-slate-400 w-24 inline-block">Status:</span><span className="text-[#34D399] font-semibold">{project.status}</span></div>
            {project.githubUrl && (
              <div>
                <span className="text-slate-400 w-24 inline-block">Repositório:</span>
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-[#34D399] underline hover:text-white transition-colors"
                >
                  {project.githubUrl} ↗
                </a>
              </div>
            )}
            {project.liveUrl && (
              <div>
                <span className="text-slate-400 w-24 inline-block">Acesso:</span>
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sky-400 underline hover:text-white transition-colors"
                >
                  {project.liveUrl} ↗
                </a>
              </div>
            )}
          </div>

          <div className="pt-1.5">
            <div className="text-[#34D399] font-semibold mb-1">// DESCRIÇÃO COMPLETA:</div>
            <p className="text-slate-300 pl-2 leading-relaxed">{project.fullDesc}</p>
          </div>

          {project.metrics && (
            <div className="pt-1.5">
              <div className="text-[#34D399] font-semibold mb-1">// ESPECIFICAÇÕES TÉCNICAS:</div>
              <div className="space-y-1 pl-2">
                {project.metrics.map((m, i) => (
                  <div key={i} className="text-slate-300">
                    <span className="text-[#34D399]">▸</span> {m.label}: <strong className="text-white">{m.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-1.5">
            <div className="text-[#34D399] font-semibold mb-1">// TECNOLOGIAS UTILIZADAS:</div>
            <div className="text-slate-300 pl-2">
              {project.techStack.join(' • ')}
            </div>
          </div>

          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
        </div>
      );
    }

    case 'skills': {
      return (
        <div className="font-mono text-xs leading-relaxed space-y-3 py-1 text-slate-200">
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
          <div className="text-[#FBBF24] font-bold tracking-wider text-sm flex items-center justify-between">
            <span>HABILIDADES TÉCNICAS</span>
          </div>
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>

          <div className="space-y-2.5 pl-2">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
              <span className="text-[#FBBF24] font-bold w-36 shrink-0">Linguagens:</span>
              <span className="text-slate-200 font-medium">JavaScript, TypeScript, PHP, HTML, CSS, SQL, Java</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
              <span className="text-[#FBBF24] font-bold w-36 shrink-0">Front-end:</span>
              <span className="text-slate-200 font-medium">React.js, React Native, Expo</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
              <span className="text-[#FBBF24] font-bold w-36 shrink-0">Backend:</span>
              <span className="text-slate-200 font-medium">Node.js, PHP, Supabase</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
              <span className="text-[#FBBF24] font-bold w-36 shrink-0">Banco de Dados:</span>
              <span className="text-slate-200 font-medium">MariaDB, Supabase, mySQL</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
              <span className="text-[#FBBF24] font-bold w-36 shrink-0">Ferramentas:</span>
              <span className="text-slate-200 font-medium">Git, GitHub, Figma, Android Studio, Insomnia</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
              <span className="text-[#FBBF24] font-bold w-36 shrink-0">Idiomas:</span>
              <span className="text-slate-200 font-medium">Português (Nativo), Inglês (Intermediário).</span>
            </div>
          </div>

          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
        </div>
      );
    }

    case 'certificates':
      return (
        <div className="font-mono text-xs leading-relaxed space-y-3 py-1 text-slate-200">
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
          <div className="text-[#C084FC] font-bold tracking-wider text-sm flex items-center justify-between">
            <span>CERTIFICADOS & CREDENCIAIS OFICIAIS ({CERTIFICATES.length})</span>
          </div>
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>

          <div className="space-y-2.5 pl-2">
            {CERTIFICATES.map((c, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs pl-2 border-l border-[#C084FC]/30">
                <div>
                  <span className="text-[#C084FC] mr-2">[{String(i + 1).padStart(2, '0')}]</span>
                  <span className="text-white font-semibold">{c.title}</span>
                  <span className="text-slate-400 ml-2">— {c.organization}</span>
                </div>
                <span className="text-slate-400 text-[11px] font-mono sm:text-right shrink-0">{c.date}</span>
              </div>
            ))}
          </div>

          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
        </div>
      );

    case 'cv':
      return (
        <div className="font-mono text-xs leading-relaxed space-y-1.5 py-1 text-slate-200">
          <div className="text-[#FB7185] font-bold">
            CURRICULUM VITAE // LUCAS MERINI FLORES
          </div>
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
          <div className="text-slate-300">
            Arquivo alvo: <span className="text-white font-semibold">cv_lucasflores.pdf</span> (Tamanho: ~2.4 MB)
          </div>
          <div className="text-slate-200 pt-1">
            Deseja realizar o download do currículo em formato PDF? <span className="text-[#38BDF8] font-bold">[Y/N]</span>
          </div>
          <div className="text-slate-400 text-[11px]">
            &gt; Digite <span className="text-[#34D399] font-bold">y</span> para confirmar ou <span className="text-[#FB7185] font-bold">n</span> para cancelar no prompt abaixo.
          </div>
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
        </div>
      );

    case 'links':
      return (
        <div className="font-mono text-xs leading-relaxed space-y-3 py-1 text-slate-200">
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>
          <div className="text-[#818CF8] font-bold tracking-wider text-sm flex items-center justify-between">
            <span>DIRETÓRIO DE LINKS EXTERNOS ({TERMINAL_LINKS.length})</span>
          </div>
          <div className="text-slate-500">
            --------------------------------------------------------------------------------
          </div>

          <div className="space-y-2.5 pl-2">
            {TERMINAL_LINKS.map((link, idx) => (
              <div key={link.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pl-2 border-l border-[#818CF8]/30">
                <div>
                  <span className="text-[#818CF8] mr-2">[{String(idx + 1).padStart(2, '0')}]</span>
                  <a 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-white font-semibold hover:text-[#818CF8] underline transition-colors"
                  >
                    {link.name} ↗
                  </a>
                  <span className="text-slate-400 ml-2 text-xs">— {link.description}</span>
                </div>
                <span className="text-slate-500 text-[10px] sm:text-right font-mono">
                  open {link.id}
                </span>
              </div>
            ))}
          </div>

          <div className="text-slate-400 text-[11px] pt-1 border-t border-white/10">
            Dica: Você pode digitar por exemplo <span className="text-[#818CF8] font-bold">&quot;open linkedin&quot;</span> ou <span className="text-[#818CF8] font-bold">&quot;open github&quot;</span> diretamente no terminal.
          </div>
        </div>
      );

    case 'open':
      return (
        <div className="font-mono text-xs py-1 space-y-1">
          {entry.isError ? (
            <div className="text-red-400">{entry.payload}</div>
          ) : (
            <div className="text-[#60A5FA] flex items-center gap-2">
              <span>{entry.payload?.message || 'Link aberto com sucesso!'}</span>
              {entry.payload?.url && (
                <a 
                  href={entry.payload.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white underline hover:text-[#60A5FA]"
                >
                  [{entry.payload.url}] ↗
                </a>
              )}
            </div>
          )}
        </div>
      );

    case 'snake':
      return snakeOpen ? (
        <div className="py-1">
          <SnakeGame theme={theme} onClose={() => setSnakeOpen(false)} />
        </div>
      ) : (
        <div className="font-mono text-xs text-slate-400 py-1">
          Sessão do Snake finalizada. Digite <span className="text-[#4ADE80] font-semibold">&quot;snake&quot;</span> para jogar novamente.
        </div>
      );

    case 'ls':
      return (
        <div className="font-mono text-xs py-1 space-y-1.5 text-slate-300">
          <div className="text-slate-400 text-[11px]">
            total {Object.keys(VIRTUAL_FILE_SYSTEM).length} arquivos
          </div>
          <div className="space-y-0.5 pt-0.5">
            <div className="flex gap-4 text-slate-400">
              <span className="w-24">drwxr-xr-x</span>
              <span className="w-14 text-right">192</span>
              <span className="w-28 hidden sm:inline">Sep  1 20:59</span>
              <span className="text-[#2DD4BF] font-bold">.</span>
            </div>
            <div className="flex gap-4 text-slate-400">
              <span className="w-24">drwxr-xr-x</span>
              <span className="w-14 text-right">96</span>
              <span className="w-28 hidden sm:inline">Jan  1 00:00</span>
              <span className="text-[#2DD4BF] font-bold">..</span>
            </div>
            {Object.values(VIRTUAL_FILE_SYSTEM).map((file) => (
              <div key={file.name} className="flex gap-4">
                <span className="text-slate-500 w-24">{file.permissions}</span>
                <span className="text-slate-400 w-14 text-right">{file.size}</span>
                <span className="text-slate-500 w-28 hidden sm:inline">{file.updatedAt}</span>
                <span 
                  className={`font-semibold ${
                    file.name.endsWith('.txt') ? 'text-[#38BDF8]' :
                    file.name.endsWith('.json') ? 'text-[#34D399]' :
                    file.name.endsWith('.md') ? 'text-[#FBBF24]' :
                    file.name.endsWith('.key') ? 'text-red-400' : 'text-white'
                  }`}
                >
                  {file.name}
                </span>
              </div>
            ))}
          </div>
          <div className="text-[11px] text-slate-500 pt-1">
            Dica: Digite <span className="text-[#FB923C] font-semibold">&quot;cat &lt;nome-do-arquivo&gt;&quot;</span> para ler o arquivo.
          </div>
        </div>
      );

    case 'cat':
      return (
        <div className="font-mono text-xs py-1 space-y-1 text-slate-200">
          <pre className="whitespace-pre-wrap leading-relaxed text-[#FB923C]/90">
            {entry.payload}
          </pre>
        </div>
      );

    default:
      return (
        <div className="font-mono text-xs py-1">
          {entry.isError ? (
            <div className="text-red-400">
              {entry.payload || `zsh: command not found: "${entry.rawInput}". Digite "help" para ver os comandos.`}
            </div>
          ) : (
            <div className="text-slate-200 whitespace-pre-wrap">
              {entry.payload}
            </div>
          )}
        </div>
      );
  }
};
