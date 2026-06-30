export type TaskStatus = 'pending' | 'completed';

export type Task = {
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
