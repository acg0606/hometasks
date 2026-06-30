import { useState } from 'react';
import { TaskCard } from '@/components/TaskCard';
import { useTaskStore } from '@/store/useTaskStore';
import { ArrowLeft, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const History = () => {
  const navigate = useNavigate();
  const tasks = useTaskStore((state) => state.tasks);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  // Group tasks by date
  const groupedTasks = tasks.reduce((acc, task) => {
    const date = new Date(task.createdAt).toISOString().split('T')[0];
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(task);
    return acc;
  }, {} as Record<string, typeof tasks>);

  const dates = Object.keys(groupedTasks).sort().reverse();

  const selectedDateTasks = groupedTasks[selectedDate] || [];
  const completedCount = selectedDateTasks.filter(
    (task) => task.status === 'completed'
  ).length;
  const pendingCount = selectedDateTasks.filter(
    (task) => task.status === 'pending'
  ).length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/')}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Histórico</h1>
        <p className="text-gray-600">Veja suas tarefas por dia</p>
      </div>

      {/* Date Selector */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex items-center space-x-4">
          <Calendar className="w-6 h-6 text-gray-500" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {selectedDateTasks.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 rounded-lg text-center">
              <p className="text-2xl font-bold text-green-600">{completedCount}</p>
              <p className="text-sm text-green-700">Concluídas</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg text-center">
              <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
              <p className="text-sm text-yellow-700">Pendentes</p>
            </div>
          </div>
        )}
      </div>

      {/* Tasks List */}
      {selectedDateTasks.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl shadow-md">
          <p className="text-gray-500 text-lg">
            Nenhuma tarefa para esta data
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {selectedDateTasks
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
        </div>
      )}

      {/* Date List */}
      {dates.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Outras datas
          </h2>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="space-y-2">
              {dates.filter((d) => d !== selectedDate).map((date) => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-between"
                >
                  <span className="text-gray-700">
                    {new Date(date).toLocaleDateString('pt-BR', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {groupedTasks[date].length} tarefa(s)
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
