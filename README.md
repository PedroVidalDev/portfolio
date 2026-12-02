# Pedro Vidal — Portfólio em Quadrinhos (HQ)

Portfólio pessoal interativo desenvolvido em **React + TypeScript + Vite**, projetado com estética de **revista em quadrinhos (Comic Book / Pop-Art)**, ilustrações temáticas, onomatopeias clicáveis e navegação entre páginas com **animação real de folha dobrando (corner-peel page fold)**.

---

## Destaques

- **Experiência de revista em quadrinhos (4 páginas):**
  - **Página 01 — Início (Capa):** apresentação, balão de fala, download de CV, links sociais, contadores animados (`XP`, `ARC`, `PWR`) e painel artístico com onomatopeias interativas ao clique.
  - **Página 02 — Experiência, Habilidades & Formação:** abas em quadrinhos para trajetória profissional, stack técnica em cards colecionáveis e formação acadêmica/certificados.
  - **Página 03 — Projetos:** vitrine interativa de projetos com seletor rápido, tags de tecnologias, links de código e deploy.
  - **Página 04 — Contato:** sinal de chamada em HQ, links diretos (desktop) e formulário integrado ao **EmailJS** com máscara de telefone e validação.
- **Virada de página com dobra real em 60fps:** recorte geométrico dinâmico (`clip-path`) + aba dobrada do verso da folha em SVG com gradiente cilíndrico, halftone e sombras projetadas, acionável pelo header, rodapé, **orelha dobrada no canto inferior direito** ou teclas **`←` / `→`**.
- **Internacionalização (i18n):** suporte completo a **Português (PT-BR)** e **Inglês (EN-US)** com persistência no `localStorage`.
- **Responsivo para desktop e mobile:** layout adaptado para caber na viewport no desktop e simplificado para leitura confortável em telas menores.

---

## Stack Tecnológica

- **React 19** + **TypeScript 5.9**
- **Vite 7** (`@vitejs/plugin-react-swc`)
- **styled-components 6**
- **i18next** + **react-i18next**
- **EmailJS** (`@emailjs/browser`) + **react-toastify**
- **react-icons** (`fa6` / `di`)
- **ESLint** + **Prettier**

---

## Estrutura do Projeto

O projeto segue o padrão modular descrito em [`AGENTS.md`](./AGENTS.md), isolando JSX (`index.tsx`), tipagens (`types.ts`), constantes (`consts.ts`), funções puras (`helpers.ts`), estilos (`styles.ts`) e hooks (`hooks/`) dentro de cada componente ou página:

```text
src/
├── assets/                   # Ilustrações HQ, stickers, CV em PDF, ícones e projetos
├── components/
│   ├── ComicBookShell/       # Casca da revista, barra de páginas e navegação por teclado
│   ├── ComicBurst/           # Onomatopeias SVG interativas
│   ├── ComicPageFlip/        # Física de dobra de folha (geometry helpers + hook rAF)
│   ├── FloatingSpiderWeb/    # Teias flutuantes de fundo
│   ├── HeaderSection/        # Cabeçalho HQ + seletor de idioma + menu mobile
│   ├── Icon/                 # Wrapper tipado para react-icons
│   ├── SpiderSticker/        # Stickers recortados com animação sutil
│   └── SpiderWebDecor/       # Teias vetoriais de canto
├── constants/                # Links sociais globais
├── contexts/LanguageContext/ # Contexto de idioma (PT-BR / EN-US)
├── hooks/useCountUp/         # Hook de contagem animada
├── pages/
│   ├── HomeSection/          # Página 01 — Capa / Apresentação
│   ├── ExperienceSection/    # Página 02 — Experiência, Habilidades e Formação
│   ├── ProjectsSection/      # Página 03 — Projetos
│   └── ContactSection/       # Página 04 — Contato (EmailJS)
├── themes/                   # Tokens de tema HQ e GlobalStyle
├── translations/             # Dicionários pt-BR.json e en-US.json
└── utils/                    # Utilitário de notificações (toast)
```

---

## Como Executar Localmente

### Pré-requisitos

- Node.js 18+ e npm

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente (opcional para envio de e-mail)

Crie um arquivo `.env` na raiz do projeto com suas credenciais do [EmailJS](https://www.emailjs.com/):

```env
VITE_EMAILJS_SERVICE_ID=seu_service_id
VITE_EMAILJS_TEMPLATE_ID=seu_template_id
VITE_EMAILJS_PUBLIC_KEY=sua_public_key
```

### 3. Rodar em desenvolvimento

```bash
npm run dev
```

---

## Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento Vite |
| `npm run build` | Executa checagem de tipos (`tsc -b`) e gera build de produção |
| `npm run preview` | Visualiza localmente o build de produção |
| `npm run lint` | Executa o ESLint em todo o repositório |
| `npx tsc --noEmit` | Valida tipagem TypeScript sem emitir arquivos |
