import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleDone, editTask } from '../redux/tasksSlice';

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleToggle = () => {
    dispatch(toggleDone(task.id));
  };

  const handleSaveEdit = () => {
    if (newDesc.trim() !== '') {
      dispatch(editTask({ id: task.id, newDescription: newDesc }));
    }
    setIsEditing(false);
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px',
        margin: '5px 0',
        background: '#f9f9f9',
        borderRadius: '5px',
      }}
    >
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={handleToggle}
        style={{ marginRight: '15px' }}
      />

      {isEditing ? (
        <input
          type="text"
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
          style={{ flex: 1, padding: '5px' }}
        />
      ) : (
        <span
          style={{
            flex: 1,
            textDecoration: task.isDone ? 'line-through' : 'none',
            color: task.isDone ? 'gray' : 'black',
          }}
        >
          {task.description}
        </span>
      )}

      {isEditing ? (
        <>
          <button onClick={handleSaveEdit} style={{ marginLeft: '10px' }}>
            Save
          </button>
          <button onClick={() => setIsEditing(false)} style={{ marginLeft: '5px' }}>
            Cancel
          </button>
        </>
      ) : (
        <button onClick={() => setIsEditing(true)} style={{ marginLeft: '15px' }}>
          Edit
        </button>
      )}
    </div>
  );
};

export default Task;