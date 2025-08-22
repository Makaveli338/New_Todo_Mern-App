import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/todos';

// 📦 Thunks for async API requests

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  const res = await axios.get(BASE_URL);
  console.log('[fetchTasks] Response:', res.data);
  return res.data;
});

export const addTask = createAsyncThunk('tasks/addTask', async (description) => {
  const res = await axios.post(BASE_URL, { text: description });
  return res.data;
});

export const toggleTask = createAsyncThunk('tasks/toggleTask', async ({ id, completed }) => {
  const res = await axios.put(`${BASE_URL}/${id}`, { completed });
  return res.data;
});

export const editTask = createAsyncThunk('tasks/editTask', async ({ id, text }) => {
  const res = await axios.put(`${BASE_URL}/${id}`, { text });
  return res.data;
});

export const deleteTask = createAsyncThunk('tasks/deleteTask', async (id) => {
  await axios.delete(`${BASE_URL}/${id}`);
  return id;
});


const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch tasks
      .addCase(fetchTasks.pending, (state) => { state.loading = true; })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Add task
      .addCase(addTask.fulfilled, (state, action) => {
        state.items.unshift(action.payload); // Add to top
      })

      // Toggle task
      .addCase(toggleTask.fulfilled, (state, action) => {
        const index = state.items.findIndex(t => t._id === action.payload._id);
        if (index !== -1) state.items[index] = action.payload;
      })

      // Edit task
      .addCase(editTask.fulfilled, (state, action) => {
        const index = state.items.findIndex(t => t._id === action.payload._id);
        if (index !== -1) state.items[index] = action.payload;
      })

      // Delete task
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter(t => t._id !== action.payload);
      });
  }
});

export default tasksSlice.reducer;
