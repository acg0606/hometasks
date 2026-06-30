
## 1. Architecture Design
```mermaid
graph TB
    A["Frontend (Next.js + React + TypeScript)"] --> B["Armazenamento Local (localStorage)"]
    A --> C["Vercel (Deploy)"]
    B --> D["Dados de Tarefas (JSON)"]
    B --> E["Imagens (Base64)"]
```

## 2. Technology Description
- **Frontend**: Next.js 14 + React 18 + TypeScript + Tailwind CSS 3
- **State Management**: React Hooks + localStorage
- **Storage**: localStorage para persistência de dados no navegador
- **Imagens**: Armazenamento em Base64 para simplicidade inicial
- **Deploy**: Vercel

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Dashboard principal com resumo e lista de tarefas |
| /tasks/new | Formulário para criar nova tarefa |
| /tasks/[id] | Página de detalhes da tarefa com upload de fotos |
| /history | Histórico diário de tarefas |

## 4. Data Model
### 4.1 Data Model Definition
```mermaid
erDiagram
    TASK {
        string id PK
        string title
        string description
        string category
        date dueDate
        date createdAt
        string status "pending|completed"
        string photoBefore
        string photoAfter
        date completedAt
    }
```

### 4.2 Type Definitions
```typescript
type TaskStatus = 'pending' | 'completed';

type Task = {
  id: string;
  title: string;
  description: string;
  category: string;
  dueDate: string;
  createdAt: string;
  status: TaskStatus;
  photoBefore?: string;
  photoAfter?: string;
  completedAt?: string;
};
```
