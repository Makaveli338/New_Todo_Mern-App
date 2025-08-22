import { useDispatch } from 'react-redux';
import { toggleTask, editTask, deleteTask } from '../redux/taskSlice';
import { useState } from 'react';

export default function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.text); // backend uses "text"

  const handleSave = () => {
    dispatch(editTask({ id: task._id, text }));
    setIsEditing(false);
  };

  const handleToggle = () => {
    dispatch(toggleTask({ id: task._id, completed: !task.completed }));
  };

  const handleDelete = () => {
    dispatch(deleteTask(task._id));
  };

  return (
    <div className="flex items-center justify-between bg-gray-100 border border-gray-300 rounded-lg py-2 px-4 mb-3 shadow-sm">
      {/* Checkbox */}
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          className="w-4 h-4 accent-blue-500"
        />
      </div>

      {/* Task content */}
      <div className="flex-1 mx-4">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="border border-gray-300 rounded px-2 py-1 w-full text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              onClick={handleSave}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors"
            >
              Save
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <span
              className={`text-gray-800 text-sm ${
                task.completed ? 'line-through text-gray-400' : ''
              }`}
            >
              {task.text}
            </span>
            <div className="flex gap-2 ml-4">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded text-sm transition-colors"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
