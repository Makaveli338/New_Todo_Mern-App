import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { fetchTasks } from '../redux/taskSlice';

export default function ListTask() {
  const dispatch = useDispatch();

  const { items: tasks, loading, error } = useSelector(state => state.tasks);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  // Filter the tasks based on current selection
  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.completed;
    if (filter === 'not') return !task.completed;
    return true;
  });

  return (
    <div className="mb-4">
      {/* Filter Buttons */}
      <div className="flex gap-2 mb-3">
        {['all', 'done', 'not'].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-1 rounded-md text-sm font-medium ${
              filter === type
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
            } transition-colors`}
          >
            {type === 'all' ? 'All' : type === 'done' ? 'Done' : 'Not Done'}
          </button>
        ))}
      </div>

      {/* Status Messages */}
      {loading && <p className="text-gray-500">Loading tasks...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      {/* Render filtered tasks */}
      {filteredTasks.length > 0 ? (
        filteredTasks.map(task => (
          <Task key={task._id} task={task} />
        ))
      ) : (
        <p className="text-gray-500">No tasks found.</p>
      )}
    </div>
  );
}
