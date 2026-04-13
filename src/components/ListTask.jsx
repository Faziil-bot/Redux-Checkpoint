import { useState } from 'react';
import { useSelector } from 'react-redux';
import Task from './Task';

const ListTask = () => {
  const tasks = useSelector((state) => state.tasks.tasks);
  const [filter, setFilter] = useState('all'); // 'all' | 'done' | 'notDone'

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.isDone;
    if (filter === 'notDone') return !task.isDone;
    return true; // 'all'
  });

  return (
    <div>
      {/* Filter buttons */}
      <div style={{ marginBottom: '15px' }}>
        <button
          onClick={() => setFilter('all')}
          style={{ marginRight: '10px', fontWeight: filter === 'all' ? 'bold' : 'normal' }}
        >
          All
        </button>
        <button
          onClick={() => setFilter('done')}
          style={{ marginRight: '10px', fontWeight: filter === 'done' ? 'bold' : 'normal' }}
        >
          Done
        </button>
        <button
          onClick={() => setFilter('notDone')}
          style={{ fontWeight: filter === 'notDone' ? 'bold' : 'normal' }}
        >
          Not Done
        </button>
      </div>

      {/* Task list */}
      {filteredTasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        filteredTasks.map((task) => <Task key={task.id} task={task} />)
      )}
    </div>
  );
};

export default ListTask;