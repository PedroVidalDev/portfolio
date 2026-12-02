# AGENTS.md — Diretrizes de Engenharia e Padrões do Portfolio

Este arquivo define os padrões arquiteturais, de organização de código e de fluxo de trabalho que qualquer agente de IA deve seguir ao atuar neste repositório.

---

## 1. Visão Geral do Repositório

Aplicativo web em React + TypeScript + React Routes.

---

## 2. Princípios Gerais (Obrigatórios)

1. **Legibilidade acima de tudo:** escreva código simples, explícito e fácil de ler. Evite over-engineering, abstrações prematuras e complexidade desnecessária — complexidade em excesso aumenta atrito de revisão e gera conflitos de merge.
2. **Responsabilidade única:** cada camada, arquivo, função e componente deve ter um papel claro e bem delimitado. Não misture transporte, regra de negócio, persistência e apresentação no mesmo lugar.
3. **Mudanças cirúrgicas:** altere apenas o que é necessário para o escopo da tarefa. Evite refatorações amplas fora do objetivo pedido.
4. **Validação antes de encerrar:**
   - Backend: `cd backend && go test ./...` e `go build ./...`
   - Frontend: `cd frontend && npx tsc --noEmit` e `npm run lint`
5. **Fluxo de Git:** organize commits pequenos e claros por responsabilidade. Prepare o commit localmente, mas **não execute `git push`** sem validação explícita do usuário (a menos que solicitado).
6. **Filtros, buscas e paginação no Backend:** filtros, ordenações, buscas e paginação sobre coleções que crescem com o tempo ou são paginadas (ex.: histórico, catálogo, listagens de máquinas) devem ser executados **no backend (SQL/PostgreSQL)** — nunca simulados em memória sobre páginas parciais no frontend. No frontend, aplique `debounce` em campos de busca e descarte respostas fora de ordem (`requestIdRef`). Filtragem/transformação local no frontend só é aceitável para conjuntos pequenos, fechados e já 100% carregados na tela (ex.: exercícios do treino ativo) ou alternância puramente visual sobre um recorte já filtrado pelo backend (ex.: métrica exibida no gráfico).

---

## 3. Frontend — Padrão de Organização de Componentes e Páginas (`/`)

Cada página (`src/pages/`) ou componente de domínio (`src/components/`) deve ser organizado em uma **pasta própria em `PascalCase`** (ex.: `Workout/`, `MachineDetail/`, `AddMachineModal/`), evitando arquivos monolíticos que misturam JSX, estado, regras auxiliares, constantes e subcomponentes no mesmo `.tsx`.

### 3.1 Estrutura de arquivos na raiz do componente

Dentro da pasta do componente, cada responsabilidade fica isolada em um arquivo ou subpasta padronizada (crie apenas os arquivos necessários para aquele escopo):

- **`index.tsx`** — **Apresentação e composição:** contém exclusivamente a estrutura visual (JSX) e a orquestração direta dos subcomponentes, consumindo estado e ações fornecidos pelo hook principal.
- **`types.ts`** — **Tipagens e contratos:** declara interfaces/tipos de `Props`, contratos de retorno dos hooks e estruturas de dados próprias daquele escopo.
- **`consts.ts`** — **Constantes:** armazena valores estáticos, configurações fixas, opções, rótulos e mapeamentos imutáveis.
- **`helpers.ts`** — **Funções puras auxiliares:** concentra transformações de dados, formatações, filtros e cálculos sem efeitos colaterais nem dependência do ciclo de vida do React.
- **`hooks/`** — **Hooks customizados (`useNomeDoComponente.ts` ou `.tsx`):** encapsula estados locais (`useState`, `useReducer`), efeitos (`useEffect`), navegação e chamadas aos serviços (`src/services/`), expondo uma interface limpa e tipada para o `index.tsx`.
- **`<nome-do-componente>.test.tsx` (ou `tests/`)** — **Testes:** um único arquivo de teste fica na raiz da pasta do componente; múltiplos arquivos `.test.ts` / `.test.tsx` ficam agrupados em `tests/` na raiz daquele componente.
- **`components/`** — **Subcomponentes internos:** abriga os componentes filhos exclusivos utilizados pelo componente principal.

### 3.2 Estrutura fractal em `components/`

Todo subcomponente dentro de `components/` segue **exatamente a mesma estrutura** do componente principal, garantindo previsibilidade em qualquer profundidade:

- Cada subcomponente possui sua própria pasta em `PascalCase` dentro de `components/` com seu `index.tsx` e, conforme necessário, seus próprios `types.ts`, `consts.ts`, `helpers.ts`, `hooks/` e até um subnível `components/` quando possuir filhos exclusivos.
- Um subcomponente só existe na pasta `components/` do pai que de fato o renderiza (ex.: um modal exclusivo de uma tela mora em `components/` dessa tela, não em outra rota).

### 3.3 Exemplo de árvore de diretórios

```text
NomeDoComponente/
├── index.tsx                        # JSX principal e composição
├── types.ts                         # Props e contratos de estado
├── consts.ts                        # Constantes e configurações estáticas
├── helpers.ts                       # Funções puras de apoio
├── tests/                           # Pasta de testes (quando há múltiplos arquivos .test)
│   ├── nome-do-componente.test.tsx
│   └── nome-do-componente-regras.test.ts
├── hooks/
│   └── useNomeDoComponente.ts       # Estado, chamadas de serviço e ações do componente
└── components/
    ├── SubcomponenteSimples/
    │   ├── index.tsx
    │   ├── types.ts
    │   └── helpers.ts
    └── SubcomponenteComplexo/
        ├── index.tsx
        ├── types.ts
        ├── consts.ts
        ├── helpers.ts
        ├── hooks/
        │   └── useSubcomponenteComplexo.ts
        └── components/
            └── ItemInterno/
                ├── index.tsx
                ├── types.ts
                ├── consts.ts
                └── helpers.ts
```

### 3.4 Regras de Coesão e Manutenção (Frontend)

1. **Responsabilidade única por arquivo:** `index.tsx` não declara funções utilitárias soltas, constantes longas de configuração nem múltiplos componentes no mesmo arquivo.
2. **Zero exportação morta:** exporte apenas o que é efetivamente consumido por outros arquivos da pasta ou externamente.
3. **Localidade de escopo:** tipos, constantes, helpers, hooks e subcomponentes ficam no nível mais próximo de onde são usados; só sobem para a pasta pai quando compartilhados entre irmãos.
4. **Escopo global vs. local:** componentes compartilhados entre mais de uma tela moram em `src/components/` e utilitários puros compartilhados em `src/utils/` — nunca soltos dentro de uma tela específica.
5. **Código legado:** arquivos antigos que fogem do padrão devem ser ajustados progressivamente quando forem alterados, sem reescrever arquivos não relacionados à tarefa.
