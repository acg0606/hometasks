import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PhotoUpload } from '@/components/PhotoUpload';
import { useTaskStore } from '@/store/useTaskStore';
import { Task, TaskStatus } from '@/types/task';
import {
  ArrowLeft,
  Trash2,
  CheckCircle2,
  Undo2,
  ShoppingCart,
  Home,
  Sparkles,
  Utensils,
  Briefcase,
} from 'lucide-react';

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'limpeza':
      return <Sparkles className="w-6 h-6 text-blue-500" />;
    case 'compras':
      return <ShoppingCart className="w-6 h-6 text-green-500" />;
    case 'cozinha':
      return <Utensils className="w-6 h-6 text-orange-500" />;
    case 'trabalho':
      return <Briefcase className="w-6 h-6 text-purple-500" />;
    default:
      return <Home className="w-6 h-6 text-gray-500" />;
  }
};

export const TaskDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const task = useTaskStore((state) => state.getTaskById(id!));
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const [localTask, setLocalTask] = useState<Task | undefined>(task);

  if (!localTask) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <p className="text-gray-500">Tarefa não encontrada</p>
      </div>
    );
  }

  const handlePhotoBeforeChange = (photo: string | undefined) => {
    const updated = { ...localTask, photoBefore: photo };
    setLocalTask(updated);
    updateTask(localTask.id, { photoBefore: photo });
  };

  const handlePhotoAfterChange = (photo: string | undefined) => {
    const updated = { ...localTask, photoAfter: photo };
    setLocalTask(updated);
    updateTask(localTask.id, { photoAfter: photo });
  };

  const handleToggleComplete = () => {
    const newStatus: TaskStatus = localTask.status === 'pending' ? 'completed' : 'pending';
    const updated: Task = {
      ...localTask,
      status: newStatus,
      completedAt: newStatus === 'completed' ? new Date().toISOString() : undefined,
    };
    setLocalTask(updated);
    updateTask(localTask.id, {
      status: newStatus,
      completedAt: updated.completedAt,
    });
  };

  const handleDelete = () => {
    if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
      deleteTask(localTask.id);
      navigate('/');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/')}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>

      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start space-x-4">
            <div className="mt-1">{getCategoryIcon(localTask.category)}</div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                {localTask.title}
              </h1>
              {localTask.description && (
                <p className="text-gray-600 mb-2">{localTask.description}</p>
              )}
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="capitalize">{localTask.category}</span>
                <span>•</span>
                <span>
                  Vencimento: {new Date(localTask.dueDate).toLocaleDateString('pt-BR')}
                </span>
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handleToggleComplete}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                localTask.status === 'completed'
                  ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {localTask.status === 'completed' ? (
                <>
                  <Undo2 className="w-5 h-5" />
                  <span>Desfazer</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Concluir</span>
                </>
              )}
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center space-x-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
              <span>Excluir</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <PhotoUpload
            label="Foto Antes"
            currentPhoto={localTask.photoBefore}
            onPhotoChange={handlePhotoBeforeChange}
          />
          <PhotoUpload
            label="Foto Depois"
            currentPhoto={localTask.photoAfter}
            onPhotoChange={handlePhotoAfterChange}
          />
        </div>

        {localTask.status === 'completed' && localTask.completedAt && (
          <div className="mt-8 p-4 bg-green-50 rounded-lg">
            <p className="text-green-700">
              ✅ Tarefa concluída em{' '}
              {new Date(localTask.completedAt).toLocaleString('pt-BR')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
