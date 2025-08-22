// store.js
import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './redux/taskSlice';

export default configureStore({
  reducer: {
    tasks: tasksReducer
  }
});
