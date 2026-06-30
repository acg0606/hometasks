import { Link } from 'react-router-dom';
import { Task } from '@/types/task';
import {
  CheckCircle2,
  Clock,
  ShoppingCart,
  Home,
  Sparkles,
  Utensils,
  Briefcase,
} from 'lucide-react';

interface TaskCardProps {
  task: Task;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'limpeza':
      return <Sparkles className="w-5 h-5 text-blue-500" />;
    case 'compras':
      return <ShoppingCart className="w-5 h-5 text-green-500" />;
    case 'cozinha':
      return <Utensils className="w-5 h-5 text-orange-500" />;
    case 'trabalho':
      return <Briefcase className="w-5 h-5 text-purple-500" />;
    default:
      return <Home className="w-5 h-5 text-gray-500" />;
  }
};

export const TaskCard = ({ task }: TaskCardProps) => {
  return (
    <Link
      to={`/tasks/${task.id}`}
      className="block bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4">
          <div className="mt-1">
            {task.status === 'completed' ? (
              <CheckCircle2 className="w-8 h-8 text-green-500" />
            ) : (
              <Clock className="w-8 h-8 text-yellow-500" />
            )}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-1">
              {task.title}
            </h3>
            {task.description && (
              <p className="text-gray-600 text-sm mb-2">{task.description}</p>
            )}
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                {getCategoryIcon(task.category)}
                <span className="text-gray-500 capitalize">{task.category}</span>
              </div>
              <div className="text-gray-400">
                {new Date(task.dueDate).toLocaleDateString('pt-BR')}
              </div>
            </div>
          </div>
        </div>
        <div
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            task.status === 'completed'
              ? 'bg-green-100 text-green-700'
              : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {task.status === 'completed' ? 'Concluída' : 'Pendente'}
        </div>
      </div>
    </Link>
  );
};
