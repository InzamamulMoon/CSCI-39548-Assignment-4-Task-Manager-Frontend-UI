import { createSlice } from "@reduxjs/toolkit";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: [],

  reducers: {
    setTasks(state, action) {
      return action.payload;
    },

    addTask(state, action) {
      state.push(action.payload);
    },

    deleteTask(state, action) {
      return state.filter((_, i) => i !== action.payload);
    },

    updateTask(state, action) {
      const { index, updates } = action.payload;
      state[index] = { ...state[index], ...updates };
    },
  },
});

export const { setTasks, addTask, deleteTask, updateTask } = tasksSlice.actions;
export default tasksSlice.reducer;
