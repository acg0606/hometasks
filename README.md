# HomeTasks

Aplicacao web para gestao de tarefas domesticas com dashboard, historico diario e registro de fotos antes e depois de cada atividade.

## Funcionalidades

- Criacao de tarefas com titulo, descricao, categoria e data de vencimento
- Dashboard com resumo de tarefas pendentes e concluidas
- Filtro por status para facilitar o acompanhamento do dia
- Tela de detalhes para marcar tarefa como concluida ou reabrir
- Upload de imagens antes e depois, com suporte a camera e arrastar e soltar
- Historico por data com contadores de tarefas concluidas e pendentes
- Persistencia local no navegador usando `localStorage`

## Stack

- React 18
- TypeScript
- Vite
- React Router DOM
- Zustand
- Tailwind CSS
- Lucide React

## Como rodar o projeto

### Requisitos

- Node.js 18 ou superior
- npm

### Instalacao

```bash
npm install
```

### Ambiente de desenvolvimento

```bash
npm run dev
```

### Build de producao

```bash
npm run build
```

### Preview local da build

```bash
npm run preview
```

## Estrutura principal

- `src/pages`: telas principais da aplicacao
- `src/components`: componentes reutilizaveis
- `src/store`: estado global e persistencia das tarefas
- `src/types`: tipagens do dominio

## Fluxo da aplicacao

1. O usuario cria uma tarefa com informacoes basicas e, opcionalmente, imagens.
2. A tarefa aparece no dashboard com status pendente.
3. Na tela de detalhes, e possivel anexar evidencias e concluir a tarefa.
4. Todas as informacoes ficam salvas localmente no navegador.
5. O historico permite consultar as tarefas por dia.

## Deploy

O projeto inclui configuracao para deploy na Vercel em `vercel.json`.

## Licenca

Este projeto esta licenciado sob a licenca MIT. Consulte o arquivo `LICENSE`.
