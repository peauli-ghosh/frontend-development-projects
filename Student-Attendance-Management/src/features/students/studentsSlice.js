import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit';
import { api } from '../../app/api';

const studentsAdapter = createEntityAdapter({ selectId: student => student.id, sortComparer: (a, b) => a.name.localeCompare(b.name) });

export const fetchStudents = createAsyncThunk('students/fetchStudents', async () => api.getStudents());
export const createStudent = createAsyncThunk('students/createStudent', async student => api.addStudent(student));
export const saveStudent = createAsyncThunk('students/saveStudent', async student => api.updateStudent(student));
export const removeStudent = createAsyncThunk('students/removeStudent', async id => { await api.deleteStudent(id); return id; });

const studentsSlice = createSlice({
  name: 'students',
  initialState: studentsAdapter.getInitialState({ status: 'idle', error: null, mutationStatus: 'idle' }),
  reducers: {
    studentAddedLocal: studentsAdapter.addOne,
    studentUpdatedLocal: studentsAdapter.upsertOne,
    studentRemovedLocal: studentsAdapter.removeOne
  },
  extraReducers: builder => {
    builder
      .addCase(fetchStudents.pending, state => { state.status = 'loading'; state.error = null; })
      .addCase(fetchStudents.fulfilled, (state, action) => { state.status = 'succeeded'; studentsAdapter.setAll(state, action.payload); })
      .addCase(fetchStudents.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message || 'Could not load students.'; })
      .addCase(createStudent.pending, state => { state.mutationStatus = 'loading'; })
      .addCase(createStudent.fulfilled, (state, action) => { state.mutationStatus = 'succeeded'; studentsAdapter.addOne(state, action.payload); })
      .addCase(createStudent.rejected, (state, action) => { state.mutationStatus = 'failed'; state.error = action.error.message; })
      .addCase(saveStudent.fulfilled, (state, action) => { studentsAdapter.upsertOne(state, action.payload); state.mutationStatus = 'succeeded'; })
      .addCase(saveStudent.rejected, (state, action) => { state.mutationStatus = 'failed'; state.error = action.error.message; })
      .addCase(removeStudent.fulfilled, (state, action) => { studentsAdapter.removeOne(state, action.payload); state.mutationStatus = 'succeeded'; })
      .addCase(removeStudent.rejected, (state, action) => { state.mutationStatus = 'failed'; state.error = action.error.message; });
  }
});

export const { studentAddedLocal, studentUpdatedLocal, studentRemovedLocal } = studentsSlice.actions;
export default studentsSlice.reducer;
export const studentSelectors = studentsAdapter.getSelectors(state => state.students);
