import { createSlice } from '@reduxjs/toolkit';
import { nanoid } from '@reduxjs/toolkit';   // built-in

const initialState = {
  tasks: [],
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Add new task
    addTask: (state, action) => {
      state.tasks.push({
        id: nanoid(),
        description: action.payload,
        isDone: false,
      });
    },

    // Toggle done / not done
    toggleDone: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },

    // Edit task description
    editTask: (state, action) => {
      const { id, newDescription } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) task.description = newDescription;
    },
  },
});

export const { addTask, toggleDone, editTask } = tasksSlice.actions;
export default tasksSlice.reducer;