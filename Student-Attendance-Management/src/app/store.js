import { configureStore } from '@reduxjs/toolkit';
import studentsReducer from '../features/students/studentsSlice';
import attendanceReducer from '../features/attendance/attendanceSlice';
import filtersReducer from '../features/filters/filtersSlice';
import subjectsReducer from '../features/subjects/subjectsSlice';
import { actionLogger, persistenceMiddleware } from './middleware';

export const store = configureStore({
  reducer: {
    students: studentsReducer,
    attendance: attendanceReducer,
    filters: filtersReducer,
    subjects: subjectsReducer
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(actionLogger, persistenceMiddleware)
});
