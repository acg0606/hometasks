
## 1. Product Overview
Sistema de controle de atividades domésticas com registro de tarefas, evidências fotográficas (antes/depois) e relatórios diários.
- Solução para organizar tarefas de casa e manter histórico de realizações
- Público alvo: famílias e indivíduos que desejam gerenciar rotinas domésticas

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Usuário Padrão | Registro local no navegador | Criar tarefas, adicionar evidências, visualizar relatórios |

### 2.2 Feature Module
1. **Dashboard**: visão geral das tarefas, resumo diário, relatório de status
2. **Criar/Editar Tarefa**: formulário para cadastrar tarefa com categoria e descrição
3. **Detalhes da Tarefa**: visualizar informações, upload de fotos antes/depois, marcar como concluída
4. **Histórico**: ver atividades concluidas e pendentes por data

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Dashboard | Resumo Diário | Mostrar tarefas pendentes e concluídas do dia, contadores |
| Dashboard | Lista de Tarefas | Visualizar tarefas, filtrar por status (pendente/concluída), acessar detalhes |
| Criar Tarefa | Formulário | Campo para nome, descrição, categoria, data de vencimento |
| Detalhes da Tarefa | Upload de Evidências | Upload de fotos "antes" e "depois", preview das imagens |
| Detalhes da Tarefa | Ações | Marcar tarefa como concluída, editar, excluir |
| Histórico | Relatório Diário | Visualizar tarefas por data selecionada |

## 3. Core Process
Fluxo principal do usuário:
1. Acessa o Dashboard e visualiza tarefas pendentes
2. Cria nova tarefa pelo formulário
3. Quando começar a tarefa, acessa detalhes e faz upload da foto "antes"
4. Ao finalizar, faz upload da foto "depois" e marca tarefa como concluída
5. Visualiza relatório diário no Dashboard ou Histórico

```mermaid
flowchart TD
  A["Dashboard"] --> B["Criar Nova Tarefa"]
  A --> C["Visualizar Tarefa"]
  B --> A
  C --> D["Upload Foto Antes"]
  D --> E["Upload Foto Depois"]
  E --> F["Marcar Como Concluída"]
  F --> A
  A --> G["Histórico Diário"]
```

## 4. User Interface Design
### 4.1 Design Style
- Cores primárias: azul (#2563eb) e verde (#10b981)
- Botões: arredondados, com sombra suave
- Fontes: Poppins para títulos, Inter para texto
- Layout: cards com sombra, navegação no topo
- Ícones: uso de ícones de tarefas domésticas (escova, carrinho de compras, etc.)

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Dashboard | Resumo | Cards coloridos com contadores, fundo claro, animação de entrada |
| Dashboard | Lista Tarefas | Cards com status visual (pendente/concluída), ícones de categoria |
| Formulário | Tarefa | Campos com bordas suaves, validação visual, botão principal destacado |
| Detalhes Tarefa | Upload | Área dropzone para fotos, preview em grid, botões de ação |
| Histórico | Relatório | Calendário para selecionar data, lista de tarefas do dia |

### 4.3 Responsiveness
Design desktop-first com adaptação para mobile (telas menores que 768px), otimizado para toque em dispositivos móveis.
