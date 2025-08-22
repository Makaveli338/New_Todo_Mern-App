import AddTask from './components/AddTask';
import ListTask from './components/ListTask';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans">
      <h1 className="text-3xl font-bold text-center text-red-800 mb-4">📝 ToDo App</h1>
      <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-6">
        <AddTask />
        <hr className="my-4 border-gray-300" />
        <ListTask />
      </div>
    </div>
  );
}
