# Curso de React para Iniciantes — Inscrição

Aplicação em **React + TypeScript** que implementa um formulário multi-step
de inscrição para o evento *Curso de React para Iniciantes*. O projeto foi
construído como trabalho da disciplina Optativa de React e cobre os tópicos
solicitados no enunciado.

## Conteúdos demonstrados

| Tópico              | Onde está                                                              |
| ------------------- | ---------------------------------------------------------------------- |
| **TypeScript**      | Todo o projeto (tipos em `src/types`, schemas em `src/schemas`)        |
| **JSX**             | Todos os componentes em `src/components` e `src/pages`                 |
| **Componentes**     | `Input`, `Button`, `RadioGroup`, `Stepper`, `StepCard`, `Layout`       |
| **Props**           | Cada componente recebe props tipadas (ver suas interfaces)             |
| **Ciclo de vida**   | `useEffect` para foco inicial, hidratação do storage, redirecionamento |
| **Rotas**           | `react-router-dom` em `src/routes.tsx` (`/etapa-1`, `/etapa-2`, etc.)  |
| **useState**        | `src/pages/Etapa3Confirmacao.tsx` (estado local de confirmação)        |
| **useEffect**       | `Etapa1Dados`, `Etapa2Preferencias`, `Layout`, `useLocalStorage`       |
| **useRef**          | `Etapa1Dados` (foco no primeiro campo) e `useLocalStorage`             |
| **useContext**      | `useInscricao` consome o `InscricaoContext`                            |
| **useReducer**      | `InscricaoProvider` gerencia todo o fluxo de etapas                    |
| **React Hook Form** | Todas as etapas com formulário                                         |
| **Zod**             | `src/schemas/inscricao.ts` + `@hookform/resolvers/zod`                 |
| **Hook customizado**| `useLocalStorage` em `src/hooks/useLocalStorage.ts`                    |

## Fluxo da aplicação

1. **Etapa 1 — Dados do participante** (`/etapa-1`)
   - Nome completo (mínimo 5 caracteres)
   - E-mail válido
   - Telefone obrigatório (com máscara)
   - CPF com 11 dígitos (com máscara)
2. **Etapa 2 — Preferências** (`/etapa-2`)
   - Turno preferido (Manhã / Tarde / Noite)
   - Possui experiência com programação? (Sim / Não)
   - Área de atuação (Estudante, Professor, Desenvolvedor, Outro)
3. **Etapa 3 — Confirmação** (`/etapa-3`)
   - Exibe um resumo dos dados preenchidos com opção de editar cada etapa
   - Ao confirmar, os dados são exibidos no `console.log` e a inscrição é
     salva no `localStorage`

O usuário pode navegar livremente para etapas anteriores (botão *Voltar*,
links *Editar* no resumo e cliques no `Stepper`). Todo o progresso é
persistido em `localStorage` (chave `@curso-react:inscricao`).

## Estrutura

```
src/
├── App.tsx                       # Composição Provider + Router
├── main.tsx
├── index.css                     # Tokens de design + reset
├── routes.tsx                    # Rotas (react-router-dom)
├── types/
│   └── inscricao.ts              # Tipos de domínio
├── schemas/
│   └── inscricao.ts              # Schemas Zod (validação)
├── utils/
│   └── formatters.ts             # Máscaras + rótulos
├── hooks/
│   └── useLocalStorage.ts        # Hook customizado
├── contexts/
│   ├── InscricaoContext.ts       # createContext + tipos
│   ├── InscricaoProvider.tsx     # Provider com useReducer
│   └── useInscricao.ts           # Hook consumidor
├── components/
│   ├── Button/
│   ├── Input/
│   ├── RadioGroup/
│   ├── Stepper/
│   ├── StepCard/
│   └── Layout/
└── pages/
    ├── Etapa1Dados.tsx
    ├── Etapa2Preferencias.tsx
    ├── Etapa3Confirmacao.tsx
    └── Etapa3Confirmacao.module.css
```

## Como rodar

Pré-requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev      # ambiente de desenvolvimento (http://localhost:5173)
npm run build    # build de produção
npm run preview  # serve o build localmente
npm run lint     # ESLint
```

## "Backend" via localStorage

O hook `useLocalStorage` é utilizado pelo `InscricaoProvider` para persistir
o estado do reducer. Toda alteração no estado (campos preenchidos, etapa
atual, inscrições já confirmadas) é gravada automaticamente, permitindo que
o usuário **recarregue a página sem perder o progresso**. As inscrições
confirmadas ficam armazenadas em `localStorage` na chave
`@curso-react:inscricao` dentro do array `inscricoes`.
