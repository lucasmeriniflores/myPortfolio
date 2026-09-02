# 💻 Portfólio Terminal CLI — Lucas Merini Flores

> Portfólio interativo desenvolvido em **React 18**, **TypeScript**, **Tailwind CSS** e **Motion**, simulando uma experiência imersiva de sistema operacional com tela de login, terminal ZSH, efeitos sonoros mecânicos, mini-game e atalhos rápidos.

---

## ✨ Funcionalidades Principais

- 🔒 **Tela Inicial / Lock Screen de SO**:
  - Horário em tempo real no topo.
  - Foto de perfil personalizável (com suporte a upload local ou arquivo estático).
  - Campo de senha interativo (com dica amigável: qualquer senha desbloqueia o sistema).
  - 🕺 **Easter Egg Secreto**
- 🖥️ **Terminal ZSH Interativo**:
  - Prompt com sintaxe colorida, histórico de comandos (`↑` e `↓`) e autocompletar inteligente com tecla `Tab`.
  - Janela gráfica cinza grafite com botões clássicos de janela (fechar, minimizar e tela cheia).
- 📜 **Comandos Disponíveis**:
  - `help` — Lista todos os comandos e suas respectivas cores.
  - `about` / `whoami` — Exibe biografia, formação e histórico profissional.
  - `projects` / `project <nome>` — Exibe os projetos em destaque e detalhes com links diretos.
  - `skills` — Matriz de tecnologias e proficiências.
  - `certificates` — Lista de certificações, cursos e premiações.
  - `cv` — Solicita confirmação (`y/n`) e inicia o download do currículo `cv_lucasflores.pdf`.
  - `links` / `open <nome_ou_numero>` — Abre repositórios, LinkedIn, e-mail e links no navegador.
  - `ls` e `cat <arquivo>` — Navegação pelo sistema de arquivos virtual (`about.txt`, `skills.md`, `projects.json`, `nao_abra.txt`, etc.).
  - `exit` — Bloqueia e retorna suavemente para a tela de login.
  - `clear` — Limpa o histórico de exibição do terminal.
- 🐍 **Jogo da Cobrinha Secreto**:
  - Mini-game da cobrinha em caracteres e blocos translúcidos integrado ao terminal, com controle por `W/A/S/D` ou setas e sistema de recorde local.
- 🔊 **Feedback Sonoro**:
  - Sons sintetizados via Web Audio API para digitação, execução de comandos, sucessos e erros (sem arquivos pesados de áudio).

---

## 🛠️ Tecnologias Utilizadas

- **React 18** + **Vite**
- **TypeScript**
- **Tailwind CSS**
- **Motion** (Framer Motion)
- **Lucide React** (Ícones)
- **Web Audio API** (Sons mecânicos e bips de terminal)

---

## 📄 Licença

Distribuído sob a licença MIT. Sinta-se à vontade para utilizar, modificar e expandir!
